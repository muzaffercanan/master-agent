// Pure helpers for the Soru-Cevap page: headline fallback, search and topic grouping.

export interface QaLike {
  id: string;
  q: string;
  title?: string;
  topic: string;
  asked: string;
  short: string;
}

/** The entry's short headline, or the question's first sentence cut to a readable length. */
export function qaTitle(e: Pick<QaLike, "q" | "title">): string {
  if (e.title?.trim()) return e.title.trim();
  const first = e.q.split(/(?<=[?.!])\s/)[0].trim();
  return first.length > 70 ? `${first.slice(0, 67).trimEnd()}…` : first;
}

// norm turns "I" into "ı", so "IELTS" would miss "ielts"; fold dotless i and accents for search
const fold = (norm: (s: string) => string, s: string) => norm(s).replace(/ı/g, "i").normalize("NFD").replace(/[\u0300-\u036f]/g, "");

/** Entries in a topic (empty = all) whose headline, question, short answer or topic contain every word of q. */
export function qaFilter<T extends QaLike>(items: T[], q: string, topic: string, norm: (s: string) => string): T[] {
  const words = fold(norm, q).split(/\s+/).filter(Boolean);
  return items.filter(e => {
    if (topic && e.topic !== topic) return false;
    const hay = fold(norm, `${qaTitle(e)} ${e.q} ${e.short} ${e.topic}`);
    return words.every(w => hay.includes(w));
  });
}

/** Topics with their entries; the topic asked about most recently comes first, entries newest first. */
export function qaGroups<T extends QaLike>(items: T[]): { topic: string; items: T[] }[] {
  const by = new Map<string, T[]>();
  for (const e of [...items].sort((a, b) => b.asked.localeCompare(a.asked))) {
    by.set(e.topic, [...(by.get(e.topic) ?? []), e]);
  }
  return [...by.entries()].map(([topic, items]) => ({ topic, items }));
}

/** Topic → number of entries, in the same order as qaGroups. */
export function qaTopics(items: QaLike[]): [string, number][] {
  return qaGroups(items).map(g => [g.topic, g.items.length]);
}
