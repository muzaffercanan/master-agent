import { useMemo, type ReactNode } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { data, professorViews, views } from "../state/data";
import { useStore } from "../state/store";
import { QA } from "../content/qa";
import { matchesQuery } from "../lib/filters";
import { matchesProfQuery } from "../lib/professors";
import { qaFilter, qaTitle } from "../lib/qa";
import { noteTitle, visibleNotes } from "../lib/notes";
import { fold, norm } from "../lib/text";
import { Flag } from "../components/bits";
import { UNVERIFIED } from "./Unverified";
import { filterUnverified } from "../lib/unverified";
import { applyQaEdits } from "../lib/qaedit";

const MAX = 8;

function Group({ title, count, more, children }: { title: string; count: number; more?: ReactNode; children: ReactNode }) {
  if (!count) return null;
  return (
    <section className="panel">
      <div className="panel-head"><h3>{title}</h3><span className="hint">{count} sonuç</span></div>
      <ul className="reqlist">{children}</ul>
      {more}
    </section>
  );
}

/** One search box over everything in the atlas: programs, schools, scholarships, answers, notes, open questions. */
export function SearchPage() {
  const [sp, setSp] = useSearchParams();
  const q = sp.get("q") ?? "";
  const { notes, qa } = useStore();
  const r = useMemo(() => {
    const words = fold(q).split(/\s+/).filter(Boolean);
    const has = (text: string) => words.every(w => fold(text).includes(w));
    if (!words.length) return null;
    return {
      programs: views.filter(v => matchesQuery(v, q)),
      professors: professorViews.filter(v => matchesProfQuery(v, q)),
      unis: data.universities.filter(u => has(`${u.name} ${u.short} ${u.city} ${u.region ?? ""}`)),
      fundings: data.fundings.flatMap(f => [
        ...(has(`${f.name} ${f.provider} ${f.summary}`) ? [{ key: f.id, to: `/burs/${f.id}`, name: f.name, sub: f.provider }] : []),
        ...f.programs.filter(p => has(`${p.name} ${p.short} ${p.partners}`)).map(p => ({ key: `${f.id}/${p.id}`, to: `/burs/${f.id}/${p.id}`, name: p.name, sub: f.name })),
      ]),
      qa: qaFilter(applyQaEdits(QA, qa), q, "", norm),
      notes: visibleNotes(notes, q, norm),
      unverified: filterUnverified(UNVERIFIED, q, false, fold),
    };
  }, [q, notes, qa]);
  const total = r ? r.programs.length + r.professors.length + r.unis.length + r.fundings.length + r.qa.length + r.notes.length + r.unverified.length : 0;

  return (
    <>
      <header className="page-head">
        <div className="eyebrow">Atlasın tamamında</div>
        <h1>Arama</h1>
        <div className="toolbar">
          <input type="search" autoFocus value={q} onChange={e => setSp(e.target.value ? { q: e.target.value } : {}, { replace: true, preventScrollReset: true })} placeholder="Program, okul, şehir, burs, soru, not…" aria-label="Atlasta ara" />
          {r && <span className="small muted push"><b className="num">{total}</b> sonuç</span>}
        </div>
      </header>
      {!r && <p className="empty">Aramak için bir şey yaz. Aksanlar önemli değil: "munih" Münih'i bulur.</p>}
      {r && !total && <p className="empty">"{q}" için sonuç yok.</p>}
      {r && (
        <div className="stack">
          <Group title="Programlar" count={r.programs.length} more={r.programs.length > MAX ? <Link className="small" to={`/programlar?q=${encodeURIComponent(q)}`}>Hepsini Programlar listesinde aç ({r.programs.length}) →</Link> : undefined}>
            {r.programs.slice(0, MAX).map(v => (
              <li key={v.key}>
                <span className="rk"><Flag c={v.country} /> {v.uni.short}</span>
                <span><Link to={`/program/${v.key}`}>{v.program.name}</Link><span className="small muted"> · {v.program.degree} · {v.uni.city}</span></span>
              </li>
            ))}
          </Group>
          <Group title="Hocalar" count={r.professors.length} more={r.professors.length > MAX ? <Link className="small" to={`/hocalar?q=${encodeURIComponent(q)}`}>Hepsini Hocalar listesinde aç ({r.professors.length}) →</Link> : undefined}>
            {r.professors.slice(0, MAX).map(v => (
              <li key={v.key}>
                <span className="rk"><Flag c={v.country} /> {v.uni.short}</span>
                <span><Link to={`/hoca/${v.key}`}>{v.prof.title} {v.prof.name}</Link><span className="small muted"> · {v.prof.department}{v.prof.lab ? ` · ${v.prof.lab}` : ""}</span></span>
              </li>
            ))}
          </Group>
          <Group title="Okullar" count={r.unis.length}>
            {r.unis.slice(0, MAX).map(u => (
              <li key={u.id}>
                <span className="rk">{u.city}</span>
                <span><Link to={`/okul/${u.id}`}>{u.name}</Link><span className="small muted"> · {u.programs.length} program</span></span>
              </li>
            ))}
          </Group>
          <Group title="Burslar" count={r.fundings.length}>
            {r.fundings.slice(0, MAX).map(f => (
              <li key={f.key}><span className="rk">{f.sub}</span><span><Link to={f.to}>{f.name}</Link></span></li>
            ))}
          </Group>
          <Group title="Soru-Cevap" count={r.qa.length}>
            {r.qa.slice(0, MAX).map(e => (
              <li key={e.id}><span className="rk">{e.topic}</span><span><Link to={`/soru-cevap?s=${e.id}`}>{qaTitle(e)}</Link><span className="small muted"> · {e.short.slice(0, 120)}{e.short.length > 120 ? "…" : ""}</span></span></li>
            ))}
          </Group>
          <Group title="Notlarım" count={r.notes.length}>
            {r.notes.slice(0, MAX).map(n => (
              <li key={n.id}><span className="rk">not</span><span><Link to={`/notlar?n=${n.id}`}>{noteTitle(n)}</Link></span></li>
            ))}
          </Group>
          <Group title="Doğrulanacaklar" count={r.unverified.length} more={<Link className="small" to={`/dogrulanacaklar?q=${encodeURIComponent(q)}`}>Doğrulanacaklar sayfasında aç →</Link>}>
            {r.unverified.slice(0, MAX).map((i, n) => (
              <li key={n}><span className="rk"><span className="pill tahmin">açık</span></span><span>{i.title}<span className="small muted"> · {i.section}</span></span></li>
            ))}
          </Group>
        </div>
      )}
    </>
  );
}
