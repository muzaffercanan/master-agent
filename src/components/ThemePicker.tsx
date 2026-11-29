import { useEffect, useRef } from "react";
import { THEMES, type ThemeChoice, type ThemeId, type ThemeMeta } from "../lib/themes";

interface ThemePickerProps {
  open: boolean;
  choice: ThemeChoice;
  active: ThemeMeta;
  systemDark: boolean;
  onSelect: (next: ThemeChoice) => void;
  onClose: () => void;
}

function ThemeCard({
  theme,
  selected,
  isSystemMatch,
  onClick,
}: {
  theme: ThemeMeta;
  selected: boolean;
  isSystemMatch: boolean;
  onClick: () => void;
}) {
  const p = theme.preview;
  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      data-theme-id={theme.id}
      className={`theme-card${selected ? " active" : ""}`}
      onClick={onClick}
    >
      <div className="theme-swatch" style={{ background: p.bg, borderColor: p.line }} aria-hidden="true">
        <div className="theme-sw-rail" style={{ background: p.rail, borderRightColor: p.line }}>
          <span style={{ background: p.accent }} />
          <span style={{ background: p.ink, opacity: 0.32 }} />
          <span style={{ background: p.ink, opacity: 0.22 }} />
        </div>
        <div className="theme-sw-main" style={{ background: p.bg }}>
          <div className="theme-sw-card" style={{ background: p.paper, borderColor: p.line }}>
            <span className="theme-sw-line" style={{ background: p.ink, opacity: 0.78 }} />
            <div className="theme-sw-dots">
              <span className="theme-sw-pill" style={{ background: p.accent }} />
              <span className="theme-sw-dot" style={{ background: p.ok }} />
              <span className="theme-sw-dot" style={{ background: p.copper }} />
            </div>
          </div>
        </div>
      </div>
      <div className="theme-meta">
        <div className="theme-name-row">
          <span className="theme-name">{theme.name}</span>
          {selected && <span className="theme-badge">{isSystemMatch ? "Sistem" : "Seçili"}</span>}
        </div>
        <span className="theme-desc">{theme.desc}</span>
      </div>
    </button>
  );
}

export function ThemePicker({ open, choice, active, systemDark, onSelect, onClose }: ThemePickerProps) {
  const dlgRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement as HTMLElement | null;
    const id = requestAnimationFrame(() => {
      const current = dlgRef.current?.querySelector<HTMLButtonElement>(`[data-theme-id="${active.id}"]`);
      (current ?? closeRef.current)?.focus();
    });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onCloseRef.current();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener("keydown", onKey);
      if (prev && typeof prev.focus === "function") prev.focus();
    };
  }, [open]);

  if (!open) return null;

  const lights = THEMES.filter(t => t.scheme === "light");
  const darks = THEMES.filter(t => t.scheme === "dark");
  const systemLabel = systemDark ? "Koyu" : "Açık";

  const handleGroupKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (!["ArrowRight", "ArrowLeft", "ArrowDown", "ArrowUp"].includes(e.key)) return;
    const buttons = Array.from(dlgRef.current?.querySelectorAll<HTMLButtonElement>("[data-theme-id]") ?? []);
    const idx = buttons.indexOf(document.activeElement as HTMLButtonElement);
    if (idx === -1) return;
    e.preventDefault();
    const step = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : -1;
    const next = buttons[(idx + step + buttons.length) % buttons.length];
    next?.focus();
    const id = next?.getAttribute("data-theme-id") as ThemeId | null;
    if (id) onSelect(id);
  };

  return (
    <div className="theme-backdrop" onClick={e => { if (e.target === e.currentTarget) onClose(); }} role="presentation">
      <div className="theme-dlg" ref={dlgRef} role="dialog" aria-modal="true" aria-labelledby="theme-dlg-title">
        <div className="theme-head">
          <div className="theme-head-t">
            <h2 id="theme-dlg-title">Tema</h2>
            <span className="hint">{THEMES.length} tema (2 klasik, 10 yeni) · seçim anında uygulanır</span>
          </div>
          <div className="theme-head-acts">
            <button
              type="button"
              className={`btn sm${choice === "system" ? " on" : ""}`}
              aria-pressed={choice === "system"}
              onClick={() => onSelect("system")}
              title={`Tarayıcı veya sistem tercihini izle (şu an ${systemLabel})`}
            >
              Sistem ({systemLabel})
            </button>
            <button ref={closeRef} type="button" className="iconbtn ghost" onClick={onClose} aria-label="Tema penceresini kapat" title="Kapat (Esc)">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M18 6 6 18M6 6l12 12" /></svg>
            </button>
          </div>
        </div>

        <div className="theme-body" role="radiogroup" aria-label="Renk temaları" onKeyDown={handleGroupKeyDown}>
          <div className="theme-sec">
            <div className="theme-sec-h">
              <span>Açık temalar</span>
              <span className="muted">{lights.length}</span>
            </div>
            <div className="theme-grid">
              {lights.map(t => (
                <ThemeCard
                  key={t.id}
                  theme={t}
                  selected={active.id === t.id}
                  isSystemMatch={choice === "system" && active.id === t.id}
                  onClick={() => onSelect(t.id)}
                />
              ))}
            </div>
          </div>

          <div className="theme-sec">
            <div className="theme-sec-h">
              <span>Koyu temalar</span>
              <span className="muted">{darks.length}</span>
            </div>
            <div className="theme-grid">
              {darks.map(t => (
                <ThemeCard
                  key={t.id}
                  theme={t}
                  selected={active.id === t.id}
                  isSystemMatch={choice === "system" && active.id === t.id}
                  onClick={() => onSelect(t.id)}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="theme-foot">
          <span className="small muted">
            Etkin: <b style={{ color: "var(--ink)" }}>{active.name}</b>
            {choice === "system" ? " (sistem)" : ` (${active.scheme === "dark" ? "koyu" : "açık"})`}
          </span>
          <button type="button" className="btn sm primary" onClick={onClose}>Tamam</button>
        </div>
      </div>
    </div>
  );
}
