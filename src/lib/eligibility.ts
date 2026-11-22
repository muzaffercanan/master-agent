// Compares an applicant profile with a program's requirements, criterion by criterion.
import type { AlesMin, AreaKey, Country, Requirements } from "../schema";
import { daysBetween, parseD, today } from "./dates";

/** Subject areas the profile collects ECTS for, in display order. */
export const AREA_KEYS: AreaKey[] = ["math", "stats", "theory", "programming", "systems", "ai", "cs", "business", "other"];
export const AREA_LABEL: Record<AreaKey, { name: string; hint: string }> = {
  math: { name: "Matematik", hint: "Analiz, lineer cebir, ayrık matematik, sayısal analiz, optimizasyon" },
  stats: { name: "İstatistik ve olasılık", hint: "Olasılık, istatistik, stokastik süreçler" },
  theory: { name: "Kuramsal bilgisayar bilimi", hint: "Algoritmalar, veri yapıları, otomata, biçimsel diller, karmaşıklık" },
  programming: { name: "Programlama ve yazılım", hint: "Programlama dersleri, yazılım mühendisliği, yazılım projeleri" },
  systems: { name: "Bilgisayar sistemleri", hint: "İşletim sistemleri, ağlar, mimari, veritabanları, güvenlik, dağıtık sistemler" },
  ai: { name: "Yapay zekâ ve veri", hint: "Yapay zekâ, makine öğrenmesi, veri bilimi, veri madenciliği" },
  cs: { name: "Diğer bilgisayar dersleri", hint: "Yukarıdaki dört bilgisayar alanına girmeyen bölüm dersleri (grafik, HCI, bitirme projesi…)" },
  business: { name: "İktisat ve işletme", hint: "İktisat, işletme, finans, muhasebe" },
  other: { name: "Diğer", hint: "Fizik ve diğer fen dersleri, akademik yazım, bölüm dışı seçmeliler" },
};
/** A requirement worded as "computer science" counts every computer subject. */
const CS_ALL: AreaKey[] = ["cs", "theory", "programming", "systems", "ai"];

/** ECTS the profile holds for a requirement mapped to `keys`; undefined when none of those areas is filled in. */
export function ectsFor(keys: AreaKey[], ects: Record<string, number>): number | undefined {
  const all = [...new Set(keys.flatMap(k => (k === "cs" ? CS_ALL : [k])))];
  const have = all.filter(k => ects[k] != null);
  return have.length ? have.reduce((a, k) => a + ects[k], 0) : undefined;
}

export type GermanLevel = "A1" | "A2" | "B1" | "B2" | "C1" | "C2";
export type ExamDateKey = "ales" | "ielts" | "toefl" | "yds" | "yokdil" | "pte" | "duolingo" | "gre";

export const GERMAN_LEVELS: GermanLevel[] = ["A1", "A2", "B1", "B2", "C1", "C2"];

export interface Profile {
  gpa?: number;
  gpaScale: 4 | 100;
  ales?: number;
  ielts?: number;
  toefl?: number;
  yds?: number;
  yokdil?: number;
  pte?: number;
  duolingo?: number;
  greQ?: number;
  greV?: number;
  /** GRE Analytical Writing, 0–6 */
  greAW?: number;
  /** bachelor's degree taught in English (a medium-of-instruction letter can be had) */
  moi?: boolean;
  /** German grade from the uni-assist VPD; replaces the Bavarian-formula estimate when set */
  deGrade?: number;
  /** German CEFR level when certified */
  germanLevel?: GermanLevel;
  /** full-time equivalent work experience in months */
  workMonths?: number;
  /** YYYY-MM-DD exam dates for validity checks (2 yrs IELTS/TOEFL/PTE/Duolingo, 5 yrs ALES/YDS/YÖKDİL/GRE) */
  examDates?: Partial<Record<ExamDateKey, string>>;
  /** Turkish citizens are non-EU applicants abroad */
  nonEU: boolean;
  /** completed ECTS per subject area, e.g. { "Matematik": 30, "Programlama": 24 } */
  ects: Record<string, number>;
}

export const EMPTY_PROFILE: Profile = { gpaScale: 4, nonEU: true, ects: {} };

export type CheckStatus = "ok" | "near" | "fail" | "unknown" | "na";
export interface CheckItem {
  key: "gpa" | "ales" | "english" | "gre" | "ects" | "german";
  label: string;
  status: CheckStatus;
  need: string;
  detail?: string;
  areaIndex?: number;
}
export interface CheckResult {
  overall: CheckStatus | "none";
  items: CheckItem[];
  /** requirements the record states only in words, so the profile could not be compared with them */
  unchecked: string[];
}

/** ALES minimum for a given GPA; null means the GPA is below every tier. */
export function minAles(m: AlesMin, gpa: number | undefined): number | null {
  if (typeof m === "number") return m;
  if (gpa == null) return m.default;
  const tier = m.tiers.find(t => gpa >= t.gpa);
  return tier ? tier.ales : null;
}

/**
 * Bavarian formula: German grade = 1 + 3 × (Nmax − Nd) / (Nmax − Nmin), clamped to 1.0–4.0.
 * Nmax/Nmin are the best/minimum passing grades of the home scale (country data decides them).
 */
export function bavarian(gpa: number, nMax: number, nMin: number): number {
  const g = 1 + (3 * (nMax - gpa)) / (nMax - nMin);
  return Math.min(4, Math.max(1, Math.round(g * 100) / 100));
}

export const worst = (a: CheckStatus, b: CheckStatus): CheckStatus => {
  const rank: Record<CheckStatus, number> = { fail: 4, near: 3, unknown: 2, ok: 1, na: 0 };
  return rank[a] >= rank[b] ? a : b;
};

const VALIDITY_YEARS: Record<ExamDateKey, number> = {
  ielts: 2,
  toefl: 2,
  pte: 2,
  duolingo: 2,
  ales: 5,
  yds: 5,
  yokdil: 5,
  gre: 5,
};

function isExamExpired(p: Profile, k: ExamDateKey, ref: Date): boolean {
  const d = p.examDates?.[k];
  if (!d || !/^\d{4}-\d{2}-\d{2}$/.test(d)) return false;
  return daysBetween(parseD(d), ref) > VALIDITY_YEARS[k] * 365 + 1;
}

export function checkRequirements(req: Requirements, p: Profile, country?: Country, refDate: Date = today()): CheckResult {
  const items: CheckItem[] = [];
  const gpa4 = p.gpa != null && p.gpaScale === 4 ? p.gpa : undefined;

  // GPA on the program's own scale
  if (req.gpa?.min != null) {
    const scale = req.gpa.scale ?? 4;
    const mine = p.gpa != null && p.gpaScale === scale ? p.gpa : undefined;
    const need = `GNO ≥ ${req.gpa.min.toFixed(2)}/${scale}`;
    if (mine == null) items.push({ key: "gpa", label: "GNO", status: "unknown", need, detail: p.gpa == null ? "Profilde GNO yok" : "Ölçek farklı" });
    else items.push({ key: "gpa", label: "GNO", status: mine >= req.gpa.min ? "ok" : mine >= req.gpa.min - 0.1 ? "near" : "fail", need, detail: `Senin: ${mine.toFixed(2)}` });
  }
  // GPA converted to the German scale (lower is better)
  if (req.gpa?.deMax != null) {
    const need = `Alman notu ≤ ${req.gpa.deMax.toFixed(1)}`;
    const conv = country?.gpaConversion;
    if (p.deGrade == null && (gpa4 == null || !conv)) items.push({ key: "gpa", label: "GNO (Alman notu)", status: "unknown", need, detail: !conv ? "Ülke dönüşüm kuralı yok" : "Profilde 4'lük GNO yok" });
    else {
      const de = p.deGrade ?? bavarian(gpa4!, conv!.nMax, conv!.nMin);
      items.push({ key: "gpa", label: "GNO (Alman notu)", status: de <= req.gpa.deMax ? "ok" : de <= req.gpa.deMax + 0.2 ? "near" : "fail", need, detail: `Senin: ${de.toFixed(2)} (${p.deGrade != null ? "VPD notu" : "Bavyera formülü"})` });
    }
  }
  if (req.gpa?.none && req.gpa.min == null && req.gpa.deMax == null) items.push({ key: "gpa", label: "GNO", status: "na", need: "Asgari not yok" });

  if (req.ales?.notRequired) items.push({ key: "ales", label: "ALES", status: "na", need: "ALES aranmıyor" });
  else if (req.ales?.min != null) {
    const m = minAles(req.ales.min, gpa4);
    const byGre = m != null && req.ales.minGreQ != null && p.greQ != null && p.greQ >= req.ales.minGreQ;
    const alesExp = isExamExpired(p, "ales", refDate);
    const greExp = isExamExpired(p, "gre", refDate);
    if (m == null) items.push({ key: "ales", label: "ALES", status: "fail", need: "GNO kademesinin altında", detail: `Senin GNO: ${gpa4?.toFixed(2)}` });
    else if (byGre && (p.ales == null || p.ales < m))
      items.push({
        key: "ales",
        label: "ALES",
        status: greExp ? "near" : "ok",
        need: `ALES ≥ ${m} / GRE Q ≥ ${req.ales.minGreQ}`,
        detail: `GRE Quant (${p.greQ}) ile karşılanıyor${greExp ? " — GRE süresi dolmuş (5 yıl)" : ""}`,
      });
    else if (p.ales == null) items.push({ key: "ales", label: "ALES", status: "unknown", need: `ALES ≥ ${m}`, detail: "Profilde ALES yok" });
    else {
      const base: CheckStatus = p.ales >= m ? "ok" : m - p.ales <= 5 ? "near" : "fail";
      const status: CheckStatus = base === "ok" && alesExp ? "near" : base;
      const baseDetail = p.ales >= m ? `Senin: ${p.ales}` : `${round1(m - p.ales)} puan eksik`;
      items.push({ key: "ales", label: "ALES", status, need: `ALES ≥ ${m}`, detail: alesExp ? `${baseDetail} — sınav süresi dolmuş (5 yıl)` : baseDetail });
    }
  } else if (req.ales?.required) {
    // the exam is required but its threshold is not known: nothing to compare against
    const orGre = req.ales.greAccepted === true;
    const has = p.ales != null || (orGre && p.greQ != null);
    items.push({
      key: "ales",
      label: "ALES",
      status: "unknown",
      need: orGre ? "ALES veya GRE (eşik bilinmiyor)" : "ALES (eşik bilinmiyor)",
      detail: has ? "Puanın var; eşik yayımlanınca karşılaştırılır" : orGre ? "Profilde ALES veya GRE yok" : "Profilde ALES yok",
    });
  }

  const e = req.english;
  const hasNumEng = !!(e && (e.ielts != null || e.toefl != null || e.yds != null || e.yokdil != null || e.pte != null || e.duolingo != null));
  if (e && hasNumEng) {
    const needs: string[] = [];
    if (e.ielts != null) needs.push(`IELTS ${e.ielts}`);
    if (e.toefl != null) needs.push(`TOEFL ${e.toefl}`);
    if (e.yds != null) needs.push(`YDS ${e.yds}`);
    if (e.yokdil != null) needs.push(`YÖKDİL ${e.yokdil}`);
    if (e.pte != null) needs.push(`PTE ${e.pte}`);
    if (e.duolingo != null) needs.push(`Duolingo ${e.duolingo}`);
    const tests: [ExamDateKey, number | undefined, number | undefined, number][] = [
      ["ielts", p.ielts, e.ielts, 0.5],
      ["toefl", p.toefl, e.toefl, 5],
      ["yds", p.yds, e.yds, 5],
      ["yokdil", p.yokdil, e.yokdil ?? (e.notAccepted?.includes("yokdil") ? undefined : e.yds), 5],
      ["pte", p.pte, e.pte, 4],
      ["duolingo", p.duolingo, e.duolingo, 5],
    ];
    const comparable = tests.filter(([, mine, need]) => mine != null && need != null) as [ExamDateKey, number, number, number][];
    const passing = comparable.filter(([, m, n]) => m >= n);
    const freshPassing = passing.filter(([k]) => !isExamExpired(p, k, refDate));
    let status: CheckStatus = "unknown";
    if (freshPassing.length) status = "ok";
    else if (passing.length || comparable.some(([, m, n, tol]) => m >= n - tol)) status = "near";
    else if (comparable.length) status = "fail";
    const expiredUsed = passing.length > 0 && !freshPassing.length;
    // a test the school refuses does not help, however high the score
    const refused = (e.notAccepted ?? []).filter(t => p[t] != null).map(t => t.toUpperCase());
    const byMoi = status !== "ok" && e.moiAccepted === true && !!p.moi;
    items.push({
      key: "english",
      label: "İngilizce",
      status: byMoi ? "ok" : status,
      need: needs.join(" / "),
      detail: byMoi
        ? "İngilizce lisans belgesiyle (MOI); okulun koşulunu nottan kontrol et"
        : expiredUsed
          ? `Puan yetiyor ama sınav süresi dolmuş (${VALIDITY_YEARS[passing[0][0]]} yıl)`
          : status === "unknown"
            ? refused.length ? `${refused.join(", ")} bu okulda kabul edilmiyor` : e.moiAccepted ? "Profilde uygun sınav yok; İngilizce eğitim belgesi kabul edilebilir" : "Profilde bu sınavlardan biri yok"
            : undefined,
    });
  } else if (e?.moiAccepted === true && p.moi) items.push({ key: "english", label: "İngilizce", status: "ok", need: "İngilizce yeterlik", detail: "İngilizce lisans belgesiyle (MOI); okulun koşulunu nottan kontrol et" });

  const g = req.gre;
  if (g && g.policy === "required") {
    // [section, minimum, applicant's score, how far below still counts as "near"]
    const parts = ([
      ["Quant", g.minQuant, p.greQ, 3],
      ["Verbal", g.minVerbal, p.greV, 3],
      ["AW", g.minWriting, p.greAW, 0.5],
    ] as const).filter(([, min]) => min != null);
    const need = parts.length ? `GRE ${parts.map(([n, min]) => `${n} ≥ ${min}`).join(", ")}` : "GRE zorunlu";
    if (p.greQ == null && p.greV == null && p.greAW == null) items.push({ key: "gre", label: "GRE", status: "unknown", need, detail: "Profilde GRE yok" });
    else {
      const greExp = isExamExpired(p, "gre", refDate);
      const missing = parts.filter(([, , mine]) => mine == null).map(([n]) => n);
      const scored = parts.flatMap(([, min, mine, tol]) => (mine == null ? [] : [mine >= min! ? "ok" : mine >= min! - tol ? "near" : "fail"]));
      const base: CheckStatus = scored.includes("fail") ? "fail" : missing.length ? "unknown" : scored.includes("near") ? "near" : "ok";
      const status: CheckStatus = base === "ok" && greExp ? "near" : base;
      items.push({
        key: "gre",
        label: "GRE",
        status,
        need,
        detail: missing.length ? `Profilde GRE ${missing.join(", ")} yok` : greExp ? "GRE sınav süresi dolmuş (5 yıl)" : undefined,
      });
    }
  }

  (req.ects?.areas ?? []).forEach((a, idx) => {
    const mine = a.keys?.length ? ectsFor(a.keys, p.ects) : p.ects[a.area];
    const need = `${a.area}: ${a.min} ECTS`;
    if (mine == null) items.push({ key: "ects", label: "Ders uyumu", status: "unknown", need, detail: a.keys?.length ? `Profilde şu alanlar boş: ${a.keys.map(k => AREA_LABEL[k].name).join(", ")}` : "Profilde bu alan yok", areaIndex: idx });
    else items.push({ key: "ects", label: "Ders uyumu", status: mine >= a.min ? "ok" : mine >= a.min * 0.8 ? "near" : "fail", need, detail: `Senin: ${mine} (alan eşlemesi yaklaşık)`, areaIndex: idx });
  });

  const unchecked: string[] = [];
  if (req.gpa && req.gpa.min == null && req.gpa.deMax == null && !req.gpa.none) unchecked.push("GNO");
  if (e && !hasNumEng && !(e.moiAccepted === true && p.moi)) unchecked.push("İngilizce");
  if (req.otherLanguage) {
    const m = /almanca/i.test(req.otherLanguage) ? req.otherLanguage.match(/\b(A1|A2|B1|B2|C1|C2)\b/i) : null;
    if (m && p.germanLevel) {
      const reqLvl = m[1].toUpperCase() as GermanLevel;
      const haveIdx = GERMAN_LEVELS.indexOf(p.germanLevel);
      const reqIdx = GERMAN_LEVELS.indexOf(reqLvl);
      items.push({
        key: "german",
        label: "Almanca",
        status: haveIdx >= reqIdx ? "ok" : "fail",
        need: `Almanca ≥ ${reqLvl}`,
        detail: `Senin: ${p.germanLevel}`,
      });
    } else {
      unchecked.push(req.otherLanguage);
    }
  }
  if (req.ects && !req.ects.areas.length) unchecked.push("Ders uyumu");
  if (req.workExperience) unchecked.push("İş deneyimi");

  // "ALES aranmıyor" alone says nothing about the applicant: without a comparable criterion there is no verdict
  const relevant = items.filter(i => i.status !== "na");
  const overall = relevant.length ? relevant.map(i => i.status).reduce(worst) : "none";
  return { overall, items, unchecked };
}

const round1 = (x: number) => Math.round(x * 10) / 10;

/** True when no grade or test score is filled in, so every eligibility check is "unknown". */
export function isProfileEmpty(p: Profile): boolean {
  return p.gpa == null && p.deGrade == null && p.ales == null && p.ielts == null && p.toefl == null && p.yds == null && p.yokdil == null && p.pte == null && p.duolingo == null && p.greQ == null && p.greV == null && p.greAW == null;
}
