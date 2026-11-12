// Reads docs/dogrulanamayanlar/*.md (the running list of claims no official source confirmed) into
// items the app can show. The file stays the place to edit; this only parses its checkbox lines.

export interface UnverifiedItem {
  /** "## …" heading the item sits under, e.g. "10 Kasım 2026: tarihe bağlı veri işleri" */
  section: string;
  /** "### …" heading inside the section, when there is one */
  group?: string;
  title: string;
  done: boolean;
  /** the indented lines under the checkbox (Neden / Şu an / Nereden …), markdown markers stripped */
  lines: string[];
}

const clean = (s: string) => s.replace(/\*\*/g, "").replace(/`/g, "").trim();

export function parseUnverified(md: string): UnverifiedItem[] {
  const out: UnverifiedItem[] = [];
  let section = "", group: string | undefined, cur: UnverifiedItem | null = null;
  for (const raw of md.split(/\r?\n/)) {
    const h2 = raw.match(/^## (.+)/), h3 = raw.match(/^### (.+)/);
    const box = raw.match(/^- \[( |x|X)\] (.+)/);
    if (h2) {
      section = clean(h2[1]);
      group = undefined;
      cur = null;
    } else if (h3) {
      group = clean(h3[1]);
      cur = null;
    } else if (box) {
      cur = { section, group, title: clean(box[2]), done: box[1] !== " ", lines: [] };
      out.push(cur);
    } else if (cur && /^\s+- /.test(raw)) cur.lines.push(clean(raw.replace(/^\s+- /, "")));
    else if (raw.trim() && !/^\s/.test(raw)) cur = null;
  }
  return out;
}

/** Items matching every word of q; open ones only unless `withDone`. */
export function filterUnverified(items: UnverifiedItem[], q: string, withDone: boolean, fold: (s: string) => string): UnverifiedItem[] {
  const words = fold(q).split(/\s+/).filter(Boolean);
  return items.filter(i => (withDone || !i.done) && words.every(w => fold(`${i.title} ${i.section} ${i.group ?? ""} ${i.lines.join(" ")}`).includes(w)));
}
