// The part of the user's state that is not notes (profile, lists, tracker, to-do ticks), as it is
// mirrored to notes/kullanici.json and read back from a backup file. Pure, so the dev-server
// plugin and the tests can use it.
import { z } from "zod";
import { EMPTY_PROFILE, GERMAN_LEVELS, type ExamDateKey, type GermanLevel, type Profile } from "./eligibility";
import { mergeNotes, type Note } from "./notes";
import { cleanQaEdits, mergeQaEdits, type QaEdits } from "./qaedit";
import { fold } from "./text";

export const TRACK_STATUSES = ["araştırılıyor", "hazırlanıyor", "başvuruldu", "mülakat", "kabul", "ret", "vazgeçildi"] as const;
export type TrackStatus = (typeof TRACK_STATUSES)[number];
export interface TrackEntry {
  status: TrackStatus;
  docs: Record<string, boolean>;
  notes: string;
  updated: string;
  /** YYYY-MM-DD the application was submitted */
  appliedAt?: string;
  /** application fee paid, e.g. "75 €" */
  paidFee?: string;
  /** who wrote reference letters and when, e.g. "Prof. X (2 Kas), Doç. Y (4 Kas)" */
  refLetters?: string;
  /** YYYY-MM-DD the admission decision arrived */
  resultAt?: string;
}

const DOC_IDS: Record<string, string> = {
  "Transkript": "doc:transcript",
  "Diploma / mezuniyet belgesi": "doc:diploma",
  "CV": "doc:cv",
  "Niyet mektubu": "doc:sop",
  "Referans mektubu 1": "doc:ref1",
  "Referans mektubu 2": "doc:ref2",
  "İngilizce belgesi": "doc:english",
  "ALES sonuç belgesi": "doc:ales",
  "GRE sonucu": "doc:gre",
  "Danışman kabul mektubu": "doc:advisor",
};

/** Stable key for a document checkbox so renaming labels does not lose ticks. */
export function docId(label: string): string {
  return DOC_IDS[label] ?? `doc:custom:${fold(label).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`;
}

/** True when a document is ticked under either its stable ID or its legacy display label. */
export function isDocDone(docs: Record<string, boolean>, label: string): boolean {
  return !!(docs[docId(label)] || docs[label]);
}

export const MAX_COMPARE = 4;

/** Everything except notes; `updated` is the ISO time of the last change the user made. */
export interface UserData {
  profile: Profile;
  shortlist: string[];
  compare: string[];
  hidden?: string[];
  tracker: Record<string, TrackEntry>;
  checklist: Record<string, boolean>;
  /** the user's edits and deletions of Soru-Cevap answers, by answer id (see qaedit.ts) */
  qa?: QaEdits;
  updated?: string;
}

export const EMPTY_USER: UserData = {
  profile: EMPTY_PROFILE,
  shortlist: [],
  compare: [],
  tracker: {},
  checklist: {},
};

const FIELDS = ["profile", "shortlist", "compare", "hidden", "tracker", "checklist", "qa", "updated"] as const;
const SCORE_KEYS = ["gpa", "ales", "ielts", "toefl", "yds", "yokdil", "pte", "duolingo", "greQ", "greV", "greAW"] as const;

const strings = (x: unknown): x is string[] => Array.isArray(x) && x.every(v => typeof v === "string");
const record = (x: unknown): x is Record<string, unknown> => !!x && typeof x === "object" && !Array.isArray(x);
const uniq = (xs: string[]) => [...new Set(xs)];

function cleanChecklist(raw: unknown): Record<string, boolean> {
  if (!record(raw)) return {};
  const out: Record<string, boolean> = {};
  for (const [k, v] of Object.entries(raw)) if (v === true) out[k] = true;
  return out;
}

function cleanTrackEntry(raw: unknown): TrackEntry | null {
  if (!record(raw)) return null;
  const status = typeof raw.status === "string" && (TRACK_STATUSES as readonly string[]).includes(raw.status) ? (raw.status as TrackStatus) : "araştırılıyor";
  const docs = cleanChecklist(raw.docs);
  const notes = typeof raw.notes === "string" ? raw.notes : "";
  const updated = typeof raw.updated === "string" ? raw.updated : "";
  const e: TrackEntry = { status, docs, notes, updated };
  if (typeof raw.appliedAt === "string" && /^\d{4}-\d{2}-\d{2}$/.test(raw.appliedAt)) e.appliedAt = raw.appliedAt;
  if (typeof raw.paidFee === "string" && raw.paidFee.trim()) e.paidFee = raw.paidFee.trim();
  if (typeof raw.refLetters === "string" && raw.refLetters.trim()) e.refLetters = raw.refLetters.trim();
  if (typeof raw.resultAt === "string" && /^\d{4}-\d{2}-\d{2}$/.test(raw.resultAt)) e.resultAt = raw.resultAt;
  return e;
}

function cleanTracker(raw: unknown): Record<string, TrackEntry> {
  if (!record(raw)) return {};
  const out: Record<string, TrackEntry> = {};
  for (const [k, v] of Object.entries(raw)) {
    const e = cleanTrackEntry(v);
    if (e) out[k] = e;
  }
  return out;
}

function cleanProfile(raw: unknown): Profile {
  if (!record(raw)) return { ...EMPTY_PROFILE, ects: {} };
  const p: Profile = {
    gpaScale: raw.gpaScale === 100 ? 100 : 4,
    nonEU: typeof raw.nonEU === "boolean" ? raw.nonEU : true,
    ects: {},
  };
  for (const k of SCORE_KEYS) {
    const v = raw[k];
    if (typeof v === "number" && Number.isFinite(v)) p[k] = v;
  }
  if (typeof raw.deGrade === "number" && Number.isFinite(raw.deGrade)) p.deGrade = raw.deGrade;
  if (raw.moi === true) p.moi = true;
  if (typeof raw.germanLevel === "string" && (GERMAN_LEVELS as readonly string[]).includes(raw.germanLevel)) p.germanLevel = raw.germanLevel as GermanLevel;
  if (typeof raw.workMonths === "number" && Number.isFinite(raw.workMonths) && raw.workMonths >= 0) p.workMonths = raw.workMonths;
  if (record(raw.examDates)) {
    const dates: Partial<Record<ExamDateKey, string>> = {};
    for (const k of ["ales", "ielts", "toefl", "yds", "yokdil", "pte", "duolingo", "gre"] as ExamDateKey[]) {
      const d = raw.examDates[k];
      if (typeof d === "string" && /^\d{4}-\d{2}-\d{2}$/.test(d)) dates[k] = d;
    }
    if (Object.keys(dates).length) p.examDates = dates;
  }
  if (record(raw.ects)) {
    for (const [k, v] of Object.entries(raw.ects)) {
      if (typeof v === "number" && Number.isFinite(v)) p.ects[k] = v;
    }
  }
  return p;
}

/** Normalises an untrusted partial object into a full UserData shape without dropping valid fields. */
export function normalizeUser(raw: unknown): UserData {
  if (!record(raw)) return { ...EMPTY_USER, profile: { ...EMPTY_PROFILE, ects: {} } };
  const out: UserData = {
    profile: cleanProfile(raw.profile),
    shortlist: strings(raw.shortlist) ? uniq(raw.shortlist) : [],
    compare: strings(raw.compare) ? uniq(raw.compare).slice(0, MAX_COMPARE) : [],
    tracker: cleanTracker(raw.tracker),
    checklist: cleanChecklist(raw.checklist),
  };
  if (strings(raw.hidden) && raw.hidden.length) out.hidden = uniq(raw.hidden);
  const qa = cleanQaEdits(raw.qa);
  if (Object.keys(qa).length) out.qa = qa;
  if (typeof raw.updated === "string" && raw.updated) out.updated = raw.updated;
  return out;
}

/** The mirrored fields of a state object, nothing else. */
export function pickUser(s: Partial<UserData>): UserData {
  const raw: Record<string, unknown> = {};
  for (const k of FIELDS) if (s[k] !== undefined) raw[k] = s[k];
  return normalizeUser(raw);
}

/** True when `a` was changed later than `b`. A copy the user never touched has no `updated` and never wins. */
export function isNewer(a: { updated?: string } | null | undefined, b: { updated?: string } | null | undefined): boolean {
  return (a?.updated ?? "") > (b?.updated ?? "");
}

/** True when a UserData copy holds any non-default information (even if legacy and missing `updated`). */
export function hasUserData(u: Partial<UserData> | null | undefined): boolean {
  if (!u) return false;
  const n = normalizeUser(u);
  if (n.updated) return true;
  if (n.shortlist.length || n.compare.length || (n.hidden?.length ?? 0) > 0) return true;
  if (Object.keys(n.tracker).length || Object.keys(n.checklist).length || Object.keys(n.qa ?? {}).length) return true;
  if (Object.keys(n.profile.ects).length) return true;
  if (n.profile.gpaScale !== 4 || n.profile.nonEU !== true) return true;
  return SCORE_KEYS.some(k => n.profile[k] != null);
}

/**
 * Deterministic, non-destructive merge of two UserData snapshots (`a` and `b`):
 * 1. Order `[newer, older]` by `updated` timestamp (ties keep `a` first).
 * 2. `profile`: for each score, `newer`'s defined value wins, falling back to `older`'s defined value so an
 *    empty profile never erases scores; `ects` keys are unioned with `newer` winning on key collision.
 * 3. `shortlist` and `hidden`: set union preserving `newer` order first.
 * 4. `compare`: set union preserving `newer` order first, capped at `MAX_COMPARE` (4).
 * 5. `checklist`: union of all `true` ticks.
 * 6. `qa` (Soru-Cevap edits): union of answer ids; the later change to each answer wins.
 * 7. `tracker`: union of program keys; when both sides track the same key, the entry with the later
 *    `updated` wins for `status`, non-empty `notes` are kept if the newer edit left `notes` blank, and
 *    ticked `docs` are unioned.
 */
export function mergeUser(a: Partial<UserData> | null | undefined, b: Partial<UserData> | null | undefined): UserData {
  const na = normalizeUser(a);
  const nb = normalizeUser(b);
  const [newer, older] = isNewer(nb, na) ? [nb, na] : [na, nb];
  const newerTouched = hasUserData(newer);
  const olderTouched = hasUserData(older);

  const profile: Profile = {
    gpaScale: newer.updated ? newer.profile.gpaScale : older.updated ? older.profile.gpaScale : newer.profile.gpaScale !== 4 ? newer.profile.gpaScale : older.profile.gpaScale,
    nonEU: newer.updated ? newer.profile.nonEU : older.updated ? older.profile.nonEU : newerTouched ? newer.profile.nonEU : olderTouched ? older.profile.nonEU : true,
    ects: { ...older.profile.ects, ...newer.profile.ects },
  };
  for (const k of SCORE_KEYS) {
    const val = newer.profile[k] ?? older.profile[k];
    if (val != null) profile[k] = val;
  }
  const deGrade = newer.profile.deGrade ?? older.profile.deGrade;
  if (deGrade != null) profile.deGrade = deGrade;
  if (newer.profile.moi || older.profile.moi) profile.moi = true;
  const germanLevel = newer.profile.germanLevel ?? older.profile.germanLevel;
  if (germanLevel) profile.germanLevel = germanLevel;
  const workMonths = newer.profile.workMonths ?? older.profile.workMonths;
  if (workMonths != null) profile.workMonths = workMonths;
  const examDates = { ...(older.profile.examDates ?? {}), ...(newer.profile.examDates ?? {}) };
  if (Object.keys(examDates).length) profile.examDates = examDates;

  const tracker: Record<string, TrackEntry> = {};
  for (const k of uniq([...Object.keys(newer.tracker), ...Object.keys(older.tracker)])) {
    const ea = newer.tracker[k];
    const eb = older.tracker[k];
    if (ea && !eb) tracker[k] = ea;
    else if (eb && !ea) tracker[k] = eb;
    else if (ea && eb) {
      const [win, lose] = (eb.updated ?? "") > (ea.updated ?? "") ? [eb, ea] : [ea, eb];
      tracker[k] = {
        status: win.status,
        docs: { ...lose.docs, ...win.docs },
        notes: win.notes.trim() ? win.notes : lose.notes,
        updated: win.updated || lose.updated,
      };
      const appliedAt = win.appliedAt ?? lose.appliedAt;
      if (appliedAt) tracker[k].appliedAt = appliedAt;
      const paidFee = win.paidFee ?? lose.paidFee;
      if (paidFee) tracker[k].paidFee = paidFee;
      const refLetters = win.refLetters ?? lose.refLetters;
      if (refLetters) tracker[k].refLetters = refLetters;
      const resultAt = win.resultAt ?? lose.resultAt;
      if (resultAt) tracker[k].resultAt = resultAt;
    }
  }

  const hidden = uniq([...(newer.hidden ?? []), ...(older.hidden ?? [])]);
  const updated = newer.updated ?? older.updated;
  const out: UserData = {
    profile,
    shortlist: uniq([...newer.shortlist, ...older.shortlist]),
    compare: uniq([...newer.compare, ...older.compare]).slice(0, MAX_COMPARE),
    tracker,
    checklist: { ...older.checklist, ...newer.checklist },
  };
  if (hidden.length) out.hidden = hidden;
  const qa = mergeQaEdits(older.qa, newer.qa);
  if (Object.keys(qa).length) out.qa = qa;
  if (updated) out.updated = updated;
  return out;
}

/** True when `incoming` has user data that differs from `base` (ignoring `updated` timestamp alone). */
export function userDiffer(base: Partial<UserData> | null | undefined, incoming: Partial<UserData> | null | undefined): boolean {
  const strip = (u: Partial<UserData> | null | undefined) => {
    const n = normalizeUser(u);
    delete n.updated;
    return JSON.stringify(n);
  };
  return strip(base) !== strip(incoming);
}

// ---- Backup validation (Zod) and pre-import diff summary ----

const ProfileSchema = z.object({
  gpa: z.number().min(0).max(100).optional(),
  gpaScale: z.union([z.literal(4), z.literal(100)]).default(4),
  ales: z.number().min(0).max(100).optional(),
  ielts: z.number().min(0).max(9).optional(),
  toefl: z.number().min(0).max(120).optional(),
  yds: z.number().min(0).max(100).optional(),
  yokdil: z.number().min(0).max(100).optional(),
  pte: z.number().min(10).max(90).optional(),
  duolingo: z.number().min(10).max(160).optional(),
  greQ: z.number().min(130).max(170).optional(),
  greV: z.number().min(130).max(170).optional(),
  greAW: z.number().min(0).max(6).optional(),
  deGrade: z.number().min(1).max(4).optional(),
  moi: z.boolean().optional(),
  germanLevel: z.enum(["A1", "A2", "B1", "B2", "C1", "C2"]).optional(),
  workMonths: z.number().min(0).optional(),
  examDates: z.record(z.string()).optional(),
  nonEU: z.boolean().default(true),
  ects: z.record(z.number().min(0)).default({}),
});

const TrackEntrySchema = z.object({
  status: z.enum(TRACK_STATUSES).default("araştırılıyor"),
  docs: z.record(z.boolean()).default({}),
  notes: z.string().default(""),
  updated: z.string().default(""),
  appliedAt: z.string().optional(),
  paidFee: z.string().optional(),
  refLetters: z.string().optional(),
  resultAt: z.string().optional(),
});

const NoteSchema = z.object({
  id: z.string().min(1),
  title: z.string().default(""),
  body: z.string().default(""),
  link: z.string().optional(),
  pinned: z.boolean().optional(),
  created: z.string(),
  updated: z.string(),
  deleted: z.boolean().optional(),
});

const QaEditSchema = z.object({
  updated: z.string().min(1),
  deleted: z.boolean().optional(),
  title: z.string().optional(),
  q: z.string().optional(),
  topic: z.string().optional(),
  short: z.string().optional(),
  body: z.string().optional(),
  unverified: z.array(z.string()).optional(),
  sources: z.array(z.object({ label: z.string(), url: z.string() })).optional(),
  base: z.string().optional(),
});

export const BackupSchema = z.object({
  version: z.union([z.literal(1), z.literal(2)]).optional(),
  profile: ProfileSchema,
  shortlist: z.array(z.string()).default([]),
  compare: z.array(z.string()).default([]),
  hidden: z.array(z.string()).optional(),
  tracker: z.record(TrackEntrySchema).default({}),
  checklist: z.record(z.boolean()).default({}),
  notes: z.array(NoteSchema).default([]),
  qa: z.record(QaEditSchema).optional(),
  updated: z.string().optional(),
});

export type BackupData = z.infer<typeof BackupSchema>;

export interface CountDiff {
  current: number;
  incoming: number;
  after: number;
  added: number;
}

export interface BackupSummary {
  version: 1 | 2;
  shortlist: number;
  tracker: number;
  checklist: number;
  notes: number;
  compare: number;
  profileChanges: string[];
  diff?: {
    shortlist: CountDiff;
    compare: CountDiff;
    tracker: CountDiff;
    checklist: CountDiff;
    notes: CountDiff;
  };
}

/** Validates a backup JSON string with Zod and checks `version`; throws a Turkish message on failure. */
export function parseBackup(text: string): BackupData {
  let raw: unknown;
  try {
    raw = JSON.parse(text);
  } catch {
    throw new Error("Dosya geçerli bir JSON değil.");
  }
  if (!record(raw) || !record(raw.profile)) throw new Error("Bu dosya bir Master Atlası yedeği değil.");
  if ("version" in raw && raw.version !== undefined && raw.version !== 1 && raw.version !== 2) {
    throw new Error(`Desteklenmeyen yedek sürümü: ${String(raw.version)} (yalnızca sürüm 1 ve 2 destekleniyor).`);
  }
  for (const k of ["shortlist", "compare", "hidden"]) if (raw[k] !== undefined && !strings(raw[k])) throw new Error(`Yedekteki "${k}" alanı bozuk.`);
  for (const k of ["tracker", "checklist", "qa"]) if (raw[k] !== undefined && !record(raw[k])) throw new Error(`Yedekteki "${k}" alanı bozuk.`);
  if (raw.notes !== undefined && !Array.isArray(raw.notes)) throw new Error('Yedekteki "notes" alanı bozuk.');
  const r = BackupSchema.safeParse(raw);
  if (!r.success) {
    const first = r.error.issues[0];
    const path = first?.path.join(".") || "kök";
    throw new Error(`Yedekteki "${path}" alanı geçersiz.`);
  }
  return r.data;
}

const PROFILE_LABELS: Record<(typeof SCORE_KEYS)[number], string> = {
  gpa: "GNO",
  ales: "ALES",
  ielts: "IELTS",
  toefl: "TOEFL",
  yds: "YDS",
  yokdil: "YÖKDİL",
  pte: "PTE",
  duolingo: "Duolingo",
  greQ: "GRE Quant",
  greV: "GRE Verbal",
  greAW: "GRE AW",
};

/** Checks that `text` is a Master Atlası backup and counts what it holds (and what will change vs `current`). */
export function summarizeBackup(text: string, current?: Partial<UserData> & { notes?: Note[] }): BackupSummary {
  const b = parseBackup(text);
  const liveNotes = (ns: Note[]) => ns.filter(n => !n.deleted).length;
  const incomingUser = normalizeUser(b);
  const summary: BackupSummary = {
    version: b.version ?? 2,
    shortlist: incomingUser.shortlist.length,
    compare: incomingUser.compare.length,
    tracker: Object.keys(incomingUser.tracker).length,
    checklist: Object.keys(incomingUser.checklist).length,
    notes: liveNotes(b.notes),
    profileChanges: [],
  };

  if (current) {
    const curUser = normalizeUser(current);
    const curNotes = current.notes ?? [];
    const mergedUser = mergeUser(curUser, incomingUser);
    const mergedNotes = mergeNotes(curNotes, b.notes);
    const mk = (c: number, inc: number, aft: number): CountDiff => ({ current: c, incoming: inc, after: aft, added: Math.max(0, aft - c) });
    summary.diff = {
      shortlist: mk(curUser.shortlist.length, summary.shortlist, mergedUser.shortlist.length),
      compare: mk(curUser.compare.length, summary.compare, mergedUser.compare.length),
      tracker: mk(Object.keys(curUser.tracker).length, summary.tracker, Object.keys(mergedUser.tracker).length),
      checklist: mk(Object.keys(curUser.checklist).length, summary.checklist, Object.keys(mergedUser.checklist).length),
      notes: mk(liveNotes(curNotes), summary.notes, liveNotes(mergedNotes)),
    };
    for (const k of SCORE_KEYS) {
      if (mergedUser.profile[k] !== curUser.profile[k]) summary.profileChanges.push(PROFILE_LABELS[k]);
    }
    if (JSON.stringify(mergedUser.profile.ects) !== JSON.stringify(curUser.profile.ects)) summary.profileChanges.push("AKTS");
  } else {
    for (const k of SCORE_KEYS) {
      if (incomingUser.profile[k] != null) summary.profileChanges.push(PROFILE_LABELS[k]);
    }
    if (Object.keys(incomingUser.profile.ects).length) summary.profileChanges.push("AKTS");
  }
  return summary;
}
