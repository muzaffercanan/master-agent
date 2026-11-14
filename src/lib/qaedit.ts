// The user's own changes to Soru-Cevap answers. The answers themselves are TSX files in
// src/content/qa/ and are never rewritten; an edit or a deletion is a layer kept in the user's state
// (mla_v2_user.qa, mirrored to notes/kullanici.json) and laid over the entry when it is shown.
import { qaTitle, type QaLike } from "./qa";

export interface QaSourceLink {
  label: string;
  url: string;
}

export interface QaEdit {
  /** ISO time of the change; between two copies the later one wins */
  updated: string;
  /** hidden from the list; kept so the deletion survives merging with an older copy */
  deleted?: boolean;
  title?: string;
  q?: string;
  topic?: string;
  short?: string;
  /** answer body as sanitised HTML, replacing the original */
  body?: string;
  unverified?: string[];
  sources?: QaSourceLink[];
  /** the original's `checked` date when the edit was made; a later date means the answer was revised since */
  base?: string;
}

export type QaEdits = Record<string, QaEdit>;

/** What an entry needs for editing: the list fields plus the lists under the answer. */
export interface QaEditable extends QaLike {
  checked: string;
  unverified: string[];
  sources: QaSourceLink[];
}

/** An entry with the user's edit laid over it. */
export type QaShown<T> = T & {
  /** replaces the original body when set */
  bodyHtml?: string;
  /** ISO time of the user's edit, when there is one */
  editedAt?: string;
  /** the original was revised after the user edited it */
  revised?: boolean;
};

const TEXT = ["title", "q", "topic", "short", "body"] as const;
const record = (x: unknown): x is Record<string, unknown> => !!x && typeof x === "object" && !Array.isArray(x);

function cleanSources(raw: unknown): QaSourceLink[] | undefined {
  if (!Array.isArray(raw)) return undefined;
  return raw.filter((s): s is QaSourceLink => record(s) && typeof s.label === "string" && typeof s.url === "string").map(s => ({ label: s.label, url: s.url }));
}

export function cleanQaEdit(raw: unknown): QaEdit | null {
  if (!record(raw) || typeof raw.updated !== "string" || !raw.updated) return null;
  const e: QaEdit = { updated: raw.updated };
  if (raw.deleted === true) e.deleted = true;
  for (const k of TEXT) if (typeof raw[k] === "string") e[k] = raw[k];
  if (Array.isArray(raw.unverified)) e.unverified = raw.unverified.filter((u): u is string => typeof u === "string");
  const sources = cleanSources(raw.sources);
  if (sources) e.sources = sources;
  if (typeof raw.base === "string") e.base = raw.base;
  return e;
}

export function cleanQaEdits(raw: unknown): QaEdits {
  if (!record(raw)) return {};
  const out: QaEdits = {};
  for (const [id, v] of Object.entries(raw)) {
    const e = cleanQaEdit(v);
    if (e) out[id] = e;
  }
  return out;
}

/** Union by answer id; the later change wins, and on a tie a deletion wins. */
export function mergeQaEdits(a: QaEdits | undefined, b: QaEdits | undefined): QaEdits {
  const out: QaEdits = { ...(a ?? {}) };
  for (const [id, e] of Object.entries(b ?? {})) {
    const cur = out[id];
    if (!cur || e.updated > cur.updated || (e.updated === cur.updated && e.deleted && !cur.deleted)) out[id] = e;
  }
  return out;
}

/** True when the edit changes any field (a reset leaves an empty edit behind). */
export function isQaEdited(e: QaEdit | undefined): boolean {
  if (!e) return false;
  return TEXT.some(k => e[k] !== undefined) || e.unverified !== undefined || e.sources !== undefined;
}

/** One entry with its edit applied (deletion is not looked at here). */
export function applyQaEdit<T extends QaEditable>(item: T, e: QaEdit | undefined): QaShown<T> {
  if (!isQaEdited(e)) return item;
  const x = e as QaEdit;
  const out: QaShown<T> = { ...item, editedAt: x.updated };
  if (x.title !== undefined) out.title = x.title;
  if (x.q !== undefined) out.q = x.q;
  if (x.topic !== undefined) out.topic = x.topic;
  if (x.short !== undefined) out.short = x.short;
  if (x.body !== undefined) out.bodyHtml = x.body;
  if (x.unverified !== undefined) out.unverified = x.unverified;
  if (x.sources !== undefined) out.sources = x.sources;
  if (x.base && item.checked > x.base) out.revised = true;
  return out;
}

/** The entries still shown, each with the user's edit applied; deleted ones are left out. */
export function applyQaEdits<T extends QaEditable>(items: T[], edits: QaEdits | undefined): QaShown<T>[] {
  return items.filter(e => !edits?.[e.id]?.deleted).map(e => applyQaEdit(e, edits?.[e.id]));
}

/** Entries the user deleted, most recently deleted first. */
export function deletedQa<T extends QaLike>(items: T[], edits: QaEdits | undefined): T[] {
  const at = (id: string) => edits?.[id]?.updated ?? "";
  return items.filter(e => edits?.[e.id]?.deleted).sort((a, b) => at(b.id).localeCompare(at(a.id)));
}

export interface QaDraft {
  title: string;
  q: string;
  topic: string;
  short: string;
  /** new body HTML; undefined keeps whatever body is shown now */
  body?: string;
  unverified: string[];
  sources: QaSourceLink[];
}

/**
 * The edit to store for a draft: only the fields that differ from the original survive, so putting a
 * field back the way it was drops its override. `prevBody` is the body the user saved earlier.
 */
export function qaEditFromDraft(original: QaEditable, draft: QaDraft, prevBody: string | undefined, now: string): QaEdit {
  const e: QaEdit = { updated: now, base: original.checked };
  const title = draft.title.trim();
  if (title && title !== qaTitle(original)) e.title = title;
  for (const k of ["q", "topic", "short"] as const) {
    const v = draft[k].trim();
    if (v && v !== original[k].trim()) e[k] = v;
  }
  const body = draft.body ?? prevBody;
  if (body !== undefined) e.body = body;
  if (JSON.stringify(draft.unverified) !== JSON.stringify(original.unverified)) e.unverified = draft.unverified;
  if (JSON.stringify(draft.sources) !== JSON.stringify(original.sources)) e.sources = draft.sources;
  return e;
}

/** Non-empty trimmed lines. */
export function parseLines(text: string): string[] {
  return text.split(/\r?\n/).map(s => s.trim()).filter(Boolean);
}

/** Sources as "label | url" lines, one per line. */
export function sourceLines(sources: QaSourceLink[]): string {
  return sources.map(s => `${s.label} | ${s.url}`).join("\n");
}

/** Reads "label | url" lines back; a line with only a URL uses the URL as its label. */
export function parseSourceLines(text: string): QaSourceLink[] {
  return parseLines(text).map(line => {
    const i = line.lastIndexOf("|");
    const label = i >= 0 ? line.slice(0, i).trim() : "";
    const url = (i >= 0 ? line.slice(i + 1) : line).trim();
    return { label: label || url, url };
  });
}
