// Personal notes. Kept in localStorage and mirrored to notes/notlar.json by the dev server;
// both copies are merged note by note so neither side can wipe the other.

export interface Note {
  id: string;
  title: string;
  body: string;
  /** program key "uni/prog", "okul:<uniId>", "hoca:<uni/id>", "ulke:<code>", or "burs:<id>" */
  link?: string;
  pinned?: boolean;
  /** manual drag-and-drop sort position (smaller comes first) */
  order?: number;
  /** ISO timestamp of the last manual reorder (merged independently from content `updated`) */
  orderUpdated?: string;
  /** ISO timestamps */
  created: string;
  updated: string;
  /** tombstone: kept so a deleted note does not come back from the other copy */
  deleted?: boolean;
}

export type NoteFilter = "all" | "pinned" | "linked" | "unlinked";
export type NoteSort = "updated" | "created" | "title" | "manual";

export interface LinkOption {
  value: string;
  label: string;
  tag?: string;
  keywords?: string;
}

export interface LinkGroup {
  id: string;
  label: string;
  items: LinkOption[];
}

/** Accent-insensitive multi-word search over grouped note link targets (matches topic name, item label, tag, and keywords). */
export function filterLinkGroups(groups: LinkGroup[], q: string, norm: (s: string) => string): LinkGroup[] {
  const words = fold(norm, q).split(/\s+/).filter(Boolean);
  if (!words.length) return groups;
  const out: LinkGroup[] = [];
  for (const g of groups) {
    const gFold = fold(norm, g.label);
    const items = g.items.filter(it => {
      const hay = `${gFold} ${fold(norm, `${it.label} ${it.tag ?? ""} ${it.keywords ?? ""}`)}`;
      return words.every(w => hay.includes(w));
    });
    if (items.length) out.push({ ...g, items });
  }
  return out;
}

export function newNote(id: string, now: string, link?: string): Note {
  return { id, title: "", body: "", link, created: now, updated: now };
}

/** Returns an ISO timestamp strictly after `prev` (adds 1 ms when `now` falls in the same millisecond). */
export function nextIsoAfter(prev: string, now: string): string {
  if (now > prev) return now;
  const ms = Date.parse(prev);
  if (Number.isNaN(ms)) return now;
  const bumped = new Date(ms + 1).toISOString();
  return bumped > prev ? bumped : now;
}

/** Non-destructive soft delete: keeps title, body, link, pinned, and created for Trash restore. */
export function softDeleteNote(n: Note, now: string): Note {
  return { ...n, deleted: true, updated: nextIsoAfter(n.updated, now) };
}

/** Restores a soft-deleted note, stamping a strictly newer updated time so mergeNotes keeps it live. */
export function restoreDeletedNote(n: Note, now: string): Note {
  const next: Note = { ...n, updated: nextIsoAfter(n.updated, now) };
  delete next.deleted;
  return next;
}

/** Soft-deleted notes that hold actual content (ignores legacy empty tombstones), newest deleted first. */
export function deletedNotes(notes: Note[]): Note[] {
  return notes
    .filter(n => n.deleted && ((n.title ?? "").trim() !== "" || (n.body ?? "").trim() !== ""))
    .sort((a, b) => (b.updated ?? "").localeCompare(a.updated ?? ""));
}

function mergeTwoNotes(cur: Note, n: Note): Note {
  const nWinsContent = n.updated > cur.updated || (n.updated === cur.updated && !!n.deleted && !cur.deleted);
  const base = nWinsContent ? n : cur;
  const other = nWinsContent ? cur : n;
  const baseOrd = base.orderUpdated ?? "";
  const otherOrd = other.orderUpdated ?? "";
  const otherWinsOrder =
    other.order !== undefined && (otherOrd > baseOrd || (otherOrd === baseOrd && base.order === undefined));
  if (!otherWinsOrder) return base;
  return { ...base, order: other.order, ...(other.orderUpdated ? { orderUpdated: other.orderUpdated } : {}) };
}

/** Union by id; the later edit wins (deletion wins on a tie), and manual order merges independently by `orderUpdated`. */
export function mergeNotes(a: Note[], b: Note[]): Note[] {
  const by = new Map<string, Note>();
  for (const n of [...a, ...b]) {
    const cur = by.get(n.id);
    by.set(n.id, cur ? mergeTwoNotes(cur, n) : n);
  }
  return [...by.values()];
}

/** True when merging `incoming` into `base` would change anything. */
export function notesDiffer(base: Note[], incoming: Note[]): boolean {
  const m = new Map(base.map(n => [n.id, n]));
  return incoming.some(n => {
    const cur = m.get(n.id);
    if (cur == null) return true;
    if (n.updated > cur.updated || (n.updated === cur.updated && !!n.deleted && !cur.deleted)) return true;
    if (n.order !== undefined) {
      const curOrd = cur.orderUpdated ?? "";
      const nOrd = n.orderUpdated ?? "";
      if (nOrd > curOrd || (nOrd === curOrd && cur.order === undefined)) return true;
    }
    return false;
  });
}

export function noteTitle(n: Note): string {
  return (n.title ?? "").trim() || (n.body ?? "").trim().split("\n")[0].slice(0, 60) || "Başlıksız not";
}

/** Single-line snippet for list previews, stripping leading list/heading markers cleanly. */
export function noteSnippet(body: string, maxLen = 90): string {
  const cleaned = (body ?? "")
    .split(/\r?\n/)
    .map(l => l.trim().replace(/^#{1,6}\s+/, "").replace(/^[-•]+\s+/, "").replace(/^\*(?!\*)\s*/, ""))
    .filter(Boolean)
    .join(" ")
    .replace(/\s+/g, " ")
    .trim();
  if (!cleaned) return "";
  return cleaned.length > maxLen ? `${cleaned.slice(0, maxLen).trimEnd()}…` : cleaned;
}

export function noteStats(n: Pick<Note, "body">): { words: number; chars: number } {
  const body = n.body ?? "";
  const trimmed = body.trim();
  return {
    words: trimmed ? trimmed.split(/\s+/).length : 0,
    chars: body.length,
  };
}

/** Lowercase without accents, so "munih" finds "Münih" and "ogrenci" finds "öğrenci". */
const fold = (norm: (s: string) => string, s: string) => norm(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ı/g, "i");

export interface VisibleNotesOpts {
  filter?: NoteFilter;
  sort?: NoteSort;
  linkLabel?: (link: string) => string;
}

function compareNotes(x: Note, y: Note, sort: NoteSort): number {
  const pinDiff = Number(!!y.pinned) - Number(!!x.pinned);
  if (pinDiff) return pinDiff;
  if (sort === "manual") {
    const ax = x.order;
    const ay = y.order;
    if (ax !== undefined && ay !== undefined && ax !== ay) return ax - ay;
    if (ax === undefined && ay !== undefined) return -1;
    if (ax !== undefined && ay === undefined) return 1;
    return (y.updated ?? "").localeCompare(x.updated ?? "");
  }
  if (sort === "created") return (y.created ?? "").localeCompare(x.created ?? "");
  if (sort === "title") return noteTitle(x).localeCompare(noteTitle(y), "tr");
  return (y.updated ?? "").localeCompare(x.updated ?? "");
}

/** Reorders `draggedId` before or after `targetId` within its pin group without altering content `updated` timestamps. */
export function reorderNotesList(
  notes: Note[],
  draggedId: string,
  targetId: string,
  pos: "before" | "after",
  currentSort: NoteSort,
  now: string,
): Note[] {
  if (draggedId === targetId) return notes;
  const dragged = notes.find(n => n.id === draggedId && !n.deleted);
  const target = notes.find(n => n.id === targetId && !n.deleted);
  if (!dragged || !target || !!dragged.pinned !== !!target.pinned) return notes;

  const group = notes
    .filter(n => !n.deleted && !!n.pinned === !!dragged.pinned)
    .sort((x, y) => compareNotes(x, y, currentSort));
  const oldIds = group.map(n => n.id);
  const without = oldIds.filter(id => id !== draggedId);
  const targetIdx = without.indexOf(targetId);
  if (targetIdx < 0) return notes;
  const insertAt = pos === "before" ? targetIdx : targetIdx + 1;
  const nextIds = [...without.slice(0, insertAt), draggedId, ...without.slice(insertAt)];
  if (nextIds.every((id, i) => id === oldIds[i])) return notes;

  const rankById = new Map<string, number>();
  nextIds.forEach((id, i) => rankById.set(id, i * 1000));
  return notes.map(n => {
    const nextOrder = rankById.get(n.id);
    if (nextOrder === undefined || n.order === nextOrder) return n;
    return { ...n, order: nextOrder, orderUpdated: nextIsoAfter(n.orderUpdated ?? "", now) };
  });
}

/** Live notes matching filter & search words (accent-insensitive), pinned first, sorted by `opts.sort` (default: newest edit). */
export function visibleNotes(notes: Note[], q: string, norm: (s: string) => string, opts: VisibleNotesOpts = {}): Note[] {
  const words = fold(norm, q).split(/\s+/).filter(Boolean);
  const filter = opts.filter ?? "all";
  const sort = opts.sort ?? "updated";
  return notes
    .filter(n => !n.deleted)
    .filter(n => {
      if (filter === "pinned") return !!n.pinned;
      if (filter === "linked") return !!n.link;
      if (filter === "unlinked") return !n.link;
      return true;
    })
    .filter(n => {
      if (!words.length) return true;
      const linkText = n.link && opts.linkLabel ? opts.linkLabel(n.link) : "";
      const hay = fold(norm, `${n.title ?? ""} ${n.body ?? ""} ${linkText}`);
      return words.every(w => hay.includes(w));
    })
    .sort((x, y) => compareNotes(x, y, sort));
}

/** "2026-10-28 03:57" in the machine's local time. */
export function localStamp(iso: string): string {
  const d = new Date(iso);
  const p = (x: number) => String(x).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`;
}

/** Plain-text copy for notes/notlar.md, readable without the app. */
export function notesMarkdown(notes: Note[], linkLabel: (link: string) => string = l => l): string {
  const live = notes.filter(n => !n.deleted).sort((a, b) => (b.updated ?? "").localeCompare(a.updated ?? ""));
  const parts = live.map(n => {
    const meta = [`son düzenleme ${localStamp(n.updated)}`, n.link ? `bağlantı: ${linkLabel(n.link)}` : null, n.pinned ? "sabit" : null].filter(Boolean).join(" · ");
    return `## ${noteTitle(n)}\n\n_${meta}_\n\n${(n.body ?? "").trim()}\n`;
  });
  return `# Notlarım\n\nBu dosya uygulama tarafından otomatik yazılır; asıl kayıt notlar.json'dadır.\n\n${parts.join("\n")}`;
}

export type NoteBlock =
  | { kind: "heading"; level: 1 | 2 | 3; text: string }
  | { kind: "ul"; items: string[] }
  | { kind: "ol"; items: string[] }
  | { kind: "p"; text: string };

export type NoteInline =
  | { kind: "text"; text: string }
  | { kind: "url"; url: string; label: string }
  | { kind: "bold"; text: string }
  | { kind: "code"; text: string };

const HEADING_RE = /^(#{1,3})\s+(.+)$/;
const UL_RE = /^\s*(?:[-•]|\*(?!\*))\s+(.+)$/;
const OL_RE = /^\s*\d+\.(?:\s+|(?=[A-Za-zÇĞİÖŞÜçğıöşü]))(.+)$/;

/** Parses plain-text note body into blocks for Preview mode without mutating stored text. */
export function parseNoteBlocks(body: string): NoteBlock[] {
  const lines = body.split(/\r?\n/);
  const blocks: NoteBlock[] = [];
  let para: string[] = [];
  const flushPara = () => {
    if (para.length) {
      blocks.push({ kind: "p", text: para.join("\n") });
      para = [];
    }
  };

  for (const raw of lines) {
    const trimmed = raw.trim();
    if (!trimmed) {
      flushPara();
      continue;
    }
    const hm = trimmed.match(HEADING_RE);
    if (hm) {
      flushPara();
      blocks.push({ kind: "heading", level: hm[1].length as 1 | 2 | 3, text: hm[2].trim() });
      continue;
    }
    const um = raw.match(UL_RE);
    if (um) {
      flushPara();
      const prev = blocks[blocks.length - 1];
      if (prev?.kind === "ul") prev.items.push(um[1].trim());
      else blocks.push({ kind: "ul", items: [um[1].trim()] });
      continue;
    }
    const om = raw.match(OL_RE);
    if (om) {
      flushPara();
      const prev = blocks[blocks.length - 1];
      if (prev?.kind === "ol") prev.items.push(om[1].trim());
      else blocks.push({ kind: "ol", items: [om[1].trim()] });
      continue;
    }
    para.push(raw.trimEnd());
  }
  flushPara();
  return blocks;
}

const INLINE_RE = /(https?:\/\/[^\s<>]+|\*\*[^*\n]+\*\*|`[^`\n]+`)/g;
const NUM_ITEM_RE = /^([ \t]*)(\d+)([.)])(?:([ \t]+)|(?=$|[^\d]))/;
const LIST_BREAK_RE = /^(?:#{1,6}\s|\s*(?:[-•]|\*(?!\*))\s)/;

/**
 * Computes the next body and cursor position when pressing Shift+Enter inside a numbered note list.
 * Supports "1. ", "1.", "1) ", indented items, multi-line items, and one blank line between items.
 * Returns null if the cursor is not within a numbered list context (e.g. plain prose or decimals like "2.0").
 */
export function continueNumberedList(
  body: string,
  selectionStart: number,
  selectionEnd: number,
): { body: string; cursor: number } | null {
  const before = body.slice(0, selectionStart);
  const after = body.slice(selectionEnd);
  const lines = before.split("\n");

  let match: RegExpMatchArray | null = null;
  let consecutiveBlanks = 0;
  for (let i = lines.length - 1; i >= 0; i--) {
    const line = lines[i];
    if (line.trim() === "") {
      consecutiveBlanks++;
      if (consecutiveBlanks > 1) break;
      continue;
    }
    consecutiveBlanks = 0;
    const m = line.match(NUM_ITEM_RE);
    if (m) {
      match = m;
      break;
    }
    if (LIST_BREAK_RE.test(line)) break;
  }

  if (!match) return null;

  const [, indent, numStr, punct, rawSep] = match;
  const nextNum = Number(numStr) + 1;
  if (!Number.isSafeInteger(nextNum)) return null;
  const sep = rawSep && rawSep.length > 0 ? rawSep : " ";
  const insert = `\n${indent}${nextNum}${punct}${sep}`;
  return { body: `${before}${insert}${after}`, cursor: selectionStart + insert.length };
}

/** Splits a single line/paragraph into text, clickable URLs, bold, and inline code tokens. */
export function parseNoteInline(text: string): NoteInline[] {
  const out: NoteInline[] = [];
  const pushText = (s: string) => {
    if (!s) return;
    const prev = out[out.length - 1];
    if (prev?.kind === "text") prev.text += s;
    else out.push({ kind: "text", text: s });
  };
  let last = 0;
  for (const m of text.matchAll(INLINE_RE)) {
    const idx = m.index ?? 0;
    if (idx > last) pushText(text.slice(last, idx));
    const tok = m[0];
    if (tok.startsWith("http://") || tok.startsWith("https://")) {
      const clean = tok.replace(/[.,;:!?)\]]+$/, "");
      const trail = tok.slice(clean.length);
      out.push({ kind: "url", url: clean, label: clean });
      pushText(trail);
    } else if (tok.startsWith("**") && tok.endsWith("**")) {
      out.push({ kind: "bold", text: tok.slice(2, -2) });
    } else if (tok.startsWith("`") && tok.endsWith("`")) {
      out.push({ kind: "code", text: tok.slice(1, -1) });
    } else {
      pushText(tok);
    }
    last = idx + tok.length;
  }
  if (last < text.length) pushText(text.slice(last));
  return out;
}
