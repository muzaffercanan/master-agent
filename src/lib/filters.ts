// Program explorer filters. State lives in the URL (shareable links); this module is pure.
import type { Fx, University } from "../schema";
import { bavarian, checkRequirements, type CheckResult, type Profile } from "./eligibility";
import { yearlyCost, type CostSummary } from "./cost";
import { nextDeadline, offeredTerms, pastDeadlines, singleTermOnly, type NextDate, type PastDate, type ProgramView } from "./programs";
import { daysBetween, parseD } from "./dates";
import { fold } from "./text";
import { rankPos } from "./rank";
import { toeflAtLeast, toeflAtMost } from "./toefl";
import { EXAM_KINDS, examKind, examLabel } from "./exam";

export interface Filters {
  scope: "" | "tr" | "abroad";
  country: string[];
  city: string[];
  uni: string[];
  field: string[];
  level: string[];
  lang: string[];
  term: string[];
  single: boolean;
  due: number | null;
  missed: "" | "closed" | "any";
  elig: "" | "ok" | "okNear";
  free: boolean;
  maxEur: number | null;
  regional: "" | "yes" | "no";
  schol: boolean;
  /** entrance exam categories to keep (ExamKind values); empty = all */
  exam: string[];
  /** application routes to keep (UniAssistMode values); only German programs have one, so any choice drops the rest */
  apply: string[];
  maxIelts: number | null;
  /** programs whose TOEFL iBT requirement is at least this total (original 0–120 scale) */
  minToefl: number | null;
  /** the same on the 2026 banded 1–6 scale */
  minToeflBand: number | null;
  /** programs whose TOEFL iBT requirement is at most this total (original 0–120 scale) */
  maxToefl: number | null;
  /** the same on the 2026 banded 1–6 scale */
  maxToeflBand: number | null;
  maxGpa: number | null;
  /** Turkey's hand-picked strongest schools (University.topTier) */
  top: boolean;
  /** THE world rank at most this (bands count by their best position) */
  rank: number | null;
  sl: boolean;
  /** also list what the user has hidden (ruled out) */
  hid: boolean;
  q: string;
  sort: "deadline" | "cost" | "name" | "uni" | "rank" | "elig";
}

export const DEFAULT_FILTERS: Filters = {
  scope: "", country: [], city: [], uni: [], field: [], level: [], lang: [], term: [], single: false, due: null, missed: "", elig: "",
  free: false, maxEur: null, regional: "", schol: false, exam: [], apply: [], maxIelts: null, minToefl: null, minToeflBand: null, maxToefl: null, maxToeflBand: null, maxGpa: null, top: false, rank: null, sl: false, hid: false, q: "", sort: "deadline",
};

const LISTS = ["country", "city", "uni", "field", "level", "lang", "term", "exam", "apply"] as const;
const BOOLS = ["single", "free", "schol", "top", "sl", "hid"] as const;
const NUMS = ["due", "maxEur", "maxIelts", "minToefl", "minToeflBand", "maxToefl", "maxToeflBand", "maxGpa", "rank"] as const;

export function parseFilters(sp: URLSearchParams): Filters {
  const f: Filters = { ...DEFAULT_FILTERS };
  for (const k of LISTS) f[k] = (sp.get(k) ?? "").split(",").filter(Boolean);
  for (const k of BOOLS) f[k] = sp.get(k) === "1";
  // links and saved views from before the exam filter used three flags; read them into categories
  if (!f.exam.length) {
    const old = new Set<string>();
    if (sp.get("noAles") === "1") old.add("none");
    if (sp.get("noGre") === "1") for (const k of EXAM_KINDS) if (k !== "gre") old.add(k);
    if (sp.get("greReq") === "1") old.add("gre");
    f.exam = EXAM_KINDS.filter(k => old.has(k));
  }
  for (const k of NUMS) {
    const v = parseFloat(sp.get(k) ?? "");
    f[k] = isNaN(v) ? null : v;
  }
  const scope = sp.get("scope");
  f.scope = scope === "tr" || scope === "abroad" ? scope : "";
  const missed = sp.get("missed");
  f.missed = missed === "closed" || missed === "any" ? missed : "";
  const elig = sp.get("elig");
  f.elig = elig === "ok" || elig === "okNear" ? elig : "";
  const reg = sp.get("regional");
  f.regional = reg === "yes" || reg === "no" ? reg : "";
  f.q = sp.get("q") ?? "";
  const sort = sp.get("sort");
  f.sort = sort === "cost" || sort === "name" || sort === "uni" || sort === "rank" || sort === "elig" ? sort : "deadline";
  return f;
}

export function serializeFilters(f: Filters): URLSearchParams {
  const sp = new URLSearchParams();
  for (const k of LISTS) if (f[k].length) sp.set(k, f[k].join(","));
  for (const k of BOOLS) if (f[k]) sp.set(k, "1");
  for (const k of NUMS) if (f[k] != null) sp.set(k, String(f[k]));
  if (f.scope) sp.set("scope", f.scope);
  if (f.missed) sp.set("missed", f.missed);
  if (f.elig) sp.set("elig", f.elig);
  if (f.regional) sp.set("regional", f.regional);
  if (f.q) sp.set("q", f.q);
  if (f.sort !== "deadline") sp.set("sort", f.sort);
  return sp;
}

export interface Derived {
  view: ProgramView;
  next: NextDate | null;
  past: PastDate[];
  cost: CostSummary;
  check: CheckResult;
}

export function derive(views: ProgramView[], ctx: { profile: Profile; fx: Fx; T: Date }): Derived[] {
  return views.map(view => ({
    view,
    next: nextDeadline(view.intakes, ctx.T, ctx.profile.nonEU),
    past: pastDeadlines(view.intakes, ctx.T, ctx.profile.nonEU),
    cost: yearlyCost(view, ctx.fx, ctx.profile.nonEU),
    check: checkRequirements(view.requirements, ctx.profile, view.country),
  }));
}

export function matchesQuery(v: ProgramView, q: string): boolean {
  if (!q) return true;
  const n = fold(q);
  const hay = [v.program.name, v.program.degree, v.program.notes ?? "", v.uni.name, v.uni.short, v.uni.city, v.uni.region ?? "", v.country.name, ...v.uni.people].map(fold).join(" | ");
  return n.split(/\s+/).every(t => hay.includes(t));
}

/** School-level filters. With both on, a school passes if it meets either one (a Turkish pick or a world-ranked school). */
export function matchesSchoolTier(uni: Pick<University, "topTier" | "rankings">, top: boolean, rank: number | null): boolean {
  if (!top && rank == null) return true;
  if (top && uni.topTier) return true;
  if (rank != null) {
    const n = uni.rankings.theWorld ? rankPos(uni.rankings.theWorld.rank) : undefined;
    if (n != null && n <= rank) return true;
  }
  return false;
}

/** True when the user hid this program or its whole school. */
export function isHidden(v: Pick<ProgramView, "key"> & { uni: { id: string } }, hidden: string[]): boolean {
  return hidden.includes(v.key) || hidden.includes(`okul:${v.uni.id}`);
}

const ELIG_ORDER: Record<CheckResult["overall"], number> = { ok: 0, near: 1, unknown: 2, none: 3, na: 3, fail: 4 };

export function applyFilters(items: Derived[], f: Filters, ctx: { shortlist: string[]; T: Date; hidden?: string[] }): Derived[] {
  const hidden = ctx.hidden ?? [];
  const out = items.filter(({ view: v, next, past, cost, check }) => {
    if (!f.hid && hidden.length && isHidden(v, hidden)) return false;
    if (f.scope === "tr" && v.uni.country !== "tr") return false;
    if (f.scope === "abroad" && v.uni.country === "tr") return false;
    if (f.country.length && !f.country.includes(v.uni.country)) return false;
    if (f.city.length && !f.city.includes(v.uni.city)) return false;
    if (f.uni.length && !f.uni.includes(v.uni.id)) return false;
    if (f.field.length && !v.program.fields.some(x => f.field.includes(x))) return false;
    if (f.level.length && !v.program.levels.some(x => f.level.includes(x))) return false;
    if (f.lang.length && !v.program.languages.some(x => f.lang.includes(x))) return false;
    if (f.term.length) {
      const t = offeredTerms(v.intakes);
      if (!f.term.some(x => t.yes.includes(x as never))) return false;
    }
    if (f.single && !singleTermOnly(v.intakes)) return false;
    if (f.due != null) {
      if (!next || next.kind !== "deadline" || daysBetween(ctx.T, parseD(next.date)) > f.due) return false;
    }
    const missedDates = past ?? [];
    if (f.missed === "closed" && (next != null || !missedDates.length)) return false;
    if (f.missed === "any" && !missedDates.length) return false;
    if (f.elig === "ok" && check.overall !== "ok") return false;
    if (f.elig === "okNear" && check.overall !== "ok" && check.overall !== "near") return false;
    if (f.free && !cost.tuitionFree) return false;
    if (f.maxEur != null && (cost.eurPerYear == null || cost.eurPerYear > f.maxEur)) return false;
    if (f.regional === "yes" && !cost.hasRegionalFee) return false;
    if (f.regional === "no" && cost.hasRegionalFee) return false;
    if (f.schol && !v.scholarships.length) return false;
    const r = v.requirements;
    if (f.exam.length && !f.exam.includes(examKind(r, v.uni.country))) return false;
    if (f.apply.length && !(r.uniAssist && f.apply.includes(r.uniAssist.mode))) return false;
    if (f.maxIelts != null && ((r.english?.ielts != null && r.english.ielts > f.maxIelts) || r.english?.notAccepted?.includes("ielts"))) return false;
    for (const [score, scale, cmp] of [
      [f.minToefl, "old", toeflAtLeast], [f.minToeflBand, "new", toeflAtLeast],
      [f.maxToefl, "old", toeflAtMost], [f.maxToeflBand, "new", toeflAtMost],
    ] as const) {
      if (score == null) continue;
      // only programs with a recorded TOEFL threshold can be compared
      if (r.english?.toefl == null || r.english.notAccepted?.includes("toefl")) return false;
      if (!cmp(r.english.toefl, score, scale)) return false;
    }
    if (f.maxGpa != null) {
      if (r.gpa?.min != null && (r.gpa.scale ?? 4) === 4 && r.gpa.min > f.maxGpa) return false;
      const conv = v.country.gpaConversion;
      if (r.gpa?.deMax != null && conv && bavarian(f.maxGpa, conv.nMax, conv.nMin) > r.gpa.deMax) return false;
    }
    if (!matchesSchoolTier(v.uni, f.top, f.rank)) return false;
    if (f.sl && !ctx.shortlist.includes(v.key)) return false;
    return matchesQuery(v, f.q);
  });
  const byName = (a: Derived, b: Derived) => a.view.program.name.localeCompare(b.view.program.name, "tr");
  const byLastPastDesc = (a: Derived, b: Derived) => (b.past?.[0]?.date ?? "").localeCompare(a.past?.[0]?.date ?? "");
  const byNext = (a: Derived, b: Derived) => (a.next?.date ?? "9999").localeCompare(b.next?.date ?? "9999") || (!a.next && !b.next ? byLastPastDesc(a, b) : 0);
  // THE world rank by its best position; schools outside the ranking go last
  const worldRank = (d: Derived) => (d.view.uni.rankings.theWorld ? rankPos(d.view.uni.rankings.theWorld.rank) : undefined) ?? Infinity;
  const sorters: Record<Filters["sort"], (a: Derived, b: Derived) => number> = {
    deadline: (a, b) => (f.missed ? byLastPastDesc(a, b) || byNext(a, b) : byNext(a, b)) || byName(a, b),
    cost: (a, b) => (a.cost.eurPerYear ?? Infinity) - (b.cost.eurPerYear ?? Infinity) || byName(a, b),
    name: byName,
    uni: (a, b) => a.view.uni.short.localeCompare(b.view.uni.short, "tr") || byName(a, b),
    rank: (a, b) => worldRank(a) - worldRank(b) || a.view.uni.short.localeCompare(b.view.uni.short, "tr") || byName(a, b),
    elig: (a, b) => ELIG_ORDER[a.check.overall] - ELIG_ORDER[b.check.overall] || byNext(a, b) || byName(a, b),
  };
  return out.sort(sorters[f.sort]);
}

/** ALES / GRE rule shown in lists (uses the applicant's GPA for tiered rules). */
export function alesLabel(v: ProgramView, gpa: number | undefined): string | null {
  return examLabel(v.requirements, v.uni.country, gpa);
}
