import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { filterUnverified, parseUnverified, type UnverifiedItem } from "../lib/unverified";
import { fold } from "../lib/text";

const partFiles = import.meta.glob<string>("../../docs/dogrulanamayanlar/*.md", { eager: true, query: "?raw", import: "default" });
export const UNVERIFIED: UnverifiedItem[] = Object.entries(partFiles)
  .sort(([a], [b]) => a.localeCompare(b))
  .flatMap(([, md]) => parseUnverified(md));
export const UNVERIFIED_OPEN = UNVERIFIED.filter(i => !i.done).length;

export function UnverifiedPage() {
  const [sp, setSp] = useSearchParams();
  const q = sp.get("q") ?? "";
  const withDone = sp.get("hepsi") === "1";
  const set = (k: string, v: string) => {
    const n = new URLSearchParams(sp);
    if (v) n.set(k, v);
    else n.delete(k);
    setSp(n, { replace: true, preventScrollReset: true });
  };
  const list = useMemo(() => filterUnverified(UNVERIFIED, q, withDone, fold), [q, withDone]);
  const sections = [...new Set(list.map(i => i.section))];

  return (
    <>
      <header className="page-head">
        <div className="eyebrow">Veri güvenilirliği</div>
        <h1>Doğrulanacaklar</h1>
        <p className="lede">
          Resmi kaynaktan teyit edilemeyen bilgiler. Atlasta bu konularda yazan şey tahmin, üçüncü taraf bilgisi ya da eksik olabilir; karar vermeden önce "Nereden" satırındaki kaynağa kendin bak. Liste <code>docs/dogrulanamayanlar/</code> altındaki dosyalardan okunur.
        </p>
      </header>
      <div className="toolbar">
        <input type="search" value={q} onChange={e => set("q", e.target.value)} placeholder="Okul, program veya konu ara…" aria-label="Doğrulanacaklarda ara" />
        <label className="check"><input type="checkbox" checked={withDone} onChange={e => set("hepsi", e.target.checked ? "1" : "")} /> Doğrulanmış olanları da göster</label>
        <span className="small muted push"><b className="num">{list.length}</b> madde · açık {UNVERIFIED_OPEN} / {UNVERIFIED.length}</span>
      </div>
      {!list.length && <p className="empty">Aramana uyan madde yok.</p>}
      {sections.map(s => (
        <section key={s} className="panel unv-sec">
          <h3>{s}</h3>
          <ul className="unv-list">
            {list.filter(i => i.section === s).map((i, n) => (
              <li key={n} className={i.done ? "done" : undefined}>
                <div className="unv-title">
                  <span className={`pill ${i.done ? "kesin" : "tahmin"}`}>{i.done ? "doğrulandı" : "açık"}</span>
                  <b>{i.title}</b>
                  {i.group && <span className="hint">{i.group}</span>}
                </div>
                {i.lines.length > 0 && <ul className="unv-lines">{i.lines.map((l, k) => <li key={k}>{l}</li>)}</ul>}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}
