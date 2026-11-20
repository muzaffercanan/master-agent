import { useDeferredValue, useEffect, useMemo, useState, type ReactNode } from "react";
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { Link, MemoryRouter, useSearchParams } from "react-router-dom";
import { data, professorViews, views } from "../state/data";
import { useStore } from "../state/store";
import { QA } from "../content/qa";
import { TurkeyGuide } from "../content/TurkeyGuide";
import { GermanyGuide } from "../content/GermanyGuide";
import { qaTitle } from "../lib/qa";
import { noteTitle } from "../lib/notes";
import { applyQaEdits } from "../lib/qaedit";
import { buildIndex, groupHits, highlight, htmlText, KIND_LABEL, queryWords, search, textOf, withSnippets, type Hit, type Indexed, type SearchDoc, type SearchKind, type Segment } from "../lib/search";
import { datasetDocs } from "../lib/searchdocs";
import { Flag } from "../components/bits";
import { UNVERIFIED } from "./Unverified";

const PER_GROUP = 5;
const PAGE = 60;

/**
 * Plain text of TSX content (answers, guides). Each piece is rendered into a detached element,
 * inside a throwaway router because the links need one, and read back as text.
 */
function renderedTexts(nodes: ReactNode[]): string[] {
  const host = document.createElement("div");
  const root = createRoot(host);
  const out = nodes.map(n => {
    try {
      flushSync(() => root.render(<MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>{n}</MemoryRouter>));
      return htmlText(host.innerHTML);
    } catch {
      return "";
    }
  });
  root.unmount();
  return out;
}

// Everything that does not change while the app runs is indexed once per session.
let fixed: Indexed[] | null = null;
const qaBody = new Map<string, string>();
function buildFixed(): Indexed[] {
  if (fixed) return fixed;
  const [tr, de, ...answers] = renderedTexts([<TurkeyGuide key="tr" />, <GermanyGuide key="de" />, ...QA.map(e => e.body())]);
  QA.forEach((e, i) => qaBody.set(e.id, answers[i]));
  const docs: SearchDoc[] = datasetDocs(data, views, professorViews);
  docs.push(
    { id: "guide:tr", kind: "country", title: "Türkiye rehberi", sub: "Başvuru, ALES, burslar, araştırma gücü", country: "tr", to: "/ulke/tr", body: tr },
    { id: "guide:de", kind: "country", title: "Almanya rehberi", sub: "uni-assist, not dönüşümü, bloke hesap, vize", country: "de", to: "/ulke/de", body: de },
  );
  UNVERIFIED.forEach((u, i) =>
    docs.push({
      id: `unverified:${i}`,
      kind: "unverified",
      title: u.title,
      sub: [u.section, u.group].filter(Boolean).join(" · "),
      tag: u.done ? "doğrulandı" : "açık",
      to: "",
      body: u.lines.join(" · "),
    }),
  );
  fixed = buildIndex(docs);
  return fixed;
}

const flags = new Map<string, { code: string; flag: string; name: string }>([...views.map(v => [v.country.code, v.country] as const), ...data.countries.map(c => [c.code, c] as const)]);

function Marked({ segs }: { segs: Segment[] }) {
  return <>{segs.map((s, i) => (s.hit ? <mark key={i}>{s.t}</mark> : s.t))}</>;
}

function Row({ h, words, q }: { h: Hit; words: string[]; q: string }) {
  const d = h.doc;
  const flag = d.country ? flags.get(d.country) : undefined;
  // a to-do item of the Doğrulanacaklar list has no page of its own; the list opens filtered by the same words
  const to = d.kind === "unverified" ? `/dogrulanacaklar?q=${encodeURIComponent(q)}${d.tag === "doğrulandı" ? "&hepsi=1" : ""}` : d.to;
  return (
    <li>
      <span className="rk">
        {d.kind === "unverified" ? <span className={`pill ${d.tag === "açık" ? "tahmin" : "kesin"}`}>{d.tag}</span> : <>{flag && <Flag c={flag} />} {d.tag}</>}
      </span>
      <span className="srch-hit">
        <Link to={to}><Marked segs={highlight(d.title, words)} /></Link>
        {d.sub && <span className="small muted"> · <Marked segs={highlight(d.sub, words)} /></span>}
        {h.snippet.length > 0 && <span className="srch-snip"><Marked segs={h.snippet} /></span>}
      </span>
    </li>
  );
}

/** One search box over everything in the atlas, full text: every field of every record, answers, guides, notes. */
export function SearchPage() {
  const [sp, setSp] = useSearchParams();
  const q = sp.get("q") ?? "";
  const kind = (sp.get("t") ?? "") as SearchKind | "";
  const more = Number(sp.get("n")) || 1;
  const dq = useDeferredValue(q);
  const { notes, qa } = useStore();
  // rendering the answers can't happen during this component's own render, so the index is built just after it
  const [base, setBase] = useState<Indexed[] | null>(fixed);
  useEffect(() => {
    if (base) return;
    const t = setTimeout(() => setBase(buildFixed()), 0);
    return () => clearTimeout(t);
  }, [base]);

  // the user's notes and edited answers change while the app runs, so they are indexed apart
  const live = useMemo(() => {
    if (!base) return [];
    const docs: SearchDoc[] = [];
    for (const e of applyQaEdits(QA, qa)) {
      docs.push({
        id: `qa:${e.id}`,
        kind: "qa",
        title: qaTitle(e),
        sub: e.asked,
        tag: e.topic,
        to: `/soru-cevap?s=${e.id}`,
        body: [e.q, e.short, e.bodyHtml !== undefined ? htmlText(e.bodyHtml) : (qaBody.get(e.id) ?? ""), e.unverified.join(" · "), textOf(e.sources)].join(" · "),
      });
    }
    for (const n of notes) if (!n.deleted) docs.push({ id: `note:${n.id}`, kind: "note", title: noteTitle(n), tag: n.pinned ? "sabit not" : "not", to: `/notlar?n=${n.id}`, body: n.body });
    return buildIndex(docs);
  }, [notes, qa, base]);

  const all = useMemo(() => (base && dq.trim() ? search([...base, ...live], dq) : []), [dq, live, base]);
  const groups = useMemo(() => groupHits(all), [all]);
  const words = useMemo(() => queryWords(dq), [dq]);
  const shown = kind ? (groups.find(g => g.kind === kind)?.hits ?? []) : [];

  const set = (patch: Record<string, string | null>) => {
    const n = new URLSearchParams(sp);
    for (const [k, v] of Object.entries(patch)) (v ? n.set(k, v) : n.delete(k));
    setSp(n, { replace: true, preventScrollReset: true });
  };

  return (
    <>
      <header className="page-head">
        <div className="eyebrow">Atlasın tamamında</div>
        <h1>Arama</h1>
        <p className="lede">Programların, okulların, bursların ve ülkelerin bütün alanlarında; Soru-Cevap cevaplarının metninde, Türkiye ve Almanya rehberlerinde, yapılacaklarda, rankinglerde, doğrulanacaklarda ve kendi notlarında arar.</p>
        <div className="toolbar srch-toolbar">
          <input type="search" autoFocus value={q} onChange={e => set({ q: e.target.value || null, n: null })} placeholder="Program, hoca, şehir, burs, sınav, not…" aria-label="Atlasta ara" />
          {q.trim() && base && <span className="small muted push"><b className="num">{all.length}</b> sonuç</span>}
        </div>
      </header>

      {!q.trim() && (
        <div className="empty srch-help">
          <p>Aramak için bir şey yaz. Bütün kelimeler aynı kayıtta geçmeli; aksanlar ve büyük harf önemli değil ("munih" Münih'i bulur).</p>
          <p>Birlikte geçmesi gereken kelimeleri tırnağa al: <code>"bloke hesap"</code>. Başlıkta geçenler önce gelir.</p>
        </div>
      )}
      {q.trim() && !base && <p className="empty">Arama dizini hazırlanıyor…</p>}
      {q.trim() && base && !all.length && dq === q && <p className="empty">"{q}" için sonuç yok. Daha az kelimeyle ya da kelimenin köküyle dene ("başvur" hem "başvuru"yu hem "başvurusu"nu bulur).</p>}

      {groups.length > 0 && (
        <div className="chips srch-kinds" role="group" aria-label="Sonuç türü">
          <button type="button" className="chipbtn" aria-pressed={!kind} onClick={() => set({ t: null, n: null })}>Hepsi <span className="n">{all.length}</span></button>
          {groups.map(g => (
            <button key={g.kind} type="button" className="chipbtn" aria-pressed={kind === g.kind} onClick={() => set({ t: kind === g.kind ? null : g.kind, n: null })}>
              {KIND_LABEL[g.kind]} <span className="n">{g.hits.length}</span>
            </button>
          ))}
        </div>
      )}

      {!kind && groups.length > 0 && (
        <div className="stack">
          {groups.map(g => (
            <section className="panel" key={g.kind}>
              <div className="panel-head"><h3>{KIND_LABEL[g.kind]}</h3><span className="hint">{g.hits.length} sonuç</span></div>
              <ul className="reqlist srch-list">
                {withSnippets(g.hits.slice(0, PER_GROUP), dq).map(h => <Row key={h.doc.id} h={h} words={words} q={dq} />)}
              </ul>
              {g.hits.length > PER_GROUP && (
                <button type="button" className="btn sm ghost srch-more" onClick={() => { set({ t: g.kind, n: null }); window.scrollTo(0, 0); }}>
                  {KIND_LABEL[g.kind]}: {g.hits.length} sonucun hepsini göster
                </button>
              )}
            </section>
          ))}
        </div>
      )}

      {kind && shown.length > 0 && (
        <section className="panel">
          <div className="panel-head"><h3>{KIND_LABEL[kind]}</h3><span className="hint">{shown.length} sonuç</span></div>
          <ul className="reqlist srch-list">
            {withSnippets(shown.slice(0, PAGE * more), dq).map(h => <Row key={h.doc.id} h={h} words={words} q={dq} />)}
          </ul>
          {shown.length > PAGE * more && (
            <button type="button" className="btn sm ghost srch-more" onClick={() => set({ n: String(more + 1) })}>
              {Math.min(PAGE, shown.length - PAGE * more)} sonuç daha göster
            </button>
          )}
        </section>
      )}
      {kind && !shown.length && all.length > 0 && <p className="empty">Bu türde sonuç yok. <button type="button" className="btn sm ghost" onClick={() => set({ t: null })}>Bütün sonuçları göster</button></p>}
    </>
  );
}
