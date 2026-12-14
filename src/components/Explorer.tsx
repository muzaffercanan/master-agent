import { useId, useState, useSyncExternalStore, type ReactNode } from "react";

export interface FilterPreset {
  id: string;
  name: string;
  query: string;
  builtin?: boolean;
}

export function loadPresets(key: string): FilterPreset[] {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    return Array.isArray(parsed) ? parsed.filter((x): x is FilterPreset => !!x && typeof x.id === "string" && typeof x.name === "string" && typeof x.query === "string") : [];
  } catch {
    return [];
  }
}

export function savePresetsToStorage(key: string, next: FilterPreset[]): void {
  try {
    localStorage.setItem(key, JSON.stringify(next));
  } catch {
    /* ignore */
  }
}

const NARROW = window.matchMedia("(max-width:760px)");
const onNarrowChange = (cb: () => void) => {
  NARROW.addEventListener("change", cb);
  return () => NARROW.removeEventListener("change", cb);
};

/** Phone width: the list pages always show cards there. Pick the view with this, don't render both and hide one in CSS. */
export function useNarrow(): boolean {
  return useSyncExternalStore(onNarrowChange, () => NARROW.matches);
}

export function countBy<T>(list: T[], pick: (item: T) => string[]): Map<string, number> {
  const m = new Map<string, number>();
  for (const item of list) for (const k of new Set(pick(item))) m.set(k, (m.get(k) ?? 0) + 1);
  return m;
}

/** Collapsible filter section. Starts open when asked to, or when it holds an active filter. */
export function FilterGroup({ title, count = 0, clear, defaultOpen = true, children }: { title: string; count?: number; clear?: () => void; defaultOpen?: boolean; children: ReactNode }) {
  const [open, setOpen] = useState(defaultOpen || count > 0);
  const id = useId();
  return (
    <div className="fgroup">
      <div className="fgroup-head">
        <button type="button" className="fgroup-toggle" aria-expanded={open} aria-controls={id} onClick={() => setOpen(o => !o)}>
          <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 4.5l3 3 3-3" /></svg>
          {title}
          {count > 0 && <span className="fcount" aria-label={`${count} seçili`}>{count}</span>}
        </button>
        {clear && <button type="button" className="fclear" onClick={clear}>temizle</button>}
      </div>
      <div className="fgroup-body" id={id} hidden={!open}>{children}</div>
    </div>
  );
}
