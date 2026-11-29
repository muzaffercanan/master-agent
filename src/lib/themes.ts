// Theme catalog and pure helpers for Master Atlası's 12 color themes (2 classic + 10 new).

export const THEME_STORAGE_KEY = "mla_theme";

export type ThemeId =
  | "light"
  | "dark"
  | "parchment"
  | "nordic"
  | "sage"
  | "terracotta"
  | "lavender"
  | "midnight"
  | "espresso"
  | "norddark"
  | "forest"
  | "plum";

export type ThemeChoice = ThemeId | "system";

export interface ThemePreview {
  bg: string;
  paper: string;
  rail: string;
  line: string;
  ink: string;
  accent: string;
  ok: string;
  copper: string;
}

export interface ThemeMeta {
  id: ThemeId;
  name: string;
  desc: string;
  scheme: "light" | "dark";
  classic?: boolean;
  themeColor: string;
  preview: ThemePreview;
}

export const THEMES: readonly ThemeMeta[] = [
  {
    id: "light",
    name: "Klasik Açık",
    desc: "Beyaz kâğıt, orman yeşili",
    scheme: "light",
    classic: true,
    themeColor: "#F5F5F3",
    preview: { bg: "#FFFFFF", paper: "#FFFFFF", rail: "#F5F5F3", line: "#E6E5E0", ink: "#161615", accent: "#1B4D3E", ok: "#1E6B47", copper: "#7A542E" },
  },
  {
    id: "parchment",
    name: "Parşömen",
    desc: "Sıcak krem kâğıt, bordo vurgu",
    scheme: "light",
    themeColor: "#EFE6D5",
    preview: { bg: "#F7F1E5", paper: "#FCF8F0", rail: "#EFE6D5", line: "#E0D4BE", ink: "#261E16", accent: "#8B2635", ok: "#1E6642", copper: "#7A5016" },
  },
  {
    id: "nordic",
    name: "Kuzey Fiyordu",
    desc: "Serin buzul tonu, kobalt mavi",
    scheme: "light",
    themeColor: "#E9EFF6",
    preview: { bg: "#F4F7FA", paper: "#FFFFFF", rail: "#E9EFF6", line: "#DAE3EE", ink: "#132030", accent: "#1B5599", ok: "#186A4B", copper: "#7A4C22" },
  },
  {
    id: "sage",
    name: "Adaçayı",
    desc: "Botanik yeşil, çam vurgusu",
    scheme: "light",
    themeColor: "#E7EFE9",
    preview: { bg: "#F2F6F3", paper: "#FAFCFA", rail: "#E7EFE9", line: "#D4E1D8", ink: "#15241B", accent: "#236148", ok: "#1D6843", copper: "#854B28" },
  },
  {
    id: "terracotta",
    name: "Toskana",
    desc: "Sıcak taş ve kiremit tonu",
    scheme: "light",
    themeColor: "#F3E9DF",
    preview: { bg: "#FAF4EE", paper: "#FFFBF7", rail: "#F3E9DF", line: "#E5D7C9", ink: "#261B16", accent: "#9F3F20", ok: "#1F6846", copper: "#6D4C2D" },
  },
  {
    id: "lavender",
    name: "Lavanta",
    desc: "Yumuşak eflatun, erik vurgu",
    scheme: "light",
    themeColor: "#EDE9F5",
    preview: { bg: "#F6F4FA", paper: "#FCFBFF", rail: "#EDE9F5", line: "#DDD6EB", ink: "#1D1829", accent: "#5B3896", ok: "#1C6B4B", copper: "#7E4D2B" },
  },
  {
    id: "dark",
    name: "Klasik Koyu",
    desc: "Kömür zemin, nane yeşili",
    scheme: "dark",
    classic: true,
    themeColor: "#111110",
    preview: { bg: "#141413", paper: "#191917", rail: "#111110", line: "#282825", ink: "#ECEBE6", accent: "#74BE9E", ok: "#74BE9E", copper: "#D6A874" },
  },
  {
    id: "midnight",
    name: "Gece Mavisi",
    desc: "Derin lacivert, gök mavisi",
    scheme: "dark",
    themeColor: "#0B111A",
    preview: { bg: "#0E1520", paper: "#131C2B", rail: "#0B111A", line: "#202D42", ink: "#E6EDF7", accent: "#63B3ED", ok: "#65C79B", copper: "#E0A96D" },
  },
  {
    id: "espresso",
    name: "Espresso",
    desc: "Koyu kahve, kehribar vurgu",
    scheme: "dark",
    themeColor: "#120E0C",
    preview: { bg: "#171210", paper: "#1E1815", rail: "#120E0C", line: "#2F2621", ink: "#F2E9E1", accent: "#E2A264", ok: "#7BC292", copper: "#D4966A" },
  },
  {
    id: "norddark",
    name: "Kutup Gecesi",
    desc: "Arktik arduvaz, buzul turkuazı",
    scheme: "dark",
    themeColor: "#171B24",
    preview: { bg: "#1C212B", paper: "#222834", rail: "#171B24", line: "#2E3646", ink: "#ECEFF4", accent: "#76C7D1", ok: "#7CC494", copper: "#D9A773" },
  },
  {
    id: "forest",
    name: "Kara Orman",
    desc: "Koyu çam gecesi, zümrüt yeşil",
    scheme: "dark",
    themeColor: "#0B120F",
    preview: { bg: "#0F1714", paper: "#141F1B", rail: "#0B120F", line: "#22322B", ink: "#E6EFEA", accent: "#5CCB95", ok: "#5CCB95", copper: "#D9A871" },
  },
  {
    id: "plum",
    name: "Mürdüm",
    desc: "Kadife gece moru, ametist",
    scheme: "dark",
    themeColor: "#100D16",
    preview: { bg: "#15111D", paper: "#1C1726", rail: "#100D16", line: "#2C253B", ink: "#EEEAF6", accent: "#B892F2", ok: "#72C89E", copper: "#E0A37E" },
  },
];

export const THEME_IDS: readonly ThemeId[] = THEMES.map(t => t.id);

const THEME_BY_ID = new Map<ThemeId, ThemeMeta>(THEMES.map(t => [t.id, t]));

export function isThemeId(value: unknown): value is ThemeId {
  return typeof value === "string" && THEME_BY_ID.has(value as ThemeId);
}

export function getTheme(id: ThemeId): ThemeMeta {
  return THEME_BY_ID.get(id)!;
}

/** Resolves a stored preference ("system" or a concrete theme ID) to the effective ThemeMeta. */
export function resolveTheme(choice: ThemeChoice, systemDark: boolean): ThemeMeta {
  if (choice === "system") return getTheme(systemDark ? "dark" : "light");
  return getTheme(choice);
}

export function parseThemeChoice(raw: string | null | undefined): ThemeChoice {
  return isThemeId(raw) ? raw : "system";
}
