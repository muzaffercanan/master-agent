// Pure view builder, URL-persisted filters, and search helpers for researched professors.
import type { Dataset } from "../data/dataset";
import { ProfessorTopic, type Country, type Professor, type Program, type University } from "../schema";
import { matchesSchoolTier } from "./filters";
import { rankPos } from "./rank";
import { fold } from "./text";

export interface ProfessorView {
  key: string;
  prof: Professor;
  uni: University;
  country: Country;
  verifiedAt: string;
  linkedPrograms: Program[];
}

export const PROF_TOPICS = ProfessorTopic.options;

export function buildProfessorViews(dataset: Dataset): ProfessorView[] {
  const unis = new Map(dataset.universities.map(u => [u.id, u]));
  const countries = new Map(dataset.countries.map(c => [c.code, c]));
  const out: ProfessorView[] = [];
  for (const roster of dataset.professors) {
    const uni = unis.get(roster.uni);
    if (!uni) continue;
    const country = countries.get(uni.country);
    if (!country) continue;
    const progById = new Map(uni.programs.map(p => [p.id, p]));
    for (const prof of roster.professors) {
      const explicit = prof.programs.map(id => progById.get(id)).filter((p): p is Program => !!p);
      const linkedPrograms = explicit.length
        ? explicit
        : uni.programs.filter(p => p.fields.some(f => prof.fields.includes(f)));
      out.push({
        key: `${uni.id}/${prof.id}`,
        prof,
        uni,
        country,
        verifiedAt: prof.verifiedAt || roster.verifiedAt,
        linkedPrograms,
      });
    }
  }
  return out;
}

export interface ProfFilters {
  scope: "" | "tr" | "abroad";
  country: string[];
  city: string[];
  uni: string[];
  field: string[];
  topic: ProfessorTopic[];
  prog: string;
  top: boolean;
  rank: number | null;
  hasEmail: boolean;
  hid: boolean;
  q: string;
  sort: "rank" | "uni" | "name" | "country";
}

export const DEFAULT_PROF_FILTERS: ProfFilters = {
  scope: "",
  country: [],
  city: [],
  uni: [],
  field: [],
  topic: [],
  prog: "",
  top: false,
  rank: null,
  hasEmail: false,
  hid: false,
  q: "",
  sort: "rank",
};

const LISTS = ["country", "city", "uni", "field"] as const;
const BOOLS = ["top", "hasEmail", "hid"] as const;
const TOPIC_SET = new Set<string>(PROF_TOPICS);

export function parseProfFilters(sp: URLSearchParams): ProfFilters {
  const f: ProfFilters = { ...DEFAULT_PROF_FILTERS };
  for (const k of LISTS) f[k] = (sp.get(k) ?? "").split(",").filter(Boolean);
  f.topic = (sp.get("topic") ?? "")
    .split(",")
    .filter((t): t is ProfessorTopic => TOPIC_SET.has(t));
  for (const k of BOOLS) f[k] = sp.get(k) === "1";
  const rankVal = parseFloat(sp.get("rank") ?? "");
  f.rank = isNaN(rankVal) ? null : rankVal;
  const scope = sp.get("scope");
  f.scope = scope === "tr" || scope === "abroad" ? scope : "";
  f.prog = sp.get("prog") ?? "";
  f.q = sp.get("q") ?? "";
  const sort = sp.get("sort");
  f.sort = sort === "uni" || sort === "name" || sort === "country" ? sort : "rank";
  return f;
}

export function serializeProfFilters(f: ProfFilters): URLSearchParams {
  const sp = new URLSearchParams();
  for (const k of LISTS) if (f[k].length) sp.set(k, f[k].join(","));
  if (f.topic.length) sp.set("topic", f.topic.join(","));
  for (const k of BOOLS) if (f[k]) sp.set(k, "1");
  if (f.rank != null) sp.set("rank", String(f.rank));
  if (f.scope) sp.set("scope", f.scope);
  if (f.prog) sp.set("prog", f.prog);
  if (f.q) sp.set("q", f.q);
  if (f.sort !== "rank") sp.set("sort", f.sort);
  return sp;
}

export function isProfHidden(v: Pick<ProfessorView, "uni">, hidden: string[]): boolean {
  return hidden.includes(`okul:${v.uni.id}`);
}

export function matchesProfQuery(v: ProfessorView, q: string): boolean {
  if (!q) return true;
  const n = fold(q);
  const { prof: p, uni: u, country: c } = v;
  const hay = [
    p.name,
    p.title,
    p.department,
    p.lab ?? "",
    p.email ?? "",
    p.summary,
    p.mailHook,
    p.supervisionNote ?? "",
    ...p.keywords,
    ...p.recentWork,
    ...p.highlights.flatMap(h => [h.title, h.detail]),
    u.name,
    u.short,
    u.city,
    u.region ?? "",
    c.name,
  ]
    .map(fold)
    .join(" | ");
  return n.split(/\s+/).every(t => hay.includes(t));
}

export function matchesProfProgram(v: ProfessorView, progKey: string): boolean {
  if (!progKey) return true;
  const [uniId, progId] = progKey.split("/");
  if (v.uni.id !== uniId || !progId) return false;
  return v.linkedPrograms.some(p => p.id === progId);
}

export function applyProfFilters(items: ProfessorView[], f: ProfFilters, ctx: { hidden?: string[] } = {}): ProfessorView[] {
  const hidden = ctx.hidden ?? [];
  const out = items.filter(v => {
    if (!f.hid && hidden.length && isProfHidden(v, hidden)) return false;
    if (f.scope === "tr" && v.uni.country !== "tr") return false;
    if (f.scope === "abroad" && v.uni.country === "tr") return false;
    if (f.country.length && !f.country.includes(v.uni.country)) return false;
    if (f.city.length && !f.city.includes(v.uni.city)) return false;
    if (f.uni.length && !f.uni.includes(v.uni.id)) return false;
    if (f.field.length && !v.prof.fields.some(x => f.field.includes(x))) return false;
    if (f.topic.length && !v.prof.topics.some(x => f.topic.includes(x))) return false;
    if (f.prog && !matchesProfProgram(v, f.prog)) return false;
    if (!matchesSchoolTier(v.uni, f.top, f.rank)) return false;
    if (f.hasEmail && !v.prof.email) return false;
    return matchesProfQuery(v, f.q);
  });

  const byName = (a: ProfessorView, b: ProfessorView) => a.prof.name.localeCompare(b.prof.name, "tr");
  const byUni = (a: ProfessorView, b: ProfessorView) => a.uni.short.localeCompare(b.uni.short, "tr") || byName(a, b);
  const worldRank = (v: ProfessorView) => (v.uni.rankings.theWorld ? rankPos(v.uni.rankings.theWorld.rank) : undefined) ?? Infinity;
  const countryOrder = (v: ProfessorView) => (v.country.code === "tr" ? "0" : `1-${v.country.name}`);

  const sorters: Record<ProfFilters["sort"], (a: ProfessorView, b: ProfessorView) => number> = {
    rank: (a, b) => worldRank(a) - worldRank(b) || byUni(a, b),
    uni: byUni,
    name: (a, b) => byName(a, b) || byUni(a, b),
    country: (a, b) => countryOrder(a).localeCompare(countryOrder(b), "tr") || byUni(a, b),
  };
  return out.sort(sorters[f.sort]);
}
