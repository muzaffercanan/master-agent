// Full-text search over everything the atlas holds: each record becomes a document with a title,
// a short line under it and a body of all its text. Matching is accent-insensitive (fold), every
// word of the query must appear somewhere in the document, and title hits rank above body hits.
import { fold } from "./text";

export type SearchKind = "program" | "prof" | "uni" | "country" | "funding" | "qa" | "note" | "todo" | "ranking" | "field" | "unverified";

export interface SearchDoc {
  /** unique across all documents */
  id: string;
  kind: SearchKind;
  title: string;
  /** one line under the title: school, provider, section… */
  sub?: string;
  /** short label in the left column (school, topic, phase…) */
  tag?: string;
  /** country code for the flag in the left column */
  country?: string;
  /** app route the result opens */
  to: string;
  /** every other piece of text on the record */
  body: string;
}

export interface Indexed extends SearchDoc {
  /** folded title + sub + tag */
  head: string;
  ftitle: string;
  /** folded body */
  fbody: string;
  /** fbody index → body index, when folding changed the length */
  map?: number[];
}

export interface Segment {
  t: string;
  hit?: boolean;
}

export interface Hit {
  doc: Indexed;
  score: number;
  /** words found in the title or the line under it */
  inHead: boolean;
  /** excerpt of the body around the matched words; empty when only the title matched */
  snippet: Segment[];
}

// enum values, ids and codes ("kesin", "fall", "non-eu", "de") say nothing a reader would search for
const CODE = /^[a-z0-9-]{1,12}$/;
const URL = /^(https?:|mailto:|www\.)/i;

/**
 * Every human-written string inside a record, joined by " · ". Keys in `skip` are left out, as are
 * links, ids and enum codes. Numbers are kept (ECTS, IELTS scores, fees).
 */
export function textOf(x: unknown, skip: ReadonlySet<string> = new Set()): string {
  const out: string[] = [];
  const walk = (v: unknown) => {
    if (v == null || typeof v === "boolean") return;
    if (typeof v === "number") out.push(String(v));
    else if (typeof v === "string") {
      const s = v.trim();
      if (s && !URL.test(s) && !CODE.test(s)) out.push(s);
    } else if (Array.isArray(v)) v.forEach(walk);
    else if (typeof v === "object") {
      for (const [k, val] of Object.entries(v)) if (!skip.has(k) && k !== "url" && k !== "id") walk(val);
    }
  };
  walk(x);
  return out.join(" · ");
}

const ENTITIES: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", ndash: "–", mdash: "—", hellip: "…", rarr: "→", larr: "←" };

/** Readable text of an HTML fragment: tags dropped, block ends turned into spaces, entities decoded. */
export function htmlText(html: string): string {
  return html
    .replace(/<(script|style)[\s\S]*?<\/\1>/gi, " ")
    .replace(/<\/?(p|div|li|ul|ol|h[1-6]|tr|td|th|table|br|section|blockquote)\b[^>]*>/gi, " ")
    .replace(/<[^>]+>/g, "")
    .replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e: string) => {
      if (e[0] === "#") {
        const n = e[1] === "x" || e[1] === "X" ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10);
        return Number.isFinite(n) ? String.fromCodePoint(n) : m;
      }
      return ENTITIES[e.toLowerCase()] ?? m;
    })
    .replace(/\s+/g, " ")
    .trim();
}

/** Folded text plus, when folding changed the length, where each folded character came from. */
function foldMapped(s: string): { f: string; map?: number[] } {
  const f = fold(s);
  if (f.length === s.length) return { f };
  let out = "";
  const map: number[] = [];
  for (let i = 0; i < s.length; ) {
    const cp = s.codePointAt(i)!;
    const ch = String.fromCodePoint(cp);
    const fc = fold(ch);
    for (let k = 0; k < fc.length; k++) map.push(i);
    out += fc;
    i += ch.length;
  }
  map.push(s.length);
  return { f: out, map };
}

export function buildIndex(docs: SearchDoc[]): Indexed[] {
  return docs.map(d => {
    const { f, map } = foldMapped(d.body);
    return { ...d, head: fold(`${d.title} ${d.sub ?? ""} ${d.tag ?? ""}`), ftitle: fold(d.title), fbody: f, map };
  });
}

/** Query words, folded; a quoted phrase stays one word. */
export function queryWords(q: string): string[] {
  const out: string[] = [];
  for (const m of fold(q).matchAll(/"([^"]+)"|(\S+)/g)) {
    const w = (m[1] ?? m[2]).trim();
    if (w) out.push(w);
  }
  return [...new Set(out)];
}

// Turkish, local and English names of the same place: the data mostly uses the local or English name,
// the user types the Turkish one. Folded forms; a query word equal to one member also matches the others.
const ALIASES = [
  ["munih", "munchen", "munich"],
  ["viyana", "wien", "vienna"],
  ["koln", "cologne"],
  ["nurnberg", "nuremberg"],
  ["milano", "milan"],
  ["roma", "rome"],
  ["torino", "turin"],
  ["napoli", "naples"],
  ["padova", "padua"],
  ["floransa", "firenze", "florence"],
  ["venedik", "venezia", "venice"],
  ["cenevre", "geneve", "geneva"],
  ["almanya", "germany", "deutschland"],
  ["italya", "italy", "italia"],
  ["avusturya", "austria", "osterreich"],
  ["turkiye", "turkey"],
  ["katar", "qatar"],
  ["suudi", "saudi"],
  ["arabistan", "arabia"],
  ["emirlikleri", "emirates"],
  ["bae", "uae"],
  ["dabi", "dhabi"],
  ["zahran", "dhahran"],
];
const ALIAS = new Map(ALIASES.flatMap(g => g.map(w => [w, g] as const)));
/** The word and its other names. */
export const alts = (w: string): readonly string[] => ALIAS.get(w) ?? [w];
const has = (s: string, w: string) => alts(w).some(a => s.includes(a));

const LETTER = /[\p{L}\p{N}]/u;
/** w (or another name of it) occurs in s where a word starts */
function atWordStart(s: string, w: string): boolean {
  for (const a of alts(w)) for (let i = s.indexOf(a); i >= 0; i = s.indexOf(a, i + 1)) if (i === 0 || !LETTER.test(s[i - 1])) return true;
  return false;
}

function count(s: string, w: string, cap: number): number {
  let n = 0;
  for (const a of alts(w)) for (let i = s.indexOf(a); i >= 0 && n < cap; i = s.indexOf(a, i + a.length)) n++;
  return n;
}

const RADIUS = 90;

/** Excerpt of the body around the place where the most query words sit close together. */
export function snippet(d: Indexed, words: string[], radius = RADIUS): Segment[] {
  const { body, fbody, map } = d;
  const hits: [number, number][] = [];
  // a short word like "de" can occur thousands of times in a long answer; the first few hundred are enough
  for (const w of words.flatMap(alts)) for (let i = fbody.indexOf(w), n = 0; i >= 0 && n < 300; i = fbody.indexOf(w, i + w.length), n++) hits.push([i, i + w.length]);
  if (!hits.length) return [];
  hits.sort((a, b) => a[0] - b[0]);
  // the window that covers the most distinct words; the earliest one on a tie
  let best = hits[0][0], bestN = 0;
  for (const [s] of hits) {
    const n = words.filter(w =>
      alts(w).some(a => {
        const i = fbody.indexOf(a, Math.max(0, s - radius));
        return i >= 0 && i < s + radius;
      }),
    ).length;
    if (n > bestN) [best, bestN] = [s, n];
    if (bestN === words.length) break;
  }
  const at = (i: number) => (map ? map[Math.min(i, map.length - 1)] : i);
  let from = Math.max(0, best - Math.round(radius * 0.6));
  let to = Math.min(fbody.length, best + radius * 1.4);
  // snap to word boundaries
  if (from > 0) {
    const sp = fbody.indexOf(" ", from);
    if (sp >= 0 && sp < best) from = sp + 1;
  }
  if (to < fbody.length) {
    const sp = fbody.lastIndexOf(" ", to);
    if (sp > best) to = sp;
  }
  const marks = hits.filter(([s, e]) => s >= from && e <= to);
  // merge overlapping marks ("bilgisayar" and "bilgi")
  const merged: [number, number][] = [];
  for (const m of marks) {
    const last = merged[merged.length - 1];
    if (last && m[0] <= last[1]) last[1] = Math.max(last[1], m[1]);
    else merged.push([...m]);
  }
  const out: Segment[] = [];
  let cur = from;
  for (const [s, e] of merged) {
    if (s > cur) out.push({ t: body.slice(at(cur), at(s)) });
    out.push({ t: body.slice(at(s), at(e)), hit: true });
    cur = e;
  }
  if (to > cur) out.push({ t: body.slice(at(cur), at(to)) });
  if (from > 0) out.unshift({ t: "…" });
  if (to < fbody.length) out.push({ t: "…" });
  return out;
}

// records about other records (open questions, ranking rows, field names) rank a little below the records themselves
const KIND_WEIGHT: Partial<Record<SearchKind, number>> = { unverified: 0.7, ranking: 0.8, field: 0.85 };

/** The whole text with the query words marked (for titles). */
export function highlight(text: string, words: string[]): Segment[] {
  const [d] = buildIndex([{ id: "", kind: "note", title: "", to: "", body: text }]);
  const s = snippet(d, words, text.length + 1);
  return s.length ? s : [{ t: text }];
}

/** Documents holding every word of q, best first. */
export function search(index: Indexed[], q: string): Hit[] {
  const words = queryWords(q);
  if (!words.length) return [];
  const phrase = fold(q.replace(/"/g, "").trim());
  const out: Hit[] = [];
  for (const d of index) {
    let score = 0, inHead = false, ok = true;
    for (const w of words) {
      const t = has(d.ftitle, w), h = has(d.head, w), b = has(d.fbody, w);
      if (!h && !b) {
        ok = false;
        break;
      }
      if (t) score += atWordStart(d.ftitle, w) ? 12 : 7;
      else if (h) score += atWordStart(d.head, w) ? 5 : 3;
      if (h) inHead = true;
      if (b) score += (atWordStart(d.fbody, w) ? 1 : 0.5) + 0.25 * count(d.fbody, w, 8);
    }
    if (!ok) continue;
    if (words.length > 1 && d.ftitle.includes(phrase)) score += 10;
    else if (words.length > 1 && d.fbody.includes(phrase)) score += 3;
    if (d.ftitle === phrase) score += 15;
    score *= KIND_WEIGHT[d.kind] ?? 1;
    out.push({ doc: d, score, inHead, snippet: [] });
  }
  out.sort((a, b) => b.score - a.score || a.doc.title.localeCompare(b.doc.title, "tr"));
  return out;
}

/** Fills in the body excerpt for the hits that will be shown (cheaper than for every match). */
export function withSnippets(hits: Hit[], q: string): Hit[] {
  const words = queryWords(q);
  return hits.map(h => ({ ...h, snippet: snippet(h.doc, words) }));
}

export const KIND_LABEL: Record<SearchKind, string> = {
  program: "Programlar",
  prof: "Hocalar",
  uni: "Okullar",
  country: "Ülkeler ve rehberler",
  funding: "Burslar",
  qa: "Soru-Cevap",
  note: "Notlarım",
  todo: "Yapılacaklar",
  ranking: "Rankingler",
  field: "Alanlar",
  unverified: "Doğrulanacaklar",
};

/** Hits grouped by kind; the group with the best hit comes first. */
export function groupHits(hits: Hit[]): { kind: SearchKind; hits: Hit[] }[] {
  const by = new Map<SearchKind, Hit[]>();
  for (const h of hits) by.set(h.doc.kind, [...(by.get(h.doc.kind) ?? []), h]);
  return [...by.entries()].map(([kind, hits]) => ({ kind, hits })).sort((a, b) => b.hits[0].score - a.hits[0].score);
}
