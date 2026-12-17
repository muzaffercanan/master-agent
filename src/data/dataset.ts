// Parses raw JSON into a typed, cross-checked dataset. Pure (no fs / no Vite) so it runs in the
// browser, in scripts/check.ts and in tests.
import { z } from "zod";
import { sourceMismatches } from "../lib/rank";
import { Checklist, Country, CsrRow, Fields, Funding, Fx, ProfessorRoster, RankingTable, University } from "../schema";
import type { Checklist as TChecklist, Country as TCountry, CsrRow as TCsrRow, Field, Funding as TFunding, FundingCall, Fx as TFx, Money, ProfessorRoster as TProfessorRoster, RankingTable as TRankingTable, Requirements, University as TUniversity } from "../schema";

export interface RawDataset {
  countries: { file: string; json: unknown }[];
  universities: { file: string; json: unknown }[];
  /** data/scholarships/*.json; optional so older callers keep working */
  fundings?: { file: string; json: unknown }[];
  /** data/rankings/*.json; optional so older callers keep working */
  rankings?: { file: string; json: unknown }[];
  /** data/professors/<country>/*.json; optional so older callers keep working */
  professors?: { file: string; json: unknown }[];
  /** data/checklist.json; optional so older callers keep working */
  checklist?: unknown;
  fields: unknown;
  fx: unknown;
  csr: unknown;
}

export interface Dataset {
  countries: TCountry[];
  universities: TUniversity[];
  fundings: TFunding[];
  rankings: TRankingTable[];
  professors: TProfessorRoster[];
  checklist: TChecklist | null;
  fields: Record<string, Field>;
  fx: TFx;
  csr: TCsrRow[];
}

function fmtIssues(file: string, e: z.ZodError) {
  return e.issues.map(i => `${file} → ${i.path.join(".") || "(kök)"}: ${i.message}`);
}

export function parseDataset(raw: RawDataset): { dataset: Dataset; errors: string[]; warnings: string[] } {
  const errors: string[] = [];
  /** not wrong by the schema, but easy to do by accident; scripts/check.ts prints them */
  const warnings: string[] = [];
  const take = <T>(file: string, schema: z.ZodType<T, z.ZodTypeDef, unknown>, json: unknown): T | null => {
    const r = schema.safeParse(json);
    if (!r.success) {
      errors.push(...fmtIssues(file, r.error));
      return null;
    }
    return r.data;
  };

  const countries = raw.countries.map(c => take(c.file, Country, c.json)).filter((x): x is TCountry => !!x);
  const universities = raw.universities.map(u => take(u.file, University, u.json)).filter((x): x is TUniversity => !!x);
  const fundingFiles = raw.fundings ?? [];
  const fundings = fundingFiles.map(f => take(f.file, Funding, f.json));
  const rankingFiles = raw.rankings ?? [];
  const rankings = rankingFiles.map(f => take(f.file, RankingTable, f.json));
  const professorFiles = raw.professors ?? [];
  const professors = professorFiles.map(f => take(f.file, ProfessorRoster, f.json));
  const fields = take("fields.json", Fields, raw.fields) ?? {};
  const fx = take("fx.json", Fx, raw.fx) ?? { date: "1970-01-01", source: "", perEUR: { EUR: 1 } };
  const csr = take("tr/csrankings.json", z.array(CsrRow), raw.csr) ?? [];

  // ---- cross references ----
  const countryCodes = new Set(countries.map(c => c.code));
  const uniIds = new Set<string>();
  for (const c of raw.countries) {
    const r = Country.safeParse(c.json);
    if (r.success && !c.file.endsWith(`${r.data.code}.json`)) errors.push(`${c.file}: dosya adı ülke koduyla (${r.data.code}) aynı olmalı`);
  }
  for (const f of raw.universities) {
    const r = University.safeParse(f.json);
    // the parsed list keeps only valid files, so compare each raw file with its own content
    if (r.success && f.file !== `universities/${r.data.country}/${r.data.id}.json`) errors.push(`${f.file}: dosya yolu universities/${r.data.country}/${r.data.id}.json olmalı`);
  }
  for (const u of universities) {
    const where = `universities/${u.country}/${u.id}.json`;
    const terms = countries.find(c => c.code === u.country)?.terms ?? {};
    if (uniIds.has(u.id)) errors.push(`${where}: id "${u.id}" tekrar ediyor`);
    uniIds.add(u.id);
    if (!countryCodes.has(u.country)) errors.push(`${where}: ülke "${u.country}" için countries/${u.country}.json yok`);
    const progIds = new Set<string>();
    for (const p of u.programs) {
      if (progIds.has(p.id)) errors.push(`${where}: program id "${p.id}" tekrar ediyor`);
      progIds.add(p.id);
      for (const f of p.fields) if (!(f in fields)) errors.push(`${where} → ${p.id}: bilinmeyen alan "${f}"`);
      for (const i of p.intakes ?? []) checkIntake(`${where} → ${p.id}`, i, errors);
      checkMoney(`${where} → ${p.id}`, p.costs, fx, errors);
      checkAles(`${where} → ${p.id}`, p.requirements?.ales?.min, errors);
      checkOverride(`${where} → ${p.id}`, u, p, warnings);
      checkPortal(`${where} → ${p.id}`, p.requirements, errors);
      // every German program must say whether uni-assist is involved (own value or the school's)
      if (u.country === "de" && !(p.requirements?.uniAssist ?? u.requirements?.uniAssist)) errors.push(`${where} → ${p.id}: uniAssist (vpd/full/no) eksik`);
      if (u.country !== "de" && p.requirements?.uniAssist) errors.push(`${where} → ${p.id}: uniAssist yalnızca Alman okulları için`);
    }
    for (const i of u.intakes) checkIntake(where, i, errors);
    for (const [w, list] of [[where, u.intakes] as const, ...u.programs.map(p => [`${where} → ${p.id}`, p.intakes ?? []] as const)]) {
      const seen = new Set<string>();
      for (const i of list) {
        const k = `${i.term} ${i.cycle}`;
        if (seen.has(k)) errors.push(`${w}: "${k}" dönemi iki kez yazılmış`);
        seen.add(k);
        if (!(i.term in terms)) errors.push(`${w}: "${i.term}" dönemi countries/${u.country}.json → terms içinde yok`);
      }
    }
    checkMoney(where, u.costs, fx, errors);
    checkAles(where, u.requirements?.ales?.min, errors);
    checkPortal(where, u.requirements, errors);
  }
  for (const c of countries)
    for (const ev of c.timeline) {
      if (ev.e && ev.e < ev.s) errors.push(`countries/${c.code}.json → takvim "${ev.t}": bitiş başlangıçtan önce`);
      if (ev.uni && !uniIds.has(ev.uni)) errors.push(`countries/${c.code}.json → takvim "${ev.t}": bilinmeyen üniversite "${ev.uni}"`);
    }

  // ---- scholarships ----
  const fundingIds = new Set<string>();
  fundings.forEach((f, i) => {
    if (!f) return;
    const where = fundingFiles[i].file;
    if (!where.endsWith(`${f.id}.json`)) errors.push(`${where}: dosya adı id ile (${f.id}) aynı olmalı`);
    if (fundingIds.has(f.id)) errors.push(`${where}: id "${f.id}" tekrar ediyor`);
    fundingIds.add(f.id);
    for (const c of f.calls) checkCall(where, c, errors);
    checkCurrency(where, [f.stipend], fx, errors);
    checkAles(where, f.requirements?.ales?.min, errors);
    const quotaCodes = new Set<string>();
    for (const q of f.quotas?.rows ?? []) {
      if (quotaCodes.has(q.code)) errors.push(`${where}: kontenjan kodu "${q.code}" tekrar ediyor`);
      quotaCodes.add(q.code);
    }
    const progIds = new Set<string>();
    for (const p of f.programs) {
      checkPortal(`scholarships/${f.id}.json → ${p.id}`, p.admission, errors);
      if (progIds.has(p.id)) errors.push(`${where}: program id "${p.id}" tekrar ediyor`);
      progIds.add(p.id);
      for (const k of p.fields) if (!(k in fields)) errors.push(`${where} → ${p.id}: bilinmeyen alan "${k}"`);
      for (const c of p.calls) checkCall(`${where} → ${p.id}`, c, errors);
      checkCurrency(`${where} → ${p.id}`, [p.stipend, p.selfFundedFee], fx, errors);
    }
  });
  const refs = [
    ...countries.flatMap(c => c.scholarships.map(s => ({ s, where: `countries/${c.code}.json` }))),
    ...universities.flatMap(u => [...u.scholarships, ...u.programs.flatMap(p => p.scholarships)].map(s => ({ s, where: `universities/${u.country}/${u.id}.json` }))),
  ];
  for (const { s, where } of refs) {
    if (s.ref && !fundingIds.has(s.ref)) errors.push(`${where} → burs "${s.name}": bilinmeyen burs kaydı "${s.ref}"`);
    checkCurrency(where, [s.amount], fx, errors);
  }
  for (const c of countries) checkCurrency(`countries/${c.code}.json`, [...(c.proofOfFunds?.amounts.map(a => a.money) ?? []), ...c.regionalFees.map(r => r.fee)], fx, errors);

  // ---- rankings ----
  rankings.forEach((t, i) => {
    if (!t) return;
    const where = rankingFiles[i].file;
    if (!where.endsWith(`${t.country}.json`)) errors.push(`${where}: dosya adı ülke koduyla (${t.country}) aynı olmalı`);
    if (!countryCodes.has(t.country)) errors.push(`${where}: ülke "${t.country}" için countries/${t.country}.json yok`);
    const sourceIds = new Set<string>();
    for (const s of t.sources) {
      if (sourceIds.has(s.id)) errors.push(`${where}: sıralama id "${s.id}" tekrar ediyor`);
      sourceIds.add(s.id);
    }
    const entryIds = new Set<string>();
    for (const e of t.entries) {
      if (entryIds.has(e.id)) errors.push(`${where}: kurum id "${e.id}" tekrar ediyor`);
      entryIds.add(e.id);
      if (e.uni && !uniIds.has(e.uni)) errors.push(`${where} → ${e.id}: bilinmeyen üniversite "${e.uni}"`);
      for (const k of Object.keys(e.ranks)) if (!sourceIds.has(k)) errors.push(`${where} → ${e.id}: bilinmeyen sıralama "${k}"`);
      for (const [k, r] of Object.entries(e.ranks)) if (!/^=?\d+(–\d+|\+)?$/.test(r)) errors.push(`${where} → ${e.id}: "${k}" sırası "${r}" biçimsiz (25, =143, 301–325 veya 1401+)`);
    }
  });

  // ---- application checklist ----
  const checklist = raw.checklist === undefined ? null : take("checklist.json", Checklist, raw.checklist);
  if (checklist) {
    const phases = new Set(checklist.phases.map(p => p.id));
    const tracks = new Set(checklist.tracks.map(t => t.id));
    for (const t of tracks) if (countryCodes.has(t)) errors.push(`checklist.json: iz "${t}" bir ülke koduyla çakışıyor`);
    const ids = new Set<string>();
    for (const it of checklist.items) {
      if (ids.has(it.id)) errors.push(`checklist.json: madde id "${it.id}" tekrar ediyor`);
      ids.add(it.id);
      if (!phases.has(it.phase)) errors.push(`checklist.json → ${it.id}: bilinmeyen aşama "${it.phase}"`);
      if (it.scope !== "all") for (const c of it.scope) if (!countryCodes.has(c) && !tracks.has(c)) errors.push(`checklist.json → ${it.id}: bilinmeyen ülke veya iz "${c}"`);
    }
  }

  // ---- professors ----
  const uniById = new Map(universities.map(u => [u.id, u]));
  const profUnis = new Set<string>();
  professors.forEach((r, i) => {
    if (!r) return;
    const where = professorFiles[i].file;
    const u = uniById.get(r.uni);
    if (!u) {
      errors.push(`${where}: bilinmeyen üniversite "${r.uni}"`);
      return;
    }
    const expected = `professors/${u.country}/${r.uni}.json`;
    if (where !== expected) errors.push(`${where}: dosya yolu ${expected} olmalı`);
    if (profUnis.has(r.uni)) errors.push(`${where}: üniversite "${r.uni}" için birden fazla hoca dosyası var`);
    profUnis.add(r.uni);
    const uniProgs = new Set(u.programs.map(p => p.id));
    const profIds = new Set<string>();
    for (const p of r.professors) {
      if (profIds.has(p.id)) errors.push(`${where}: hoca id "${p.id}" tekrar ediyor`);
      profIds.add(p.id);
      for (const f of p.fields) if (!(f in fields)) errors.push(`${where} → ${p.id}: bilinmeyen alan "${f}"`);
      for (const pid of p.programs) if (!uniProgs.has(pid)) errors.push(`${where} → ${p.id}: bilinmeyen program "${pid}"`);
    }
  });

  universities.sort((a, b) => a.country.localeCompare(b.country) || a.city.localeCompare(b.city, "tr") || a.short.localeCompare(b.short, "tr"));
  const okFundings = fundings.filter((x): x is TFunding => !!x).sort((a, b) => a.name.localeCompare(b.name, "tr"));
  const okRankings = rankings.filter((x): x is TRankingTable => !!x);
  const okProfessors = professors.filter((x): x is TProfessorRoster => !!x);
  // the "all countries" view lines the tables up column by column
  for (const m of sourceMismatches(okRankings)) errors.push(`rankings/${m}: sıralama listesi ${okRankings[0].country}.json ile aynı olmalı (id, sıra, ad, baskı, tür, bağlantı)`);
  return { dataset: { countries, universities, fundings: okFundings, rankings: okRankings, professors: okProfessors, checklist, fields, fx, csr }, errors, warnings };
}

/** A program's own `costs` or requirement object replaces the school's whole; say which school values fall away. */
function checkOverride(where: string, u: TUniversity, p: TUniversity["programs"][number], warnings: string[]) {
  const lost = (base: object | undefined, own: object | undefined) =>
    base && own ? Object.keys(base).filter(k => (base as Record<string, unknown>)[k] != null && !(k in own)) : [];
  const c = lost(u.costs, p.costs).filter(k => k !== "note");
  if (c.length) warnings.push(`${where}: program "costs" yazınca okulun şu alanları düşüyor: ${c.join(", ")}`);
  for (const k of ["gpa", "english", "ales", "gre", "ects"] as const) {
    const d = lost(u.requirements?.[k], p.requirements?.[k]).filter(x => x !== "note");
    if (d.length) warnings.push(`${where}: program "requirements.${k}" yazınca okulun şu alanları düşüyor: ${d.join(", ")}`);
  }
}

/** A link must say whether it opens the application system or only a page about it. */
function checkPortal(where: string, r: Pick<Requirements, "portalUrl" | "portalUrlKind"> | undefined, errors: string[]) {
  if (!!r?.portalUrl !== !!r?.portalUrlKind) errors.push(`${where}: portalUrl ile portalUrlKind (portal/info) birlikte yazılmalı`);
}

function checkCall(where: string, c: FundingCall, errors: string[]) {
  if (c.open && c.deadline && c.deadline < c.open) errors.push(`${where}: ${c.cycle} çağrısında bitiş başlangıçtan önce`);
}

function checkCurrency(where: string, ms: (Money | undefined)[], fx: TFx, errors: string[]) {
  for (const m of ms) if (m && !(m.currency in fx.perEUR)) errors.push(`${where}: fx.json'da ${m.currency} kuru yok`);
}

function checkIntake(where: string, i: { term: string; rounds: { open?: string; deadline?: string }[] }, errors: string[]) {
  for (const r of i.rounds) if (r.open && r.deadline && r.deadline < r.open) errors.push(`${where}: ${i.term} turunda bitiş başlangıçtan önce`);
}

function checkMoney(where: string, costs: TUniversity["costs"], fx: TFx, errors: string[]) {
  if (!costs) return;
  for (const m of [costs.tuition.fee, costs.tuition.feeNonEU, costs.semesterFee, costs.regionalFee?.fee, costs.applicationFee, costs.livingPerMonth])
    if (m && !(m.currency in fx.perEUR)) errors.push(`${where}: fx.json'da ${m.currency} kuru yok`);
}

function checkAles(where: string, m: number | { tiers: { gpa: number }[] } | undefined, errors: string[]) {
  if (!m || typeof m === "number") return;
  const g = m.tiers.map(t => t.gpa);
  if (g.some((x, k) => k > 0 && x > g[k - 1])) errors.push(`${where}: ALES kademeleri büyükten küçüğe GNO sıralı olmalı`);
}
