// Derived, memoised views over the static dataset (computed once per session).
import { data } from "../data";
import { buildViews, type ProgramView } from "../lib/programs";

export { data };
export const views: ProgramView[] = buildViews(data);
export const viewByKey = new Map(views.map(v => [v.key, v]));
/** Program keys that still exist; saved lists may hold keys of programs removed from the atlas. */
export const liveKeys = (keys: string[]) => keys.filter(k => viewByKey.has(k));
export const uniById = new Map(data.universities.map(u => [u.id, u]));
export const countryByCode = new Map(data.countries.map(c => [c.code, c]));
export const fundingById = new Map(data.fundings.map(f => [f.id, f]));
/** countries in display order: Türkiye first, then alphabetical */
export const countries = [...data.countries].sort((a, b) => (a.code === "tr" ? -1 : b.code === "tr" ? 1 : a.name.localeCompare(b.name, "tr")));
