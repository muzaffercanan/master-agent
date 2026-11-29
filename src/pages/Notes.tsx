import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { countries, countryByCode, data, fundingById, profByKey, profsByUni, uniById, viewByKey } from "../state/data";
import { useStore, type NotesSync } from "../state/store";
import {
  continueNumberedList,
  deletedNotes,
  filterLinkGroups,
  noteSnippet,
  noteStats,
  notesMarkdown,
  noteTitle,
  parseNoteBlocks,
  parseNoteInline,
  visibleNotes,
  type LinkGroup,
  type LinkOption,
  type Note,
  type NoteFilter,
  type NoteSort,
} from "../lib/notes";
import { programHref } from "../lib/programs";
import { programPath } from "../lib/scholarships";
import { downloadText } from "../lib/ics";
import { fmt } from "../lib/dates";
import { norm } from "../lib/text";

const fundedProgramByKey = new Map(
  data.fundings.flatMap(f => f.programs.map((p): [string, { f: typeof f; p: typeof p }] => [`${f.id}/${p.id}`, { f, p }])),
);

/** "uni/prog", "okul:<id>", "hoca:<uni/id>", "ulke:<code>", or "burs:<id>" as a readable label and a page link. */
export function noteLink(link: string): { label: string; to: string } | null {
  if (link.startsWith("hoca:")) {
    const p = profByKey.get(link.slice(5));
    return p ? { label: `${p.prof.title} ${p.prof.name} · ${p.uni.short}`, to: `/hoca/${p.key}` } : null;
  }
  if (link.startsWith("okul:")) {
    const u = uniById.get(link.slice(5));
    return u ? { label: u.short, to: `/okul/${u.id}` } : null;
  }
  if (link.startsWith("ulke:")) {
    const c = countryByCode.get(link.slice(5));
    return c ? { label: c.name, to: `/ulke/${c.code}` } : null;
  }
  if (link.startsWith("burs:")) {
    const f = fundingById.get(link.slice(5));
    return f ? { label: f.name, to: `/burs/${f.id}` } : null;
  }
  const v = viewByKey.get(link);
  if (v) {
    return {
      label: v.funded ? `Erasmus Mundus · ${v.funded.program.short}` : `${v.uni.short} · ${v.program.name}`,
      to: programHref(v),
    };
  }
  const fp = fundedProgramByKey.get(link);
  if (!fp) return null;
  const schemeLabel = fp.f.id === "konrad-zuse-ai" ? "Konrad Zuse" : fp.f.name;
  return {
    label: `${schemeLabel} · ${fp.p.short}`,
    to: programPath(fp.f, fp.p),
  };
}

const when = (iso: string) => {
  const d = new Date(iso);
  return `${fmt(d)} ${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
};

function PinIcon({ filled = false }: { filled?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 17v5M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16h14v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1Z" />
    </svg>
  );
}

function SyncLine({ s }: { s: NotesSync }) {
  if (s.state === "loading") return <span className="nsync">Kayıt yeri kontrol ediliyor…</span>;
  if (s.state === "disk") {
    return (
      <span className="nsync disk" title="Proje klasöründe notes/notlar.json ve okunabilir kopyası notes/notlar.md">
        Diske kaydedildi{s.at && <> · <span className="num">{when(s.at).split(" ").pop()}</span></>}
      </span>
    );
  }
  if (s.state === "error") {
    return (
      <span className="nsync warn" title="Diske yazılamadı; notlar şimdilik yalnızca bu tarayıcıda. Sunucu açıkken kendiliğinden yeniden denenir.">
        Diske yazılamadı · yeniden deneniyor…
      </span>
    );
  }
  return (
    <span className="nsync warn" title="Notlar yalnızca bu tarayıcıda. Diske yazmak için npm run dev ile aç veya dışa aktar.">
      Yalnızca bu tarayıcıda · <Link to="/profil">Yedek</Link>
    </span>
  );
}

/** Notes attached to a program, school, professor, country, or scholarship. Used on detail pages. */
export function LinkedNotes({ link }: { link: string }) {
  const { notes } = useStore();
  const mine = visibleNotes(notes.filter(n => n.link === link), "", norm);
  return (
    <div className="panel">
      <div className="panel-head">
        <h3>Notlarım</h3>
        <Link className="btn sm" to={`/notlar?yeni=${encodeURIComponent(link)}`}>Not ekle</Link>
      </div>
      {mine.length ? (
        <ul className="nlinked">
          {mine.map(n => {
            const snip = noteSnippet(n.body, 76);
            return (
              <li key={n.id}>
                <div className="nlinked-main">
                  <Link to={`/notlar?n=${n.id}`}>
                    {n.pinned && <span className="npin" aria-label="Sabit" title="Sabitlendi">●</span>}
                    {noteTitle(n)}
                  </Link>
                  {snip && <span className="nlinked-snip">{snip}</span>}
                </div>
                <span className="hint num">{when(n.updated)}</span>
              </li>
            );
          })}
        </ul>
      ) : (
        <p className="muted small">Bu sayfaya bağlı notun yok.</p>
      )}
    </div>
  );
}

function InlineTokens({ text }: { text: string }) {
  const tokens = useMemo(() => parseNoteInline(text), [text]);
  return (
    <>
      {tokens.map((t, i) => {
        if (t.kind === "url") return <a key={i} href={t.url} target="_blank" rel="noreferrer">{t.label}</a>;
        if (t.kind === "bold") return <strong key={i}>{t.text}</strong>;
        if (t.kind === "code") return <code key={i}>{t.text}</code>;
        return <span key={i}>{t.text}</span>;
      })}
    </>
  );
}

function NotePreview({ body }: { body: string }) {
  const blocks = useMemo(() => parseNoteBlocks(body), [body]);
  if (!blocks.length) {
    return <p className="muted small">Bu not henüz boş. Yazmak için Düzenle sekmesine geç.</p>;
  }
  return (
    <div className="npreview">
      {blocks.map((b, i) => {
        if (b.kind === "heading") {
          return b.level === 1 ? <h3 key={i}><InlineTokens text={b.text} /></h3> : <h4 key={i}><InlineTokens text={b.text} /></h4>;
        }
        if (b.kind === "ul") {
          return <ul key={i}>{b.items.map((it, j) => <li key={j}><InlineTokens text={it} /></li>)}</ul>;
        }
        if (b.kind === "ol") {
          return <ol key={i}>{b.items.map((it, j) => <li key={j}><InlineTokens text={it} /></li>)}</ol>;
        }
        return <p key={i}><InlineTokens text={b.text} /></p>;
      })}
    </div>
  );
}

const LINK_GROUPS: LinkGroup[] = [
  {
    id: "ulkeler",
    label: "Ülkeler",
    items: countries.map(c => ({ value: `ulke:${c.code}`, label: c.name, keywords: `${c.code} ülke` })),
  },
  {
    id: "burslar",
    label: "Burslar",
    items: data.fundings.map(f => ({ value: `burs:${f.id}`, label: f.name, keywords: `${f.id} burs` })),
  },
  ...data.fundings
    .filter(f => f.programs.length > 0)
    .map(f => ({
      id: `fon:${f.id}`,
      label: f.id === "erasmus-mundus" ? "Erasmus Mundus" : f.name,
      items: f.programs.map(p => ({
        value: `${f.id}/${p.id}`,
        label: p.name.startsWith(p.short) ? p.name : `${p.short} · ${p.name}`,
        keywords: `${f.id} ${f.name} ${p.id} ${p.short}`,
      })),
    })),
  ...data.universities.map(u => ({
    id: `uni:${u.id}`,
    label: u.short,
    items: [
      { value: `okul:${u.id}`, label: u.short, tag: "Okulun geneli", keywords: `${u.name} ${u.city} okul` },
      ...u.programs.map(p => ({
        value: `${u.id}/${p.id}`,
        label: p.name,
        keywords: `${u.name} ${u.short} ${u.city} ${p.id} program`,
      })),
      ...(profsByUni.get(u.id) ?? []).map(pv => ({
        value: `hoca:${pv.key}`,
        label: `${pv.prof.title} ${pv.prof.name}`,
        tag: "Hoca",
        keywords: `${u.name} ${u.short} ${u.city} hoca profesör`,
      })),
    ],
  })),
];

const TOTAL_LINK_OPTIONS = LINK_GROUPS.reduce((sum, g) => sum + g.items.length, 0);

function LinkPicker({ value, onChange }: { value?: string; onChange: (next?: string) => void }) {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [activeIdx, setActiveIdx] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const resolved = value ? noteLink(value) : null;
  const triggerLabel = resolved ? resolved.label : value ? `${value} (kaldırılmış kayıt)` : "Bağlantı yok";

  const filtered = useMemo(() => filterLinkGroups(LINK_GROUPS, q, norm), [q]);
  const showNone = !q.trim();
  const orphanOpt: LinkOption | null = value && !resolved && showNone ? { value, label: `${value} (kaldırılmış kayıt)` } : null;

  const flat = useMemo(() => {
    const out: { value: string; label: string }[] = [];
    if (showNone) out.push({ value: "", label: "Bağlantı yok" });
    if (orphanOpt) out.push({ value: orphanOpt.value, label: orphanOpt.label });
    for (const g of filtered) {
      for (const it of g.items) out.push({ value: it.value, label: it.label });
    }
    return out;
  }, [filtered, showNone, orphanOpt]);

  const indexByValue = useMemo(() => {
    const m = new Map<string, number>();
    flat.forEach((it, i) => m.set(it.value, i));
    return m;
  }, [flat]);

  const matchedCount = useMemo(() => filtered.reduce((sum, g) => sum + g.items.length, 0), [filtered]);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        btnRef.current?.focus();
      }
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    searchRef.current?.focus();
    const selEl = listRef.current?.querySelector<HTMLElement>('[aria-selected="true"]');
    selEl?.scrollIntoView({ block: "nearest" });
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const activeEl = listRef.current?.querySelector<HTMLElement>('[data-active="true"]');
    activeEl?.scrollIntoView({ block: "nearest" });
  }, [activeIdx, open]);

  const pick = (next: string) => {
    onChange(next || undefined);
    setOpen(false);
    setQ("");
    btnRef.current?.focus();
  };

  const toggle = () => {
    if (open) {
      setOpen(false);
      return;
    }
    setQ("");
    if (value && !resolved) {
      setActiveIdx(1);
    } else {
      const currentIdx = value ? LINK_GROUPS.flatMap(g => g.items).findIndex(it => it.value === value) : -1;
      setActiveIdx(currentIdx >= 0 ? currentIdx + 1 : 0);
    }
    setOpen(true);
  };

  const onSearchKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIdx(i => (flat.length ? (i + 1) % flat.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIdx(i => (flat.length ? (i - 1 + flat.length) % flat.length : 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      const target = flat[activeIdx];
      if (target) pick(target.value);
    }
  };

  return (
    <div className="nlpick" ref={rootRef}>
      <button
        ref={btnRef}
        type="button"
        className={`nlpick-btn${value ? "" : " empty"}`}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={value ? `Bağlı kayıt: ${triggerLabel}` : "Bağlı kayıt: Bağlantı yok"}
        onClick={toggle}
      >
        <span className="nlpick-btn-lbl">{triggerLabel}</span>
        <svg className="nlpick-chev" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 6l4 4 4-4" />
        </svg>
      </button>

      {open && (
        <div className="nlpick-menu" role="dialog" aria-label="Bağlı kayıt seç">
          <div className="nlpick-head">
            <div className="fbar-search">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" aria-hidden="true">
                <circle cx="11" cy="11" r="7" />
                <path d="M20 20l-4-4" />
              </svg>
              <input
                ref={searchRef}
                type="search"
                value={q}
                onChange={e => {
                  setQ(e.target.value);
                  setActiveIdx(0);
                }}
                onKeyDown={onSearchKey}
                placeholder="Ülke, burs, okul, program veya hoca ara…"
                aria-label="Bağlantı ara"
              />
              {q && (
                <button
                  type="button"
                  className="nsearch-clear"
                  aria-label="Aramayı temizle"
                  onClick={() => {
                    setQ("");
                    setActiveIdx(0);
                    searchRef.current?.focus();
                  }}
                >
                  ×
                </button>
              )}
            </div>
          </div>

          <div className="nlpick-list" ref={listRef} role="listbox" aria-label="Bağlı kayıt seçenekleri">
            {showNone && (
              <div className="nlpick-none-wrap">
                <button
                  type="button"
                  role="option"
                  aria-selected={!value}
                  data-active={activeIdx === 0 ? "true" : undefined}
                  className={`nlpick-opt is-none${activeIdx === 0 ? " active" : ""}`}
                  onMouseEnter={() => setActiveIdx(0)}
                  onClick={() => pick("")}
                >
                  <span className="nlpick-opt-lbl">Bağlantı yok</span>
                  {!value && <span className="nlpick-chk" aria-hidden="true">✓</span>}
                </button>
                {orphanOpt && (
                  <button
                    type="button"
                    role="option"
                    aria-selected={value === orphanOpt.value}
                    data-active={activeIdx === 1 ? "true" : undefined}
                    className={`nlpick-opt${activeIdx === 1 ? " active" : ""}`}
                    onMouseEnter={() => setActiveIdx(1)}
                    onClick={() => pick(orphanOpt.value)}
                  >
                    <span className="nlpick-opt-lbl">{orphanOpt.label}</span>
                    {value === orphanOpt.value && <span className="nlpick-chk" aria-hidden="true">✓</span>}
                  </button>
                )}
              </div>
            )}

            {filtered.length ? (
              filtered.map(g => (
                <section className="nlpick-grp" key={g.id} role="group" aria-label={g.label}>
                  <div className="nlpick-grp-h">
                    <span>{g.label}</span>
                    <span className="nlpick-grp-c num">{g.items.length}</span>
                  </div>
                  <ul className="nlpick-items">
                    {g.items.map(it => {
                      const idx = indexByValue.get(it.value) ?? -1;
                      const isSel = value === it.value;
                      const isAct = idx === activeIdx;
                      return (
                        <li key={it.value}>
                          <button
                            type="button"
                            role="option"
                            aria-selected={isSel}
                            data-active={isAct ? "true" : undefined}
                            className={`nlpick-opt${isAct ? " active" : ""}`}
                            onMouseEnter={() => setActiveIdx(idx)}
                            onClick={() => pick(it.value)}
                          >
                            <span className="nlpick-opt-lbl">{it.label}</span>
                            {(it.tag || isSel) && (
                              <span className="nlpick-opt-end">
                                {it.tag && <span className="nlpick-tag">{it.tag}</span>}
                                {isSel && <span className="nlpick-chk" aria-hidden="true">✓</span>}
                              </span>
                            )}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </section>
              ))
            ) : (
              <p className="nlpick-empty">“{q.trim()}” ile eşleşen kayıt bulunamadı.</p>
            )}
          </div>

          <div className="nlpick-foot">
            <span className="num">
              {q.trim() ? `${matchedCount} / ${TOTAL_LINK_OPTIONS} kayıt` : `${TOTAL_LINK_OPTIONS} kayıt`}
            </span>
            <span className="nlpick-keys">↑↓ seç · Enter onayla · Esc kapat</span>
          </div>
        </div>
      )}
    </div>
  );
}

interface EditorProps {
  n: Note;
  onBack: () => void;
  onDelete: (n: Note) => void;
  onFlash: (text: string) => void;
}

function Editor({ n, onBack, onDelete, onFlash }: EditorProps) {
  const { updateNote, flushNotes } = useStore();
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [mode, setMode] = useState<"edit" | "preview">("edit");
  const bodyRef = useRef<HTMLTextAreaElement>(null);
  const pendingCursor = useRef<number | null>(null);
  const l = n.link ? noteLink(n.link) : null;
  const hasText = !!(n.title.trim() || n.body.trim());
  const empty = !hasText && !n.link && !n.pinned;
  const stats = useMemo(() => noteStats(n), [n.body]);

  useEffect(() => {
    setConfirmDelete(false);
    pendingCursor.current = null;
  }, [n.id]);

  useLayoutEffect(() => {
    const pos = pendingCursor.current;
    const el = bodyRef.current;
    if (pos === null || !el || mode !== "edit") return;
    pendingCursor.current = null;
    el.setSelectionRange(pos, pos);
  }, [n.body, mode]);

  useEffect(() => {
    const el = bodyRef.current;
    if (!el || mode !== "edit") return;
    el.style.height = "auto";
    el.style.height = `${Math.max(el.scrollHeight, 300)}px`;
  }, [n.body, n.id, mode]);

  const handleSave = useCallback(async () => {
    const ok = await flushNotes();
    onFlash(ok ? "Diske kaydedildi." : "Tarayıcıda kaydedildi.");
  }, [flushNotes, onFlash]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "s") {
        e.preventDefault();
        void handleSave();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [handleSave]);

  return (
    <article className="neditor" aria-label="Not düzenleyici">
      <button type="button" className="qa-back" onClick={onBack}>← Bütün notlar</button>

      <div className="neditor-head">
        <div className="neditor-top">
          <input
            className="ntitle"
            type="text"
            value={n.title}
            placeholder="Başlık"
            aria-label="Not başlığı"
            onChange={e => updateNote(n.id, { title: e.target.value })}
          />
          <div className="neditor-tools">
            <div className="seg" role="group" aria-label="Görünüm">
              <button type="button" aria-pressed={mode === "edit"} onClick={() => setMode("edit")}>Düzenle</button>
              <button type="button" aria-pressed={mode === "preview"} onClick={() => setMode("preview")}>Önizleme</button>
            </div>
            <button
              type="button"
              className={`btn sm npin-btn${n.pinned ? " on" : ""}`}
              aria-pressed={!!n.pinned}
              onClick={() => updateNote(n.id, { pinned: !n.pinned })}
              title={n.pinned ? "Sabitlemeyi kaldır" : "Listenin üstünde sabitle"}
            >
              <PinIcon filled={!!n.pinned} />
              <span>{n.pinned ? "Sabitlendi" : "Sabitle"}</span>
            </button>
          </div>
        </div>

        <div className="nmeta">
          <LinkPicker value={n.link} onChange={link => updateNote(n.id, { link })} />
          {l && <Link className="btn sm ghost" to={l.to}>Sayfaya git →</Link>}
          {n.link && !l && <span className="pill na">Kaldırılmış kayıt</span>}
        </div>
      </div>

      {confirmDelete && (
        <div className="confirm-bar" role="alert">
          <span>{hasText ? `“${noteTitle(n)}” silinsin mi? Listenin altındaki “Silinenler”den geri alabilirsin.` : "Bu boş not silinsin mi?"}</span>
          <div className="btnrow">
            <button type="button" className="btn sm danger" onClick={() => { setConfirmDelete(false); onDelete(n); }}>Silmeyi onayla</button>
            <button type="button" className="btn sm" onClick={() => setConfirmDelete(false)}>İptal</button>
          </div>
        </div>
      )}

      <div className="nbody-wrap">
        {mode === "edit" ? (
          <textarea
            ref={bodyRef}
            className="nbody"
            value={n.body}
            placeholder="Notunu yaz. Her harf kendiliğinden kaydedilir; bağlantılar Önizleme sekmesinde tıklanır hale gelir."
            aria-label="Not metni"
            onChange={e => updateNote(n.id, { body: e.target.value })}
            onKeyDown={e => {
              if (e.key !== "Enter" || !e.shiftKey || e.ctrlKey || e.metaKey || e.altKey || e.nativeEvent.isComposing) return;
              const el = e.currentTarget;
              const res = continueNumberedList(n.body, el.selectionStart, el.selectionEnd);
              if (!res) return;
              e.preventDefault();
              pendingCursor.current = res.cursor;
              updateNote(n.id, { body: res.body });
            }}
          />
        ) : (
          <NotePreview body={n.body} />
        )}
      </div>

      <div className="nfoot">
        <span className="hint num">
          Oluşturuldu {when(n.created)} · son düzenleme {when(n.updated)} · {stats.words} kelime · {stats.chars} karakter
        </span>
        <div className="btnrow">
          <button type="button" className="btn sm" onClick={() => void handleSave()} title="Anında diske kaydet (Ctrl/⌘ + S)">Kaydet</button>
          <button
            type="button"
            className="btn sm danger"
            onClick={() => {
              if (empty) onDelete(n);
              else setConfirmDelete(c => !c);
            }}
          >
            Notu sil
          </button>
        </div>
      </div>
    </article>
  );
}

const FILTERS: { id: NoteFilter; label: string }[] = [
  { id: "all", label: "Tümü" },
  { id: "pinned", label: "Sabit" },
  { id: "linked", label: "Bağlantılı" },
  { id: "unlinked", label: "Genel" },
];

const SORT_KEY = "mla_notes_sort";
const VALID_SORTS: NoteSort[] = ["updated", "created", "title", "manual"];

function loadSort(): NoteSort {
  try {
    const raw = localStorage.getItem(SORT_KEY);
    return VALID_SORTS.includes(raw as NoteSort) ? (raw as NoteSort) : "updated";
  } catch {
    return "updated";
  }
}

export function NotesPage() {
  const { notes, addNote, reorderNotes, deleteNote, restoreNote, notesSync } = useStore();
  const [sp, setSp] = useSearchParams();
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState<NoteFilter>("all");
  const [sort, setSortState] = useState<NoteSort>(loadSort);
  const [dragId, setDragId] = useState<string | null>(null);
  const [dropTarget, setDropTarget] = useState<{ id: string; pos: "before" | "after" } | null>(null);
  const [exportOpen, setExportOpen] = useState(false);
  const [toast, setToast] = useState<{ text: string; undoId?: string } | null>(null);
  const exportRef = useRef<HTMLDivElement>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout>>();

  const setSort = useCallback((next: NoteSort) => {
    setSortState(next);
    try {
      localStorage.setItem(SORT_KEY, next);
    } catch {
      /* ignore */
    }
  }, []);

  const showToast = useCallback((text: string, undoId?: string) => {
    clearTimeout(toastTimer.current);
    setToast({ text, undoId });
    toastTimer.current = setTimeout(() => setToast(null), undoId ? 5000 : 2400);
  }, []);

  useEffect(() => () => clearTimeout(toastTimer.current), []);

  useEffect(() => {
    if (!exportOpen) return;
    const onDown = (e: MouseEvent) => {
      if (exportRef.current && !exportRef.current.contains(e.target as Node)) setExportOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setExportOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [exportOpen]);

  const current = sp.get("n");
  const live = useMemo(() => notes.filter(n => !n.deleted), [notes]);
  const total = live.length;
  const counts: Record<NoteFilter, number> = useMemo(
    () => ({
      all: total,
      pinned: live.filter(n => !!n.pinned).length,
      linked: live.filter(n => !!n.link).length,
      unlinked: live.filter(n => !n.link).length,
    }),
    [live, total],
  );
  const list = useMemo(
    () => visibleNotes(notes, q, norm, { filter, sort, linkLabel: l => noteLink(l)?.label ?? l }),
    [notes, q, filter, sort],
  );
  const trash = useMemo(() => deletedNotes(notes), [notes]);
  const sel = notes.find(n => n.id === current && !n.deleted);

  const open = (id: string | null) => {
    // only discard truly untouched blank notes without a link or pin
    if (sel && sel.id !== id && !sel.title.trim() && !sel.body.trim() && !sel.link && !sel.pinned) {
      deleteNote(sel.id);
    }
    setSp(id ? { n: id } : {}, { replace: true, preventScrollReset: true });
  };

  const handleDelete = (target: Note) => {
    const idx = list.findIndex(x => x.id === target.id);
    const nextUp = idx >= 0 ? (list[idx + 1] ?? list[idx - 1]) : undefined;
    const hasText = !!(target.title.trim() || target.body.trim());
    const hadContent = hasText || !!target.link || !!target.pinned;
    deleteNote(target.id);
    setSp(nextUp ? { n: nextUp.id } : {}, { replace: true, preventScrollReset: true });
    if (hadContent) showToast(hasText ? `“${noteTitle(target)}” silindi.` : "Boş not silindi.", target.id);
  };

  // "/notlar?yeni=<link>" comes from the "Not ekle" button on program, school, prof, country, or scholarship pages
  // (the ref keeps StrictMode's double effect run from creating two notes)
  const yeni = sp.get("yeni");
  const handled = useRef<string | null>(null);
  useEffect(() => {
    if (yeni == null) {
      handled.current = null;
      return;
    }
    if (handled.current === yeni) return;
    handled.current = yeni;
    setSp({ n: addNote(yeni || undefined) }, { replace: true, preventScrollReset: true });
  }, [yeni, addNote, setSp]);

  const pinnedList = filter !== "pinned" && list.some(n => n.pinned) && list.some(n => !n.pinned) ? list.filter(n => n.pinned) : null;
  const regularList = pinnedList ? list.filter(n => !n.pinned) : list;
  const draggedNote = dragId ? notes.find(x => x.id === dragId && !x.deleted) : undefined;

  const commitReorder = (fromId: string, targetId: string, pos: "before" | "after") => {
    reorderNotes(fromId, targetId, pos, sort);
    if (sort !== "manual") {
      setSort("manual");
      showToast("Özel sıraya geçildi.");
    }
  };

  const renderItem = (n: Note, groupItems: Note[]) => {
    const l = n.link ? noteLink(n.link) : null;
    const snip = noteSnippet(n.body, 90);
    const isDragging = dragId === n.id;
    const dropPos = dropTarget?.id === n.id ? dropTarget.pos : null;
    const rowCls = `nitem-row${isDragging ? " dragging" : ""}${dropPos === "before" ? " drop-before" : dropPos === "after" ? " drop-after" : ""}`;
    return (
      <li
        key={n.id}
        className={rowCls}
        draggable
        onDragStart={e => {
          setDragId(n.id);
          setDropTarget(null);
          e.dataTransfer.effectAllowed = "move";
          e.dataTransfer.setData("text/plain", n.id);
        }}
        onDragOver={e => {
          if (!dragId || dragId === n.id || !draggedNote || !!draggedNote.pinned !== !!n.pinned) return;
          e.preventDefault();
          e.dataTransfer.dropEffect = "move";
          const rect = e.currentTarget.getBoundingClientRect();
          const pos: "before" | "after" = e.clientY < rect.top + rect.height / 2 ? "before" : "after";
          setDropTarget(prev => (prev && prev.id === n.id && prev.pos === pos ? prev : { id: n.id, pos }));
        }}
        onDragLeave={e => {
          if (!e.currentTarget.contains(e.relatedTarget as Node)) {
            setDropTarget(prev => (prev?.id === n.id ? null : prev));
          }
        }}
        onDrop={e => {
          e.preventDefault();
          const fromId = dragId ?? e.dataTransfer.getData("text/plain");
          const pos = dropTarget?.id === n.id ? dropTarget.pos : "before";
          if (fromId && fromId !== n.id && draggedNote && !!draggedNote.pinned === !!n.pinned) {
            commitReorder(fromId, n.id, pos);
          }
          setDragId(null);
          setDropTarget(null);
        }}
        onDragEnd={() => {
          setDragId(null);
          setDropTarget(null);
        }}
      >
        <button
          type="button"
          className="nitem"
          aria-current={n.id === current ? "true" : undefined}
          onClick={() => open(n.id)}
          onKeyDown={e => {
            if (!e.altKey || (e.key !== "ArrowUp" && e.key !== "ArrowDown")) return;
            const idx = groupItems.findIndex(x => x.id === n.id);
            if (idx < 0) return;
            const neighbor = e.key === "ArrowUp" ? groupItems[idx - 1] : groupItems[idx + 1];
            if (!neighbor || !!neighbor.pinned !== !!n.pinned) return;
            e.preventDefault();
            commitReorder(n.id, neighbor.id, e.key === "ArrowUp" ? "before" : "after");
          }}
        >
          <span className="nt-row">
            <span className="nt">
              {n.pinned && <span className="npin" aria-label="Sabit" title="Sabitlendi">●</span>}
              {noteTitle(n)}
            </span>
            <span className="ngrip" aria-hidden="true" title="Sürükleyerek sırala (veya Alt + ↑/↓)">
              <svg viewBox="0 0 12 16" fill="currentColor">
                <circle cx="3.5" cy="3.5" r="1.2" /><circle cx="8.5" cy="3.5" r="1.2" />
                <circle cx="3.5" cy="8" r="1.2" /><circle cx="8.5" cy="8" r="1.2" />
                <circle cx="3.5" cy="12.5" r="1.2" /><circle cx="8.5" cy="12.5" r="1.2" />
              </svg>
            </span>
          </span>
          <span className={`ns${snip ? "" : " muted"}`}>{snip || "Boş not"}</span>
          <span className="nd">
            <span className="num">{when(n.updated)}</span>
            {l ? <span className="nlink-tag">{l.label}</span> : n.link ? <span className="nlink-tag">{n.link}</span> : null}
          </span>
        </button>
      </li>
    );
  };

  return (
    <>
      <header className="page-head-row">
        <div className="head-title">
          <h1>Notlar</h1>
          <span className="head-count"><b>{total}</b> not</span>
        </div>
        <div className="head-acts">
          <SyncLine s={notesSync} />
          <div className="fpop" ref={exportRef}>
            <button type="button" className="btn sm" aria-expanded={exportOpen} onClick={() => setExportOpen(o => !o)}>
              Dışa aktar
            </button>
            {exportOpen && (
              <div className="fpop-menu nexport-menu" role="menu" aria-label="Notları dışa aktar">
                <button
                  type="button"
                  className="btn sm"
                  onClick={() => {
                    downloadText("notlar.md", notesMarkdown(notes, l => noteLink(l)?.label ?? l), "text/markdown");
                    setExportOpen(false);
                    showToast("Markdown dosyası indirildi.");
                  }}
                >
                  Markdown olarak indir (.md)
                </button>
                <button
                  type="button"
                  className="btn sm"
                  onClick={() => {
                    downloadText("master-atlasi-notlar.json", JSON.stringify({ version: 1, saved: new Date().toISOString(), notes }, null, 2) + "\n", "application/json");
                    setExportOpen(false);
                    showToast("JSON yedeği indirildi.");
                  }}
                >
                  JSON yedeği indir (.json)
                </button>
              </div>
            )}
          </div>
          <button type="button" className="btn sm primary" onClick={() => open(addNote())}>Yeni not</button>
        </div>
      </header>

      {(notesSync.corrupt || notesSync.storageError) && (
        <div className="callout warn" role="alert">
          {notesSync.corrupt && (
            <span>Bozuk dosya kenara alındı (<code>notes/{notesSync.corrupt}</code>); tarayıcıdaki kopyadan devam edildi. </span>
          )}
          {notesSync.storageError && (
            <span>Tarayıcı depolama alanına yazılamadı; notlarının kaybolmaması için dışa aktar veya geliştirme sunucusunu açık tut.</span>
          )}
        </div>
      )}

      <div className={`notes${sel ? " has-sel" : ""}`}>
        <aside className={`nlist${sort === "manual" ? " manual" : ""}`} aria-label="Not listesi">
          <div className="fbar-search nlist-search">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <path d="M20 20l-4-4" />
            </svg>
            <input type="search" value={q} onChange={e => setQ(e.target.value)} placeholder="Notlarda ara…" aria-label="Notlarda ara" />
            {q && (
              <button type="button" className="nsearch-clear" onClick={() => setQ("")} aria-label="Aramayı temizle">×</button>
            )}
          </div>

          <div className="chips qa-topics" role="group" aria-label="Not filtresi">
            {FILTERS.map(f => (
              <button key={f.id} type="button" className="chipbtn" aria-pressed={filter === f.id} onClick={() => setFilter(f.id)}>
                {f.label} <span className="n">{counts[f.id]}</span>
              </button>
            ))}
          </div>

          <div className="nlist-sort">
            <span className="hint num">{list.length} / {total} not</span>
            <select value={sort} onChange={e => setSort(e.target.value as NoteSort)} aria-label="Sıralama">
              <option value="updated">Son düzenleme</option>
              <option value="created">Oluşturma</option>
              <option value="title">Başlık (A–Z)</option>
              <option value="manual">Özel sıra</option>
            </select>
          </div>

          {list.length ? (
            pinnedList ? (
              <>
                <section className="qa-group">
                  <h3 className="qa-group-h">Sabitlenenler</h3>
                  <ul>{pinnedList.map(n => renderItem(n, pinnedList))}</ul>
                </section>
                <section className="qa-group">
                  <h3 className="qa-group-h">Diğer notlar</h3>
                  <ul>{regularList.map(n => renderItem(n, regularList))}</ul>
                </section>
              </>
            ) : (
              <section className="qa-group">
                <ul>{regularList.map(n => renderItem(n, regularList))}</ul>
              </section>
            )
          ) : (
            <p className="muted small nempty">{total ? "Bu filtre veya aramaya uyan not yok." : "Henüz notun yok. “Yeni not” ile başla."}</p>
          )}

          {trash.length > 0 && (
            <details className="qa-trash">
              <summary>Silinenler <span className="n">{trash.length}</span></summary>
              <ul>
                {trash.map(n => (
                  <li key={n.id}>
                    <span className="qi-t" title={`Silindi: ${when(n.updated)}`}>{noteTitle(n)}</span>
                    <button
                      type="button"
                      className="btn sm"
                      onClick={() => {
                        restoreNote(n.id);
                        open(n.id);
                        showToast("Not geri alındı.");
                      }}
                    >
                      Geri al
                    </button>
                  </li>
                ))}
              </ul>
            </details>
          )}
        </aside>

        {sel ? (
          <Editor
            key={sel.id}
            n={sel}
            onBack={() => open(null)}
            onDelete={handleDelete}
            onFlash={msg => showToast(msg)}
          />
        ) : (
          <div className="empty nplace">
            <p>{total ? "Soldan bir not seç ya da yeni bir not başlat." : "Henüz notun yok. Araştırma notlarını burada toplayabilirsin."}</p>
            <button type="button" className="btn primary" onClick={() => open(addNote())}>Yeni not oluştur</button>
            <p className="hint">Yazdıkların anında tarayıcıya ve diske yedeklenir · <kbd>Ctrl/⌘</kbd> + <kbd>S</kbd> ile diske yaz</p>
          </div>
        )}
      </div>

      {toast && (
        <div className="toast" role="status">
          <span>{toast.text}</span>
          {toast.undoId && (
            <button
              type="button"
              className="toast-act"
              onClick={() => {
                const id = toast.undoId!;
                restoreNote(id);
                setSp({ n: id }, { replace: true, preventScrollReset: true });
                showToast("Not geri alındı.");
              }}
            >
              Geri al
            </button>
          )}
        </div>
      )}
    </>
  );
}
