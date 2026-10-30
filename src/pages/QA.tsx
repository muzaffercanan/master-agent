import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { QA, type QaEntry } from "../content/qa";
import { fmt } from "../lib/dates";
import { norm } from "../lib/text";

function Answer({ e }: { e: QaEntry }) {
  return (
    <article className="panel qa-answer" aria-labelledby="qa-q">
      <div className="qa-head">
        <div className="eyebrow">{e.topic} · soruldu {fmt(e.asked)}</div>
        <h2 id="qa-q">{e.q}</h2>
      </div>
      <div className="qa-short">
        <span className="qa-label">Kısa cevap</span>
        <p>{e.short}</p>
      </div>
      <div className="qa-body">{e.body()}</div>
      {e.unverified.length > 0 && (
        <div className="callout warn qa-unverified">
          <b>Doğrulanamayanlar</b>
          <ul>{e.unverified.map(u => <li key={u}>{u}</li>)}</ul>
        </div>
      )}
      <div className="qa-sources">
        <h3>Kaynaklar <span className="hint">· {fmt(e.checked)} tarihinde okundu</span></h3>
        <ol>
          {e.sources.map(s => (
            <li key={s.url}><a href={s.url} target="_blank" rel="noreferrer">{s.label}</a></li>
          ))}
        </ol>
      </div>
    </article>
  );
}

export function QAPage() {
  const [sp, setSp] = useSearchParams();
  const [q, setQ] = useState("");
  const list = useMemo(() => {
    const t = norm(q.trim());
    return t ? QA.filter(e => norm(`${e.q} ${e.short} ${e.topic}`).includes(t)) : QA;
  }, [q]);
  const picked = QA.find(e => e.id === sp.get("s"));
  const sel = picked ?? QA[0];
  const open = (id: string) => {
    setSp({ s: id }, { replace: true });
    window.scrollTo(0, 0);
  };

  return (
    <>
      <header className="page-head">
        <div className="eyebrow">Sorduğun sorular</div>
        <h1>Soru-Cevap</h1>
        <p className="lede">Sohbette sorduğun soruların araştırılmış cevapları. Her cevabın altında kaynaklar ve resmi kaynaktan teyit edilemeyenler ayrıca yazıyor.</p>
      </header>

      {/* on narrow screens a picked answer moves above the list, like an open note */}
      <div className={`notes qa${picked ? " has-sel" : ""}`}>
        <aside className="panel nlist">
          <div className="nlist-head">
            <input type="search" value={q} onChange={ev => setQ(ev.target.value)} placeholder="Sorularda ara" aria-label="Sorularda ara" />
          </div>
          {list.length ? (
            <ul>
              {list.map(e => (
                <li key={e.id}>
                  <button type="button" className="nitem" aria-current={e.id === sel?.id ? "true" : undefined} onClick={() => open(e.id)}>
                    <span className="nt qa-nt">{e.q}</span>
                    <span className="nd">{e.topic} · {fmt(e.asked)}</span>
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <p className="muted small nempty">Aramana uyan soru yok.</p>
          )}
          <p className="hint nlist-foot">{QA.length} soru</p>
        </aside>

        {sel ? <Answer key={sel.id} e={sel} /> : <div className="panel nplace"><p className="muted">Henüz soru yok.</p></div>}
      </div>
    </>
  );
}
