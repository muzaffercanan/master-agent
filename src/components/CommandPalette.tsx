import { useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { QA } from "../content/qa";
import { noteTitle } from "../lib/notes";
import { qaTitle } from "../lib/qa";
import { applyQaEdits } from "../lib/qaedit";
import { buildIndex, groupHits, highlight, KIND_LABEL, queryWords, search, type Indexed, type SearchDoc, type Segment } from "../lib/search";
import { datasetDocs } from "../lib/searchdocs";
import { fold } from "../lib/text";
import { data, professorViews, views } from "../state/data";
import { useStore } from "../state/store";
import { Flag } from "./bits";

interface QuickItem {
  id: string;
  title: string;
  sub?: string;
  tag?: string;
  country?: string;
  to?: string;
  action?: () => void;
}

const QUICK_NAV: QuickItem[] = [
  { id: "nav:today", title: "Bugün", sub: "Yaklaşan son başvurular ve özet", to: "/" },
  { id: "nav:programs", title: "Programlar", sub: "Tüm yüksek lisans programlarını filtrele", to: "/programlar" },
  { id: "nav:shortlist", title: "Kısa Listem", sub: "Yıldızladığın programlar", to: "/programlar?sl=1" },
  { id: "nav:profs", title: "Hocalar", sub: "Araştırma grupları ve öğretim üyeleri", to: "/hocalar" },
  { id: "nav:unis", title: "Okullar", sub: "Üniversite dizini ve genel şartlar", to: "/okullar" },
  { id: "nav:countries", title: "Ülkeler", sub: "Türkiye, Almanya, İtalya, Avusturya, Katar, Suudi Arabistan, BAE", to: "/ulkeler" },
  { id: "nav:scholarships", title: "Burslar", sub: "Burslar, Erasmus Mundus ve bloke hesap", to: "/burslar" },
  { id: "nav:rankings", title: "Rankingler", sub: "9 sıralamada karşılaştırmalı tablo", to: "/rankingler" },
  { id: "nav:calendar", title: "Takvim", sub: "Başvuru dönemleri, burslar ve .ics aktarımı", to: "/takvim" },
  { id: "nav:tracker", title: "Takip", sub: "Başvuru durumu ve belge kontrolü", to: "/takip" },
  { id: "nav:checklist", title: "Yapılacaklar", sub: "Aşama aşama başvuru adımları", to: "/yapilacaklar" },
  { id: "nav:notes", title: "Notlar", sub: "Kişisel araştırma notların", to: "/notlar" },
  { id: "nav:qa", title: "Soru-Cevap", sub: "Araştırılmış sorular ve yanıtları", to: "/soru-cevap" },
  { id: "nav:compare", title: "Karşılaştır", sub: "Seçili programları yan yana gör", to: "/karsilastir" },
  { id: "nav:profile", title: "Profil", sub: "GNO, dil puanları ve ECTS uyumu", to: "/profil" },
];

let cachedBase: Indexed[] | null = null;
function getBaseIndex(): Indexed[] {
  if (!cachedBase) cachedBase = buildIndex(datasetDocs(data, views, professorViews));
  return cachedBase;
}

const countryFlags = new Map<string, { code: string; flag: string; name: string }>([
  ...views.map(v => [v.country.code, v.country] as const),
  ...data.countries.map(c => [c.code, c] as const),
]);

function Marked({ segs }: { segs: Segment[] }) {
  return <>{segs.map((s, i) => (s.hit ? <mark key={i}>{s.t}</mark> : s.t))}</>;
}

export function CommandPalette({ open, onClose, onOpenTheme }: { open: boolean; onClose: () => void; onOpenTheme?: () => void }) {
  const nav = useNavigate();
  const { notes, qa } = useStore();
  const [q, setQ] = useState("");
  const [activeIdx, setActiveIdx] = useState(0);
  const dq = useDeferredValue(q);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    setQ("");
    setActiveIdx(0);
    const id = requestAnimationFrame(() => inputRef.current?.focus());
    return () => cancelAnimationFrame(id);
  }, [open]);

  const base = useMemo(() => (open ? getBaseIndex() : []), [open]);
  const live = useMemo(() => {
    if (!open) return [];
    const docs: SearchDoc[] = [];
    for (const e of applyQaEdits(QA, qa)) {
      docs.push({
        id: `qa:${e.id}`,
        kind: "qa",
        title: qaTitle(e),
        sub: e.topic,
        tag: e.asked,
        to: `/soru-cevap?s=${e.id}`,
        body: [e.q, e.short].join(" · "),
      });
    }
    for (const n of notes) {
      if (!n.deleted) {
        docs.push({
          id: `note:${n.id}`,
          kind: "note",
          title: noteTitle(n),
          sub: n.body.trim().slice(0, 80) || "Not",
          tag: n.pinned ? "sabit" : "not",
          to: `/notlar?n=${n.id}`,
          body: n.body,
        });
      }
    }
    return buildIndex(docs);
  }, [open, notes, qa]);

  const trimmed = dq.trim();
  const words = useMemo(() => queryWords(dq), [dq]);

  const sections = useMemo(() => {
    if (!open) return [];
    const themeItem: QuickItem | null = onOpenTheme
      ? { id: "act:theme", title: "Tema değiştir", sub: "12 açık ve koyu görünüm arasında seç", tag: "Görünüm", action: onOpenTheme }
      : null;
    if (!trimmed) {
      return [{ label: "Hızlı Geçiş", items: themeItem ? [...QUICK_NAV, themeItem] : QUICK_NAV }];
    }
    const hits = search([...base, ...live], dq);
    const groups = groupHits(hits);
    const out: { label: string; items: QuickItem[] }[] = [];
    let count = 0;
    for (const g of groups) {
      if (count >= 14) break;
      const slice = g.hits.slice(0, Math.min(4, 14 - count));
      out.push({
        label: KIND_LABEL[g.kind],
        items: slice.map(h => ({
          id: h.doc.id,
          title: h.doc.title,
          sub: h.doc.sub,
          tag: h.doc.tag,
          country: h.doc.country,
          to: h.doc.to,
        })),
      });
      count += slice.length;
    }
    if (themeItem && words.every(w => "tema gorunum renk koyu acik".includes(fold(w)))) {
      out.push({ label: "Görünüm", items: [themeItem] });
    }
    out.push({
      label: "Tam Metin",
      items: [{
        id: "action:fullsearch",
        title: `“${trimmed}” için tüm atlasta tam metin ara`,
        sub: "Rehberler ve Soru-Cevap gövdeleri dahil",
        tag: "/ara",
        to: `/ara?q=${encodeURIComponent(trimmed)}`,
      }],
    });
    return out;
  }, [open, trimmed, base, live, dq, words, onOpenTheme]);

  const flat = useMemo(() => sections.flatMap(s => s.items), [sections]);

  useEffect(() => {
    setActiveIdx(0);
  }, [trimmed]);

  useEffect(() => {
    if (!open) return;
    const el = listRef.current?.querySelector<HTMLElement>(`[data-idx="${activeIdx}"]`);
    el?.scrollIntoView({ block: "nearest" });
  }, [activeIdx, open]);

  if (!open) return null;

  const choose = (item: QuickItem) => {
    onClose();
    if (item.action) item.action();
    else if (item.to) nav(item.to);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      e.preventDefault();
      onClose();
      return;
    }
    if (!flat.length) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIdx(i => (i + 1) % flat.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIdx(i => (i - 1 + flat.length) % flat.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      const target = flat[activeIdx] ?? flat[0];
      if (target) choose(target);
    }
  };

  let runningIdx = 0;

  return (
    <div className="cmdk-backdrop" onClick={e => { if (e.target === e.currentTarget) onClose(); }} role="presentation">
      <div className="cmdk" role="dialog" aria-modal="true" aria-label="Hızlı arama ve geçiş" onKeyDown={onKeyDown}>
        <div className="cmdk-head">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="M20 20l-4-4" />
          </svg>
          <input
            ref={inputRef}
            type="search"
            value={q}
            onChange={e => setQ(e.target.value)}
            placeholder="Program, okul, hoca, burs veya sayfa ara…"
            aria-label="Hızlı arama"
          />
          <kbd>Esc</kbd>
        </div>

        <div className="cmdk-list" ref={listRef} role="listbox">
          {sections.map(sec => (
            <div className="cmdk-grp" key={sec.label}>
              <div className="cmdk-glabel">{sec.label}</div>
              {sec.items.map(item => {
                const idx = runningIdx++;
                const flag = item.country ? countryFlags.get(item.country) : undefined;
                const isQueryRow = item.id === "action:fullsearch";
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="option"
                    aria-selected={idx === activeIdx}
                    data-idx={idx}
                    className="cmdk-item"
                    onMouseEnter={() => setActiveIdx(idx)}
                    onClick={() => choose(item)}
                  >
                    <span className="cmdk-item-main">
                      <span className="cmdk-item-title">
                        {trimmed && !isQueryRow ? <Marked segs={highlight(item.title, words)} /> : item.title}
                      </span>
                      {item.sub && (
                        <span className="cmdk-item-sub">
                          {trimmed && !isQueryRow ? <Marked segs={highlight(item.sub, words)} /> : item.sub}
                        </span>
                      )}
                    </span>
                    {(flag || item.tag) && (
                      <span className="cmdk-item-meta">
                        {flag && <Flag c={flag} />}
                        {item.tag && <span>{item.tag}</span>}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          ))}
          {trimmed && flat.length <= 1 && (
            <div className="cmdk-empty">Başlıklarda doğrudan eşleşme yok. Tam metin aramasını kullanabilirsin.</div>
          )}
        </div>

        <div className="cmdk-foot">
          <span className="cmdk-keys">
            <span><kbd>↑</kbd> <kbd>↓</kbd> gezin</span>
            <span><kbd>↵</kbd> aç</span>
          </span>
          <span>{trimmed ? `${Math.max(0, flat.length - 1)} hızlı sonuç` : "Sayfa veya kayıt adı yaz"}</span>
        </div>
      </div>
    </div>
  );
}
