// Single source of truth for all research data. JSON files in data/ are parsed with these schemas
// both at build time (scripts/check.ts) and when the app loads (src/data/index.ts).
import { z } from "zod";

export const DateStr = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, "tarih YYYY-AA-GG olmalı")
  .refine(s => {
    const [y, m, d] = s.split("-").map(Number);
    const x = new Date(Date.UTC(y, m - 1, d));
    return x.getUTCFullYear() === y && x.getUTCMonth() === m - 1 && x.getUTCDate() === d;
  }, "takvimde böyle bir gün yok");
/** kesin = published announcement, tahmin = projected from last year's calendar */
export const Status = z.enum(["kesin", "tahmin"]);
/** fall/spring = Turkish güz/bahar, winter/summer = German-style Wintersemester/Sommersemester */
export const Term = z.enum(["fall", "spring", "winter", "summer"]);
export const Currency = z.enum(["EUR", "TRY", "USD", "CHF", "HUF", "SEK", "DKK", "GBP", "QAR", "SAR", "AED", "JPY", "KRW"]);
export const Per = z.enum(["semester", "year", "month", "total", "once"]);
/** Which applicants a rule or fee applies to */
export const Audience = z.enum(["all", "eu", "non-eu", "tr"]);
export const Lang = z.enum(["tr", "en", "de", "it", "fr"]);

export const Link = z.object({ label: z.string().min(1), url: z.string().url() });

export const Money = z.object({
  amount: z.number().nonnegative(),
  currency: Currency,
  per: Per,
});

export const Round = z.object({
  /** e.g. "erken", "normal", "geç", "ek tur", "AB dışı" */
  name: z.string().default("normal"),
  open: DateStr.optional(),
  deadline: DateStr.optional(),
  audience: Audience.default("all"),
});

export const Intake = z.object({
  term: Term,
  /** academic year the intake belongs to: "2027-28", or the calendar year for a summer term ("2027") */
  cycle: z.string().regex(/^\d{4}(-\d{2})?$/, 'dönem yılı "2027-28" ya da "2027" biçiminde olmalı'),
  /** "no" means this term explicitly does not admit (e.g. winter-only programs) */
  offered: z.enum(["yes", "no", "unknown"]),
  rounds: z.array(Round).default([]),
  status: Status,
  note: z.string().optional(),
});

/** ALES minimum: a number, or GPA-dependent tiers (first tier whose gpa <= applicant gpa applies) */
export const AlesMin = z.union([
  z.number().min(0).max(100),
  z.object({
    default: z.number().min(0).max(100),
    tiers: z.array(z.object({ gpa: z.number().min(0).max(4), ales: z.number().min(0).max(100) })).min(1),
  }),
]);

/** Subject areas the profile collects ECTS for. "cs" = any computer science course. */
export const AreaKey = z.enum(["math", "stats", "theory", "programming", "systems", "ai", "cs", "business", "other"]);

export const UniAssistMode = z.enum(["vpd", "full", "no"]);
export const UniAssist = z.object({
  mode: UniAssistMode,
  status: Status.default("kesin"),
  note: z.string().optional(),
  source: z.string().url().optional(),
});

export const Requirements = z.object({
  gpa: z
    .object({
      /** minimum on the given scale (4 or 100) */
      min: z.number().nonnegative().optional(),
      scale: z.union([z.literal(4), z.literal(100)]).default(4),
      /** German grade ceiling (1.0 best – 4.0 pass), compared after Bavarian-formula conversion */
      deMax: z.number().min(1).max(4).optional(),
      /** the school states that there is no minimum grade (different from "we do not know") */
      none: z.boolean().optional(),
      note: z.string().optional(),
    })
    .refine(g => g.min == null || g.min <= g.scale, "GNO alt sınırı ölçeği aşıyor")
    .optional(),
  english: z
    .object({
      ielts: z.number().min(0).max(9).optional(),
      /** TOEFL iBT on the 0–120 scale */
      toefl: z.number().min(0).max(120).optional(),
      yds: z.number().min(0).max(100).optional(),
      yokdil: z.number().min(0).max(100).optional(),
      pte: z.number().min(10).max(90).optional(),
      duolingo: z.number().min(10).max(160).optional(),
      cambridge: z.string().optional(),
      /** tests the school says it does not accept; a missing threshold alone only means "not recorded" */
      notAccepted: z.array(z.enum(["ielts", "toefl", "yds", "yokdil", "pte", "duolingo"])).optional(),
      /** degree taught in English may replace a test certificate */
      moiAccepted: z.boolean().optional(),
      note: z.string().optional(),
    })
    .optional(),
  otherLanguage: z.string().optional(),
  ales: z
    .object({
      min: AlesMin.optional(),
      /** GRE Quantitative accepted in place of ALES at this score */
      minGreQ: z.number().min(130).max(170).optional(),
      notRequired: z.boolean().optional(),
      /** ALES (or an accepted substitute) is required but the threshold is not known yet */
      required: z.boolean().optional(),
      /**
       * Whether a Turkish-degree applicant may send GRE instead of ALES. false = ALES only (some schools take GRE
       * only from foreign graduates); true without minGreQ = accepted, threshold unknown; unset = not recorded.
       */
      greAccepted: z.boolean().optional(),
      note: z.string().optional(),
    })
    .refine(a => !a.notRequired || (a.min == null && !a.required && a.minGreQ == null), "ALES aranmıyorsa eşik yazılmaz")
    .refine(a => a.greAccepted !== false || a.minGreQ == null, "GRE kabul edilmiyorsa GRE eşiği yazılmaz")
    .optional(),
  gre: z
    .object({
      policy: z.enum(["required", "recommended", "optional", "no"]),
      minQuant: z.number().min(130).max(170).optional(),
      minVerbal: z.number().min(130).max(170).optional(),
      /** Analytical Writing, 0–6 */
      minWriting: z.number().min(0).max(6).optional(),
      note: z.string().optional(),
    })
    .optional(),
  /** course match: minimum ECTS per subject area */
  ects: z
    .object({
      total: z.number().optional(),
      /** `keys` maps the school's own wording to the profile's fixed subject areas (an approximation) */
      areas: z.array(z.object({ area: z.string(), min: z.number(), keys: z.array(AreaKey).optional() })).default([]),
      note: z.string().optional(),
    })
    .optional(),
  documents: z.array(z.string()).optional(),
  /** where to apply: direct, uni-assist, Universitaly, … */
  portal: z.string().optional(),
  portalKind: z.enum(["direct", "uni-assist", "vpd", "universitaly", "email"]).optional(),
  portalUrl: z.string().url().optional(),
  /** "portal" = the link opens the application system itself; "info" = only a page that explains how to apply */
  portalUrlKind: z.enum(["portal", "info"]).optional(),
  /** further application systems the applicant also has to use, besides uni-assist */
  portalMore: z.array(z.object({ label: z.string(), url: z.string().url() })).optional(),
  /**
   * German schools only: the uni-assist step for an applicant with a Turkish bachelor's degree.
   * "vpd" = uni-assist preliminary review, then apply on the university portal; "full" = apply through
   * uni-assist, which forwards the file; "no" = apply to the university directly.
   */
  uniAssist: UniAssist.optional(),
  interview: z.string().optional(),
  workExperience: z.string().optional(),
  advisorLetter: z.enum(["required", "recommended"]).optional(),
  note: z.string().optional(),
});

export const Tuition = z.object({
  kind: z.enum(["free", "paid", "covered", "varies", "unknown"]),
  fee: Money.optional(),
  /** separate fee for non-EU applicants (Turkish citizens count as non-EU abroad) */
  feeNonEU: Money.optional(),
  note: z.string().optional(),
});

export const RegionalFee = z.object({
  region: z.string(),
  fee: Money,
  appliesTo: Audience,
  status: Status,
  note: z.string().optional(),
});

export const Costs = z.object({
  tuition: Tuition,
  /** Semesterbeitrag / ÖH / tassa regionale … */
  semesterFee: Money.optional(),
  regionalFee: RegionalFee.optional(),
  applicationFee: Money.optional(),
  livingPerMonth: Money.optional(),
  note: z.string().optional(),
});

export const Scholarship = z.object({
  name: z.string(),
  provider: z.string(),
  coverage: z.string(),
  amount: Money.optional(),
  deadline: DateStr.optional(),
  audience: Audience.default("all"),
  link: z.string().url().optional(),
  /** always written out: an unverified scholarship must not pass as "kesin" by default */
  status: Status,
  /** id of the full record in data/scholarships/, when there is one */
  ref: z.string().optional(),
});

export const Program = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  name: z.string(),
  /** human-readable degree/type text, e.g. "Tezli YL · Doktora", "MSc" */
  degree: z.string(),
  levels: z.array(z.enum(["master-thesis", "master-nonthesis", "master", "phd"])).min(1),
  fields: z.array(z.string()).min(1),
  languages: z.array(Lang).min(1),
  durationSemesters: z.number().optional(),
  ects: z.number().optional(),
  /** overrides the university intakes when present */
  intakes: z.array(Intake).optional(),
  requirements: Requirements.optional(),
  costs: Costs.optional(),
  scholarships: z.array(Scholarship).default([]),
  quota: z.string().optional(),
  notes: z.string().optional(),
  links: z.array(Link).default([]),
  /** pages this program's own facts were read from, when they differ from the school's */
  sources: z.array(Link).default([]),
  /** fields or facts on this program that could not yet be confirmed from official sources */
  unverified: z.array(z.string()).default([]),
  /** when this program was last checked against its sources; the school's date applies when absent */
  verifiedAt: DateStr.optional(),
});

export const University = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  country: z.string().length(2),
  name: z.string(),
  short: z.string(),
  city: z.string(),
  region: z.string().optional(),
  type: z.enum(["state", "foundation", "private"]),
  /** on the user's own shortlist of Turkey's strongest CS faculties (a hand-picked list, not a ranking) */
  topTier: z.boolean().default(false),
  languages: z.array(Lang).min(1),
  rankings: z
    .object({
      yok: z.string().optional(),
      csrankings: z.string().optional(),
      qs: z.number().optional(),
      the: z.number().optional(),
      /** THE subject ranking for computer science, as published (bands like "101–125" are kept as text) */
      theCs: z.object({ year: z.number(), rank: z.string() }).optional(),
      /** THE World University Rankings (overall), as published: "25", "=143", "301–325", "2001+" */
      theWorld: z.object({ year: z.number(), rank: z.string() }).optional(),
      note: z.string().optional(),
    })
    .default({}),
  /** institute-wide calendar, inherited by programs without their own intakes */
  intakes: z.array(Intake).default([]),
  /** default requirements, merged under program requirements */
  requirements: Requirements.optional(),
  costs: Costs.optional(),
  scholarships: z.array(Scholarship).default([]),
  admissionsSummary: z.string().optional(),
  fundingSummary: z.string().optional(),
  people: z.array(z.string()).default([]),
  links: z.array(Link).default([]),
  sources: z.array(Link).default([]),
  verifiedAt: DateStr,
  programs: z.array(Program).min(1),
});

export const TimelineEvent = z.object({
  s: DateStr,
  e: DateStr.optional(),
  t: z.string(),
  d: z.string().optional(),
  k: Status,
  uni: z.string().optional(),
});

export const Country = z.object({
  code: z.string().length(2),
  name: z.string(),
  flag: z.string(),
  currency: Currency,
  /** labels for the terms used in this country */
  terms: z.record(Term, z.object({ name: z.string(), starts: z.string() })),
  summary: z.string(),
  /** conversion of a Turkish 4.0 GPA to the local scale */
  gpaConversion: z
    .object({ method: z.literal("bavarian"), nMax: z.number(), nMin: z.number(), status: Status, note: z.string() })
    .optional(),
  facts: z.array(z.object({ label: z.string(), value: z.string(), status: Status.default("kesin") })).default([]),
  /** what a non-EU student must show for the visa / residence permit */
  proofOfFunds: z
    .object({
      /** blocked-account = money locked in a special account; own-funds = an ordinary account in the student's name */
      kind: z.enum(["blocked-account", "own-funds"]),
      amounts: z.array(z.object({ label: z.string(), money: Money })).min(1),
      accepted: z.array(z.string()).min(1),
      note: z.string().optional(),
      status: Status,
      source: Link,
    })
    .optional(),
  regionalFees: z.array(RegionalFee).default([]),
  scholarships: z.array(Scholarship).default([]),
  timeline: z.array(TimelineEvent).default([]),
  sources: z.array(Link).default([]),
  verifiedAt: DateStr,
});

/** Who runs a scholarship scheme; groups the scholarships page. */
export const FundingCategory = z.enum(["eu", "de", "it", "tr", "gulf", "other"]);
/** Lowercase ISO 3166 code of a study country; may be outside the four researched countries. */
export const CountryCode = z.string().regex(/^[a-z]{2}$/, "ülke kodu iki küçük harf olmalı");

export const FundingCall = z.object({
  /** academic year the funded studies start, e.g. "2027-28" */
  cycle: z.string(),
  /** e.g. "burs turu", "ücret muafiyeti turu"; omit for a single round */
  name: z.string().optional(),
  open: DateStr.optional(),
  deadline: DateStr.optional(),
  status: Status,
  note: z.string().optional(),
});

/** A labelled line of text, e.g. { k: "Akademik başarı", v: "0–70 puan…" }. */
export const Fact = z.object({ k: z.string(), v: z.string() });

/** Researched detail of one funded programme, shown on its own page (/burs/:id/:prog). */
export const ProgramDetail = z.object({
  about: z.string(),
  /** length, credits and start, e.g. "2 yıl, 120 ECTS. Ağustos 2027'de başlar." */
  duration: z.string(),
  /** diplomas awarded */
  degree: z.string(),
  /** study path, one row per semester or year */
  path: z.array(z.object({ when: z.string(), where: z.string(), what: z.string() })).min(1),
  /** specialisation tracks or second-year schools */
  tracks: z.array(z.object({ name: z.string(), where: z.string(), note: z.string().optional() })).default([]),
  /** who may apply: degree, courses, graduation date */
  eligibility: z.array(z.string()).default([]),
  /** how applicants are ranked */
  selection: z.array(Fact).default([]),
  funding: z.array(Fact).default([]),
  /** monthly living costs per city */
  living: z.array(Fact).default([]),
  careers: z.string().optional(),
  /** what matters for an applicant with a Turkish degree and passport */
  forTurkey: z.array(z.string()).default([]),
  contact: z.string().optional(),
  /** what could not be confirmed from the official pages */
  unverified: z.array(z.string()).default([]),
  sources: z.array(Link).min(1),
  verifiedAt: DateStr,
});

/** One degree programme inside an umbrella scheme (an Erasmus Mundus joint master, an AI school). */
export const FundedProgram = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  name: z.string(),
  short: z.string(),
  fields: z.array(z.string()).min(1),
  countries: z.array(CountryCode).min(1),
  partners: z.string(),
  /** whether the next intake (2027) awards the scheme's scholarships */
  scholarships: z.enum(["yes", "no", "unknown"]),
  calls: z.array(FundingCall).default([]),
  stipend: Money.optional(),
  /** fee for students admitted without the scholarship */
  selfFundedFee: Money.optional(),
  requirements: z.string().optional(),
  /** structured entry requirements, checked against the profile */
  admission: Requirements.optional(),
  note: z.string().optional(),
  link: z.string().url(),
  detail: ProgramDetail.optional(),
});

/** Degree a quota asks for: msc = master's only, msc-phd = a doctorate with an optional master's first, phd = doctorate only. */
export const QuotaLevel = z.enum(["msc", "msc-phd", "phd"]);

/** One line of an official quota table: a field studied abroad on behalf of one institution. */
export const QuotaRow = z.object({
  /** the table's own field code, e.g. "20261037" */
  code: z.string().regex(/^\d+$/),
  body: z.string(),
  area: z.string(),
  /** application group; applicants rank groups, not single fields */
  group: z.string(),
  /** quota of this line */
  n: z.number().int().positive(),
  level: QuotaLevel,
  countries: z.array(CountryCode).min(1),
  /** post the graduate is appointed to */
  post: z.string(),
});

/** The quotas of one call that accept one bachelor's degree (YLSY / 1416). */
export const QuotaTable = z.object({
  cycle: z.string(),
  /** the bachelor's degree the rows were filtered for, with its code in the table */
  degree: z.string(),
  /** quota of the whole call, all degrees */
  total: z.number().int().positive(),
  note: z.string().optional(),
  rows: z.array(QuotaRow).min(1),
  sources: z.array(Link).min(1),
  verifiedAt: DateStr,
});

export const Funding = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  name: z.string(),
  provider: z.string(),
  category: FundingCategory,
  hostCountries: z.array(CountryCode).min(1),
  hostNote: z.string().optional(),
  summary: z.string(),
  /** full = tuition and living costs; partial = one of them or a capped share; small = a top-up */
  level: z.enum(["full", "partial", "small"]),
  /** covered = paid by the scholarship; waived = the school drops it; free = the school charges none anyway */
  tuition: z.enum(["covered", "waived", "partial", "free", "not-covered", "varies"]),
  tuitionNote: z.string().optional(),
  stipend: Money.optional(),
  stipendNote: z.string().optional(),
  extras: z.array(z.string()).default([]),
  /** whether the award letter can stand in for the blocked account / proof of funds */
  blockedAccount: z.enum(["replaces", "partial", "no", "unknown", "na"]),
  blockedAccountNote: z.string().optional(),
  /** open to Turkish citizens */
  turkish: z.enum(["yes", "no", "conditional"]),
  /** funds a computer-science master's */
  cs: z.enum(["yes", "limited", "no"]),
  csNote: z.string().optional(),
  requirements: Requirements.optional(),
  ageMax: z.number().optional(),
  /** service, work or repayment duties that come with the money */
  obligation: z.string().optional(),
  calls: z.array(FundingCall).default([]),
  howToApply: z.array(z.string()).default([]),
  notes: z.array(z.string()).default([]),
  programs: z.array(FundedProgram).default([]),
  quotas: QuotaTable.optional(),
  links: z.array(Link).default([]),
  sources: z.array(Link).min(1),
  verifiedAt: DateStr,
});

export const Field = z.object({ n: z.string(), d: z.string(), note: z.string() });
export const Fields = z.record(z.string(), Field);

export const Fx = z.object({
  date: DateStr,
  source: z.string(),
  /** how many units of the currency equal 1 EUR */
  perEUR: z.record(Currency, z.number().positive()),
});

export const CsrRow = z.object({ i: z.string(), a: z.number(), b: z.number(), p: z.number(), people: z.string() });

/** Live facts a checklist item can show, computed from the user's shortlist, profile and country data. */
export const HintKind = z.enum(["shortlist", "english", "ales", "gre", "gpa", "ects", "pof", "advisor", "portal", "fees", "german", "extraDocs", "moi", "interview", "emCalls"]);

/** One step of the application to-do list (data/checklist.json). */
export const ChecklistItem = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/, "id yalnızca a-z 0-9 - içermeli"),
  /** "all" = every country; otherwise country codes or track ids (e.g. "em") the step belongs to */
  scope: z.union([z.literal("all"), z.array(z.string().regex(/^[a-z]{2,12}$/)).min(1)]),
  phase: z.string(),
  title: z.string(),
  detail: z.string(),
  /** rough timing, e.g. "son başvurudan 2 ay önce" */
  when: z.string().optional(),
  /** structured offset in days before the earliest deadline in the item's scope */
  whenDaysBefore: z.number().int().nonnegative().optional(),
  /** only applies to some applicants, e.g. "Erkek adaylar" */
  condition: z.string().optional(),
  /** "info" = a fact to know, not a box to tick */
  kind: z.enum(["task", "info"]).default("task"),
  hint: HintKind.optional(),
  /** official pages */
  links: z.array(Link).default([]),
  /** pages inside the atlas, e.g. { label: "Burslar", path: "/burslar" } */
  pages: z.array(z.object({ label: z.string(), path: z.string().startsWith("/") })).default([]),
});

export const Checklist = z.object({
  verifiedAt: DateStr,
  phases: z.array(z.object({ id: z.string(), name: z.string(), desc: z.string() })).min(1),
  /** sections that are not a country, e.g. Erasmus Mundus; shown after the country sections */
  tracks: z.array(z.object({ id: z.string().regex(/^[a-z]{2,12}$/), name: z.string(), desc: z.string() })).default([]),
  items: z.array(ChecklistItem).min(1),
});

/** One published league table (THE, QS, ARWU…), overall or for computer science. */
export const RankingSource = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/, "id yalnızca a-z 0-9 - içermeli"),
  /** official title of the edition, e.g. "THE World University Rankings 2027" */
  name: z.string(),
  /** column header, e.g. "THE" */
  short: z.string(),
  /** edition as the publisher labels it: "2027", "2026-2027", "2016–2026" */
  edition: z.string(),
  kind: z.enum(["overall", "cs"]),
  publisher: z.string(),
  url: z.string().url(),
  retrievedAt: DateStr,
  /** deepest position the list publishes; a school missing from it ranks below this */
  listedTo: z.number().int().positive().optional(),
  note: z.string().optional(),
});

export const RankingEntry = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/, "id yalnızca a-z 0-9 - içermeli"),
  name: z.string(),
  short: z.string(),
  city: z.string(),
  /** id of the school in data/universities, when the atlas covers it */
  uni: z.string().optional(),
  note: z.string().optional(),
  /** university-wide procedure on uni-assist's member list; absent from the list = "no". Programs may differ. */
  uniAssist: UniAssistMode.optional(),
  /** source id → rank text as published: "25", "=143", "301–325", "1401+" */
  ranks: z.record(z.string(), z.string()),
});

/** data/rankings/<country>.json: that country's schools across several rankings */
export const RankingTable = z.object({
  country: z.string(),
  sources: z.array(RankingSource).min(1),
  /** one sentence on which schools the table holds; "{n}" is replaced by the number of entries */
  scope: z.string().optional(),
  entries: z.array(RankingEntry),
  /** where the entries' uniAssist values come from */
  uniAssistSource: z.object({ url: z.string().url(), retrievedAt: DateStr }).optional(),
});

/** Focused research areas for filtering professors alongside data/fields.json. */
export const ProfessorTopic = z.enum([
  "ml-dl",
  "llm-nlp",
  "multimodal",
  "fin-ml",
  "data-ir",
  "vision",
  "systems-ai",
  "theory-stats",
  "rl-agents",
]);

export const ProfessorHighlight = z.object({
  period: z.string().optional(),
  title: z.string().min(1),
  detail: z.string().min(1),
});

/** Researched faculty profile for cold outreach and advisor matching. */
export const Professor = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  name: z.string().min(1),
  title: z.string().min(1),
  department: z.string().min(1),
  lab: z.string().optional(),
  email: z.string().email().optional(),
  emailNote: z.string().optional(),
  fields: z.array(z.string()).min(1),
  topics: z.array(ProfessorTopic).min(1),
  keywords: z.array(z.string()).default([]),
  programs: z.array(z.string()).default([]),
  summary: z.string().min(1),
  highlights: z.array(ProfessorHighlight).min(1),
  recentWork: z.array(z.string()).min(1),
  mailHook: z.string().min(1),
  supervisionNote: z.string().optional(),
  links: z.array(Link).min(1),
  sources: z.array(Link).min(1),
  status: Status,
  unverified: z.array(z.string()).default([]),
  verifiedAt: DateStr,
});

/** data/professors/<country>/<uni>.json */
export const ProfessorRoster = z.object({
  uni: z.string().regex(/^[a-z0-9-]+$/),
  verifiedAt: DateStr,
  note: z.string().optional(),
  professors: z.array(Professor).default([]),
});

export type Status = z.infer<typeof Status>;
export type Term = z.infer<typeof Term>;
export type Currency = z.infer<typeof Currency>;
export type Lang = z.infer<typeof Lang>;
export type Link = z.infer<typeof Link>;
export type Money = z.infer<typeof Money>;
export type Round = z.infer<typeof Round>;
export type Intake = z.infer<typeof Intake>;
export type AlesMin = z.infer<typeof AlesMin>;
export type Requirements = z.infer<typeof Requirements>;
export type UniAssist = z.infer<typeof UniAssist>;
export type AreaKey = z.infer<typeof AreaKey>;
export type UniAssistMode = z.infer<typeof UniAssistMode>;
export type Costs = z.infer<typeof Costs>;
export type Scholarship = z.infer<typeof Scholarship>;
export type Program = z.infer<typeof Program>;
export type University = z.infer<typeof University>;
export type TimelineEvent = z.infer<typeof TimelineEvent>;
export type Country = z.infer<typeof Country>;
export type FundingCategory = z.infer<typeof FundingCategory>;
export type FundingCall = z.infer<typeof FundingCall>;
export type FundedProgram = z.infer<typeof FundedProgram>;
export type ProgramDetail = z.infer<typeof ProgramDetail>;
export type Fact = z.infer<typeof Fact>;
export type Funding = z.infer<typeof Funding>;
export type QuotaLevel = z.infer<typeof QuotaLevel>;
export type QuotaRow = z.infer<typeof QuotaRow>;
export type QuotaTable = z.infer<typeof QuotaTable>;
export type Field = z.infer<typeof Field>;
export type Fx = z.infer<typeof Fx>;
export type CsrRow = z.infer<typeof CsrRow>;
export type ChecklistItem = z.infer<typeof ChecklistItem>;
export type Checklist = z.infer<typeof Checklist>;
export type HintKind = z.infer<typeof HintKind>;
export type RankingSource = z.infer<typeof RankingSource>;
export type RankingEntry = z.infer<typeof RankingEntry>;
export type RankingTable = z.infer<typeof RankingTable>;
export type ProfessorTopic = z.infer<typeof ProfessorTopic>;
export type ProfessorHighlight = z.infer<typeof ProfessorHighlight>;
export type Professor = z.infer<typeof Professor>;
export type ProfessorRoster = z.infer<typeof ProfessorRoster>;
