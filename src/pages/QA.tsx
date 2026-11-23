import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { QA, type QaEntry } from "../content/qa";
import { fmt, fmtShort } from "../lib/dates";
import { norm } from "../lib/text";
import { qaFilter, qaGroups, qaTitle, qaTopics } from "../lib/qa";
import { applyQaEdit, applyQaEdits, deletedQa, isQaEdited, qaEditFromDraft, type QaShown } from "../lib/qaedit";
import { useStore } from "../state/store";
import { QaEditor, sanitizeHtml } from "../components/QaEditor";

type Shown = QaShown<QaEntry>;

/** Section headings inside an answer body, given ids so the "Bu cevapta" links can jump to them. */
function useToc(key: string, version: string) {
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
  }, [key, version]);
  return { ref, toc };
}

/** Jump to a heading below the sticky mobile header (hash links would clash with the hash router). */
function jumpTo(id: string) {
  const h = document.getElementById(id);
  if (!h) return;
  const bar = document.querySelector(".mobilebar")?.getBoundingClientRect().height ?? 0;
  window.scrollTo({ top: h.getBoundingClientRect().top + window.scrollY - bar - 12, behavior: "instant" });
}

/** ISO time as "14 Kas 2026 18:05". */
const when = (t: string) => new Date(t).toLocaleString("tr-TR", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });

interface AnswerProps {
  e: Shown;
  /** the entry as written in src/content/qa, without the user's edit */
  original: QaEntry;
  topics: string[];
  prev?: Shown;
  next?: Shown;
  onOpen: (id: string) => void;
  onBack: () => void;
  onDelete: () => void;
}

function Answer({ e, original, topics, prev, next, onOpen, onBack, onDelete }: AnswerProps) {
  const { qa, saveQa, resetQa } = useStore();
  const [editing, setEditing] = useState<string | null>(null);
  const [confirmMode, setConfirmMode] = useState<"reset" | "delete" | null>(null);
  const { ref, toc } = useToc(e.id, `${e.editedAt ?? ""}${editing === null ? "" : "e"}`);
  const bodyRef = useRef<HTMLDivElement>(null);
  const html = useMemo(() => (e.bodyHtml !== undefined ? sanitizeHtml(e.bodyHtml) : undefined), [e.bodyHtml]);
  const edited = isQaEdited(qa[e.id]);

  useEffect(() => {
    setConfirmMode(null);
  }, [e.id]);

  if (editing !== null) {
    return (
      <article className="qa-read" aria-labelledby="qa-title">
        <button type="button" className="qa-back" onClick={onBack}>← Bütün sorular</button>
        <div className="eyebrow">{e.topic} · soruldu {fmt(e.asked)}</div>
        <h2 id="qa-title" className="qa-title">Düzenle: {qaTitle(e)}</h2>
        <QaEditor
          initial={{ title: qaTitle(e), q: e.q, topic: e.topic, short: e.short, unverified: e.unverified, sources: e.sources }}
          bodyHtml={editing}
          topics={topics}
          onCancel={() => setEditing(null)}
          onSave={d => {
            // saveQa stamps the time
            saveQa(e.id, qaEditFromDraft(original, d, qa[e.id]?.body, ""));
            setEditing(null);
            window.scrollTo(0, 0);
          }}
        />
      </article>
    );
  }

  return (
    <article className="qa-read" aria-labelledby="qa-title" ref={ref}>
      <button type="button" className="qa-back" onClick={onBack}>← Bütün sorular</button>
      <div className="qa-head">
        <div className="eyebrow">
          {e.topic} · soruldu {fmt(e.asked)}
          {e.editedAt && <> · <span className="qa-edited" title={`Son düzenleme: ${when(e.editedAt)}`}>düzenledin</span></>}
        </div>
        <div className="qa-tools">
          <button type="button" className="btn sm" onClick={() => setEditing(bodyRef.current?.innerHTML ?? "")}>Düzenle</button>
          {edited && (
            <button type="button" className="btn sm" title="Düzenlemeni sil, asıl cevabı göster" onClick={() => setConfirmMode(m => (m === "reset" ? null : "reset"))}>
              Asıl cevaba dön
            </button>
          )}
          <button type="button" className="btn sm danger" onClick={() => setConfirmMode(m => (m === "delete" ? null : "delete"))}>Sil</button>
        </div>
      </div>

      {confirmMode === "reset" && (
        <div className="confirm-bar info" role="alert">
          <span>Düzenlemen silinip asıl cevap gösterilsin mi?</span>
          <div className="btnrow">
            <button type="button" className="btn sm primary" onClick={() => { resetQa(e.id); setConfirmMode(null); }}>Asıl cevaba dön</button>
            <button type="button" className="btn sm" onClick={() => setConfirmMode(null)}>İptal</button>
          </div>
        </div>
      )}

      {confirmMode === "delete" && (
        <div className="confirm-bar" role="alert">
          <span>“{qaTitle(e)}” silinsin mi? Listenin altındaki “Silinenler”den geri alabilirsin.</span>
          <div className="btnrow">
            <button type="button" className="btn sm danger" onClick={() => { setConfirmMode(null); onDelete(); }}>Silmeyi onayla</button>
            <button type="button" className="btn sm" onClick={() => setConfirmMode(null)}>İptal</button>
          </div>
        </div>
      )}

      <h2 id="qa-title" className="qa-title">{qaTitle(e)}</h2>

      {e.revised && (
        <div className="callout warn">
          Bu cevap sen düzenledikten sonra güncellendi (son okuma {fmt(e.checked)}). Ekranda hâlâ senin sürümün var; yeni sürümü görmek için <b>Asıl cevaba dön</b>.
        </div>
      )}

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

      {html !== undefined ? (
        <div className="qa-body" ref={bodyRef} dangerouslySetInnerHTML={{ __html: html }} />
      ) : (
        <div className="qa-body" ref={bodyRef}>{original.body()}</div>
      )}

      {e.unverified.length > 0 && (
        <div className="callout warn qa-unverified">
          <b>Doğrulanamayanlar ({e.unverified.length})</b>
          <ul>{e.unverified.map(u => <li key={u}>{u}</li>)}</ul>
        </div>
      )}

      {e.sources.length > 0 && (
        <details className="qa-sources">
          <summary>Kaynaklar ({e.sources.length}) <span className="hint">· {fmt(e.checked)} tarihinde okundu</span></summary>
          <ol>
            {e.sources.map(s => (
              <li key={s.url}><a href={s.url} target="_blank" rel="noreferrer">{s.label}</a></li>
            ))}
          </ol>
        </details>
      )}

      <nav className="qa-pager" aria-label="Diğer sorular">
        {prev ? <button type="button" className="qa-pg prev" onClick={() => onOpen(prev.id)}><span className="qa-label">← Önceki</span>{qaTitle(prev)}</button> : <span />}
        {next ? <button type="button" className="qa-pg next" onClick={() => onOpen(next.id)}><span className="qa-label">Sonraki →</span>{qaTitle(next)}</button> : <span />}
      </nav>
    </article>
  );
}

export function QAPage() {
  const { qa, deleteQa, restoreQa } = useStore();
  const [sp, setSp] = useSearchParams();
  const [q, setQ] = useState("");
  const topic = sp.get("t") ?? "";
  const all = useMemo(() => applyQaEdits(QA, qa), [qa]);
  // deleted answers are listed under the title the user gave them
  const trash = useMemo(() => deletedQa(QA, qa).map(e => applyQaEdit(e, qa[e.id])), [qa]);
  const topics = useMemo(() => qaTopics(all), [all]);
  const list = useMemo(() => qaFilter(all, q.trim(), topic, norm), [all, q, topic]);
  const groups = useMemo(() => qaGroups(list), [list]);
  // reading order follows the list as shown, group by group
  const order = groups.flatMap(g => g.items);
  const picked = all.find(e => e.id === sp.get("s"));
  const sel = picked ?? order[0] ?? all[0];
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
  const remove = (e: Shown) => {
    const nextUp = at >= 0 ? (order[at + 1] ?? order[at - 1]) : undefined;
    deleteQa(e.id);
    setParams({ s: picked && nextUp ? nextUp.id : null });
  };

  return (
    <>
      <header className="page-head-row">
        <div className="head-title">
          <h1>Soru-Cevap</h1>
          <span className="head-count"><b>{all.length}</b> soru</span>
        </div>
        <span className="hint">Düzenlemeler yalnızca senin kopyanda tutulur</span>
      </header>

      {/* on narrow screens an opened answer replaces the list; "Bütün sorular" brings it back */}
      <div className={`qa-layout${picked ? " has-sel" : ""}`}>
        <aside className="qa-index" aria-label="Sorular">
          <input type="search" value={q} onChange={ev => setQ(ev.target.value)} placeholder="Sorularda ara" aria-label="Sorularda ara" />
          <div className="chips qa-topics" role="group" aria-label="Konu">
            <button type="button" className="chipbtn" aria-pressed={!topic} onClick={() => setParams({ t: null })}>Hepsi <span className="n">{all.length}</span></button>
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
            <p className="muted small">{all.length ? "Aramana uyan soru yok." : "Bütün soruları sildin."}</p>
          )}
          {trash.length > 0 && (
            <details className="qa-trash">
              <summary>Silinenler <span className="n">{trash.length}</span></summary>
              <ul>
                {trash.map(e => (
                  <li key={e.id}>
                    <span className="qi-t">{qaTitle(e)}</span>
                    <button
                      type="button"
                      className="btn sm"
                      onClick={() => {
                        restoreQa(e.id);
                        open(e.id);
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
          <Answer
            key={sel.id}
            e={sel}
            original={QA.find(x => x.id === sel.id) ?? sel}
            topics={topics.map(([t]) => t)}
            prev={at > 0 ? order[at - 1] : undefined}
            next={at >= 0 && at < order.length - 1 ? order[at + 1] : undefined}
            onOpen={open}
            onBack={() => setParams({ s: null })}
            onDelete={() => remove(sel)}
          />
        ) : (
          <div className="panel nplace"><p className="muted">{trash.length ? "Gösterilecek soru kalmadı. Silinenleri listenin altından geri alabilirsin." : "Henüz soru yok."}</p></div>
        )}
      </div>
    </>
  );
}
