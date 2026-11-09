import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { QA, type QaEntry } from "../content/qa";
import { fmt, fmtShort } from "../lib/dates";
import { norm } from "../lib/text";
import { qaFilter, qaGroups, qaTitle, qaTopics } from "../lib/qa";

/** Section headings inside an answer body, given ids so the "Bu cevapta" links can jump to them. */
function useToc(key: string) {
  const ref = useRef<HTMLDivElement>(null);
  const [toc, setToc] = useState<{ id: string; text: string }[]>([]);
  useEffect(() => {
    const hs = [...(ref.current?.querySelectorAll<HTMLHeadingElement>(".qa-body h3") ?? [])];
    setToc(
      hs.map((h, i) => {
        h.id = `${key}-${i + 1}`;
        return { id: h.id, text: h.textContent ?? "" };
      }),
    );
  }, [key]);
  return { ref, toc };
}

/** Jump to a heading below the sticky top bar (hash links would clash with the hash router). */
function jumpTo(id: string) {
  const h = document.getElementById(id);
  if (!h) return;
  const bar = document.querySelector(".topbar")?.getBoundingClientRect().height ?? 0;
  window.scrollTo({ top: h.getBoundingClientRect().top + window.scrollY - bar - 12, behavior: "instant" });
}

function Answer({ e, prev, next, onOpen, onBack }: { e: QaEntry; prev?: QaEntry; next?: QaEntry; onOpen: (id: string) => void; onBack: () => void }) {
  const { ref, toc } = useToc(e.id);
  return (
    <article className="qa-read" aria-labelledby="qa-title" ref={ref}>
      <button type="button" className="qa-back" onClick={onBack}>← Bütün sorular</button>
      <div className="eyebrow">{e.topic} · soruldu {fmt(e.asked)}</div>
      <h2 id="qa-title" className="qa-title">{qaTitle(e)}</h2>

      <figure className="qa-ask">
        <figcaption>Sorduğun</figcaption>
        <blockquote>{e.q}</blockquote>
      </figure>

      <section className="qa-short" aria-label="Kısa cevap">
        <span className="qa-label">Kısa cevap</span>
        <p>{e.short}</p>
      </section>

      {toc.length >= 2 && (
        <nav className="qa-toc" aria-label="Bu cevapta">
          <span className="qa-label">Bu cevapta</span>
          <ol>{toc.map(t => <li key={t.id}><a href={`#${t.id}`} onClick={ev => { ev.preventDefault(); jumpTo(t.id); }}>{t.text}</a></li>)}</ol>
        </nav>
      )}

      <div className="qa-body">{e.body()}</div>

      {e.unverified.length > 0 && (
        <div className="callout warn qa-unverified">
          <b>Doğrulanamayanlar ({e.unverified.length})</b>
          <ul>{e.unverified.map(u => <li key={u}>{u}</li>)}</ul>
        </div>
      )}

      <details className="qa-sources">
        <summary>Kaynaklar ({e.sources.length}) <span className="hint">· {fmt(e.checked)} tarihinde okundu</span></summary>
        <ol>
          {e.sources.map(s => (
            <li key={s.url}><a href={s.url} target="_blank" rel="noreferrer">{s.label}</a></li>
          ))}
        </ol>
      </details>

      <nav className="qa-pager" aria-label="Diğer sorular">
        {prev ? <button type="button" className="qa-pg prev" onClick={() => onOpen(prev.id)}><span className="qa-label">← Önceki</span>{qaTitle(prev)}</button> : <span />}
        {next ? <button type="button" className="qa-pg next" onClick={() => onOpen(next.id)}><span className="qa-label">Sonraki →</span>{qaTitle(next)}</button> : <span />}
      </nav>
    </article>
  );
}

export function QAPage() {
  const [sp, setSp] = useSearchParams();
  const [q, setQ] = useState("");
  const topic = sp.get("t") ?? "";
  const topics = useMemo(() => qaTopics(QA), []);
  const list = useMemo(() => qaFilter(QA, q.trim(), topic, norm), [q, topic]);
  const groups = useMemo(() => qaGroups(list), [list]);
  // reading order follows the list as shown, group by group
  const order = groups.flatMap(g => g.items);
  const picked = QA.find(e => e.id === sp.get("s"));
  const sel = picked ?? order[0] ?? QA[0];
  const at = order.findIndex(e => e.id === sel?.id);

  const setParams = (patch: Record<string, string | null>) => {
    const n = new URLSearchParams(sp);
    for (const [k, v] of Object.entries(patch)) (v ? n.set(k, v) : n.delete(k));
    setSp(n, { replace: true, preventScrollReset: true });
  };
  const open = (id: string) => {
    setParams({ s: id });
    window.scrollTo(0, 0);
  };

  return (
    <>
      <header className="page-head">
        <div className="eyebrow">Sorduğun sorular</div>
        <h1>Soru-Cevap</h1>
        <p className="lede">Sohbette sorduğun soruların araştırılmış cevapları. Her cevabın altında kaynaklar ve resmi kaynaktan teyit edilemeyenler ayrıca yazıyor.</p>
      </header>

      {/* on narrow screens an opened answer replaces the list; "Bütün sorular" brings it back */}
      <div className={`qa-layout${picked ? " has-sel" : ""}`}>
        <aside className="qa-index" aria-label="Sorular">
          <input type="search" value={q} onChange={ev => setQ(ev.target.value)} placeholder="Sorularda ara" aria-label="Sorularda ara" />
          <div className="chips qa-topics" role="group" aria-label="Konu">
            <button type="button" className="chipbtn" aria-pressed={!topic} onClick={() => setParams({ t: null })}>Hepsi <span className="n">{QA.length}</span></button>
            {topics.map(([t, n]) => (
              <button key={t} type="button" className="chipbtn" aria-pressed={topic === t} onClick={() => setParams({ t: topic === t ? null : t })}>
                {t} <span className="n">{n}</span>
              </button>
            ))}
          </div>
          {groups.length ? (
            groups.map(g => (
              <section key={g.topic} className="qa-group">
                {!topic && <h3 className="qa-group-h">{g.topic}</h3>}
                <ul>
                  {g.items.map(e => (
                    <li key={e.id}>
                      <button type="button" className="qa-item" aria-current={e.id === sel?.id ? "true" : undefined} onClick={() => open(e.id)}>
                        <span className="qi-t">{qaTitle(e)}</span>
                        <span className="qi-d">{fmtShort(e.asked)}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </section>
            ))
          ) : (
            <p className="muted small">Aramana uyan soru yok.</p>
          )}
        </aside>

        {sel ? (
          <Answer key={sel.id} e={sel} prev={at > 0 ? order[at - 1] : undefined} next={at >= 0 && at < order.length - 1 ? order[at + 1] : undefined} onOpen={open} onBack={() => setParams({ s: null })} />
        ) : (
          <div className="panel nplace"><p className="muted">Henüz soru yok.</p></div>
        )}
      </div>
    </>
  );
}
