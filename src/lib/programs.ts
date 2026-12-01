// Flattens universities into program "views" with inherited intakes, requirements, costs and
// scholarships resolved, so pages and filters work on one uniform shape.
import type { Dataset } from "../data/dataset";
import type { Costs, Country, FundedProgram, Funding, Intake, Link, Program, Requirements, Round, Scholarship, Term, University } from "../schema";

type Audience = Round["audience"];
import { parseD } from "./dates";
import { countryName } from "./text";

export interface ProgramView {
  key: string; // "<uniId>/<programId>"
  uni: University;
  program: Program;
  country: Country;
  intakes: Intake[];
  requirements: Requirements;
  costs: Costs | undefined;
  /** program + university scholarships */
  scholarships: Scholarship[];
  /** country-wide schemes (e.g. TÜBİTAK, DAAD) that apply to every program in the country */
  nationalScholarships: Scholarship[];
  /** set for a joint master taken from a scholarship record (Erasmus Mundus); its page is /burs/:id/:prog */
  funded?: { funding: Funding; program: FundedProgram };
}

/** Program requirements on top of university defaults (one level deep per criterion). */
export function mergeRequirements(base: Requirements | undefined, own: Requirements | undefined): Requirements {
  return { ...(base ?? {}), ...(own ?? {}) };
}

export function buildViews(ds: Dataset): ProgramView[] {
  const countries = new Map(ds.countries.map(c => [c.code, c]));
  return ds.universities.flatMap(uni => {
    const country = countries.get(uni.country)!;
    return uni.programs.map(program => ({
      key: `${uni.id}/${program.id}`,
      uni,
      program,
      country,
      intakes: program.intakes ?? uni.intakes,
      requirements: mergeRequirements(uni.requirements, program.requirements),
      costs: program.costs ?? uni.costs,
      scholarships: [...program.scholarships, ...uni.scholarships],
      nationalScholarships: country.scholarships,
    }));
  });
}

/** Scholarship records whose programmes are degrees in their own right (Konrad Zuse schools fund places in other masters, so they stay out). */
export const DEGREE_SCHEMES = ["erasmus-mundus"];

/** Stand-in "country" that groups the joint masters in the program list; they run across several countries. */
export const EM_COUNTRY: Country = {
  code: "eu",
  name: "Erasmus Mundus",
  flag: "AB",
  currency: "EUR",
  terms: { fall: { name: "Güz", starts: "Ağustos–Ekim" } },
  summary: "Birkaç ülkedeki üniversitelerin ortak yürüttüğü yüksek lisanslar.",
  facts: [],
  regionalFees: [],
  scholarships: [],
  timeline: [],
  sources: [],
  verifiedAt: "2026-11-17",
};

/**
 * Joint masters of the degree schemes as program views, so the program list can filter, sort and save them like
 * school programs. Each call becomes its own autumn intake (calls carry their own kesin/tahmin status). The cost is
 * the self-funded fee; the scheme's scholarship is listed only when the next intake awards it. The teaching language
 * is not stored per programme; every recorded one asks for an English test, so it is shown as English.
 */
export function buildFundedViews(fundings: Funding[]): ProgramView[] {
  return fundings
    .filter(f => DEGREE_SCHEMES.includes(f.id))
    .flatMap(funding =>
      funding.programs.map(fp => {
        const years = Number(fp.detail?.duration.match(/^(\d+) yıl/)?.[1]) || undefined;
        const fee = fp.selfFundedFee;
        const stipend = fp.stipend ?? funding.stipend;
        const intakes: Intake[] = fp.calls.map(c => ({
          term: "fall",
          cycle: c.cycle,
          offered: "yes",
          status: c.status,
          rounds: [{ name: c.name ?? "normal", open: c.open, deadline: c.deadline, audience: "all" }],
          note: c.note,
        }));
        const costs: Costs = {
          tuition: fee
            ? { kind: fee.amount === 0 ? "free" : "paid", fee, note: "Bursu alamazsan (kendi finansmanı) ödenen ücret; ayrıntısı program sayfasında. Erasmus Mundus bursu ücreti karşılar." }
            : { kind: "unknown", note: "Kendi finansmanı ücreti kayıtlı değil." },
        };
        const scholarships: Scholarship[] = fp.scholarships === "yes"
          ? [{ name: funding.name, provider: funding.provider, coverage: "Öğrenim ücreti, sigorta ve aylık burs", amount: stipend, audience: "all", status: "kesin", ref: funding.id }]
          : [];
        const program: Program = {
          id: fp.id,
          name: fp.name,
          degree: `Ortak yüksek lisans · ${fp.short}`,
          levels: ["master"],
          fields: fp.fields,
          languages: ["en"],
          durationSemesters: years ? years * 2 : undefined,
          intakes,
          requirements: fp.admission,
          costs,
          scholarships,
          notes: [fp.short, fp.partners, fp.requirements, fp.note].filter(Boolean).join(" "),
          links: [{ label: "Program sayfası", url: fp.link }],
          sources: fp.detail?.sources ?? funding.sources,
          unverified: fp.detail?.unverified ?? [],
          verifiedAt: fp.detail?.verifiedAt ?? funding.verifiedAt,
        };
        const uni: University = {
          id: funding.id,
          country: EM_COUNTRY.code,
          name: funding.name,
          short: "Erasmus Mundus",
          city: fp.countries.map(countryName).join(", "),
          type: "state",
          topTier: false,
          languages: program.languages,
          rankings: {},
          intakes: [],
          scholarships: [],
          people: [],
          links: [],
          sources: funding.sources,
          verifiedAt: funding.verifiedAt,
          programs: [program],
        };
        return {
          key: `${funding.id}/${fp.id}`,
          uni,
          program,
          country: EM_COUNTRY,
          intakes,
          requirements: fp.admission ?? {},
          costs,
          scholarships,
          nationalScholarships: [],
          funded: { funding, program: fp },
        };
      }),
    );
}

/** In-app page of a program: the scholarship programme page for a joint master. */
export const programHref = (v: Pick<ProgramView, "key" | "funded">) => (v.funded ? `/burs/${v.funded.funding.id}/${v.funded.program.id}` : `/program/${v.key}`);
/** In-app page of a program's school: the scheme's page for a joint master. */
export const schoolHref = (v: Pick<ProgramView, "uni" | "funded">) => (v.funded ? `/burs/${v.funded.funding.id}` : `/okul/${v.uni.id}`);

export function offeredTerms(intakes: Intake[]): { yes: Term[]; no: Term[]; unknown: Term[] } {
  const by = (o: Intake["offered"]) => [...new Set(intakes.filter(i => i.offered === o).map(i => i.term))];
  return { yes: by("yes"), no: by("no"), unknown: by("unknown") };
}

/** True when the program admits in exactly one term and the other term is explicitly closed. */
export function singleTermOnly(intakes: Intake[]): boolean {
  const t = offeredTerms(intakes);
  return t.yes.length === 1 && t.no.length >= 1;
}

export interface NextDate {
  date: string;
  kind: "deadline" | "open";
  intake: Intake;
  round: Round;
}

export interface PastDate {
  date: string;
  intake: Intake;
  round: Round;
}

/** Whether a round or fee meant for `a` concerns the applicant (Turkish citizens are the non-EU case). */
export function audienceApplies(a: Audience, nonEU: boolean): boolean {
  return a === "all" || (nonEU ? a === "non-eu" || a === "tr" : a === "eu");
}

function* applicableRounds(intakes: Intake[], nonEU?: boolean): Generator<{ intake: Intake; round: Round }> {
  for (const intake of intakes) {
    if (intake.offered === "no") continue;
    for (const round of intake.rounds) {
      if (nonEU != null && !audienceApplies(round.audience, nonEU)) continue;
      yield { intake, round };
    }
  }
}

/**
 * The next relevant date: the soonest deadline that has not passed (or an opening date when no deadline is known).
 * With `nonEU` given, rounds for the other group of applicants are skipped.
 */
export function nextDeadline(intakes: Intake[], T: Date, nonEU?: boolean): NextDate | null {
  let best: NextDate | null = null;
  for (const { intake, round } of applicableRounds(intakes, nonEU)) {
    const cand: NextDate | null = round.deadline
      ? { date: round.deadline, kind: "deadline", intake, round }
      : round.open
        ? { date: round.open, kind: "open", intake, round }
        : null;
    if (!cand || parseD(cand.date) < T) continue;
    if (!best || cand.date < best.date) best = cand;
  }
  return best;
}

/** Applicable deadlines strictly before `T`, sorted most recently missed first. */
export function pastDeadlines(intakes: Intake[], T: Date, nonEU?: boolean): PastDate[] {
  const out: PastDate[] = [];
  for (const { intake, round } of applicableRounds(intakes, nonEU)) {
    if (round.deadline && parseD(round.deadline) < T) out.push({ date: round.deadline, intake, round });
  }
  return out.sort((a, b) => b.date.localeCompare(a.date));
}

/** Deduplicates links by URL, keeping the first occurrence. */
export function dedupeLinks(links: Link[]): Link[] {
  const seen = new Set<string>();
  const out: Link[] = [];
  for (const l of links) {
    if (seen.has(l.url)) continue;
    seen.add(l.url);
    out.push(l);
  }
  return out;
}

const REQ_SOURCE_RE = /kabul|şart|koşul|dil|english|admission|requirement|uni-assist|başvuru|application|fpso|ordnung|zugang|bewerb|select|program/i;
const DATE_SOURCE_RE = /tarih|son gün|takvim|deadline|date|çağrı|call|enrol|başvuru|application|bewerb|duyuru|ilan|term|frist/i;
const COST_SOURCE_RE = /ücret|harç|katkı|burs|maddi|tuition|fee|beitrag|gebühr|gebuehr|cost|kosten|scholarship|funding|stipend|tasse|contribut|rückmeld|rueckmeld/i;

/** Picks deduplicated sources per program detail panel, prioritizing program links before school links. */
export function pickProgramSources(v: ProgramView): { req: Link[]; date: Link[]; cost: Link[]; all: Link[] } {
  const ua = v.requirements.uniAssist?.source ? [{ label: "uni-assist üye listesi", url: v.requirements.uniAssist.source }] : [];
  const pool = dedupeLinks([...v.program.sources, ...v.program.links, ...v.uni.sources, ...v.uni.links, ...ua]);
  const match = (re: RegExp) => pool.filter(s => re.test(`${s.label} ${s.url}`)).slice(0, 4);
  return {
    req: match(REQ_SOURCE_RE),
    date: match(DATE_SOURCE_RE),
    cost: match(COST_SOURCE_RE),
    all: dedupeLinks([...v.program.links, ...v.program.sources, ...v.uni.links, ...v.uni.sources]),
  };
}
