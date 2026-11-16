// Derived, memoised views over the static dataset (computed once per session).
import { data } from "../data";
import { buildFundedViews, buildViews, type ProgramView } from "../lib/programs";
import { buildProfessorViews, type ProfessorView } from "../lib/professors";

export { data };
/** school programs, then the Erasmus Mundus joint masters taken from the scholarship records */
export const views: ProgramView[] = [...buildViews(data), ...buildFundedViews(data.fundings)];
export const viewByKey = new Map(views.map(v => [v.key, v]));
/** Program keys that still exist; saved lists may hold keys of programs removed from the atlas. */
export const liveKeys = (keys: string[]) => keys.filter(k => viewByKey.has(k));
export const professorViews: ProfessorView[] = buildProfessorViews(data);
export const profByKey = new Map(professorViews.map(v => [v.key, v]));
export const profsByUni = new Map<string, ProfessorView[]>();
for (const p of professorViews) {
  const list = profsByUni.get(p.uni.id) ?? [];
  list.push(p);
  profsByUni.set(p.uni.id, list);
}
export const uniById = new Map(data.universities.map(u => [u.id, u]));
export const countryByCode = new Map(data.countries.map(c => [c.code, c]));
export const fundingById = new Map(data.fundings.map(f => [f.id, f]));
/** countries in display order: Türkiye first, then alphabetical */
export const countries = [...data.countries].sort((a, b) => (a.code === "tr" ? -1 : b.code === "tr" ? 1 : a.name.localeCompare(b.name, "tr")));
