import { Fragment, useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { countries, data, views } from "../state/data";
import { fold, TYPE_LABEL } from "../lib/text";
import { useStore } from "../state/store";
import { UA_LABEL, UA_SHORT, uniAssistSummary } from "../lib/apply";
import type { Intake, University } from "../schema";
import { Flag, StaleBadge, TermTags, UaBadge, WorldRank } from "../components/bits";

/** uni-assist sign for a German school, worked out from each program's own value. */
function SchoolUa({ u }: { u: University }) {
  const vs = views.filter(v => v.uni.id === u.id);
  const s = uniAssistSummary(vs.map(v => v.requirements.uniAssist));
  const text = s.sign === "±" ? "programa göre" : s.modes.length === 1 ? UA_SHORT[s.modes[0]] : "bilinmiyor";
  const title = vs.map(v => `${v.program.name}: ${v.requirements.uniAssist ? UA_LABEL[v.requirements.uniAssist.mode] : "bilinmiyor"}`).join("\n");
  return <UaBadge sign={s.sign} text={text} title={title} tahmin={s.tahmin} />;
}

/** The school calendar, or the programs' own calendars when the school has none (a term open anywhere counts as open). */
function schoolIntakes(u: University): Intake[] {
  if (u.intakes.length) return u.intakes;
  const all = views.filter(v => v.uni.id === u.id).flatMap(v => v.intakes);
  const open = new Set(all.filter(i => i.offered === "yes").map(i => i.term));
  return all.filter(i => i.offered === "yes" || !open.has(i.term));
}

export function UniversitiesPage() {
  const [sp, setSp] = useSearchParams();
  const c = sp.get("c") ?? "";
  const q = sp.get("q") ?? "";
  const showHidden = sp.get("gizli") === "1";
  const { hidden } = useStore();
  const set = (k: string, v: string) => {
    const n = new URLSearchParams(sp);
    if (v) n.set(k, v);
    else n.delete(k);
    setSp(n, { replace: true, preventScrollReset: true });
  };
  const list = useMemo(
    () =>
      data.universities
        .filter(u => (showHidden || !hidden.includes(`okul:${u.id}`)) && (!c || u.country === c) && (!q || fold(`${u.name} ${u.short} ${u.city} ${u.region ?? ""}`).includes(fold(q))))
        .sort((a, b) => a.city.localeCompare(b.city, "tr") || a.short.localeCompare(b.short, "tr")),
    [c, q, hidden, showHidden],
  );
  const hiddenUnis = data.universities.filter(u => hidden.includes(`okul:${u.id}`)).length;

  return (
    <>
      <header className="page-head-row">
        <div className="head-title">
          <h1>Okullar</h1>
          <span className="head-count">
            <b>{list.length}</b> / {data.universities.length} okul
            {!showHidden && hiddenUnis > 0 && <span className="muted"> · {hiddenUnis} gizli</span>}
          </span>
        </div>
      </header>

      <div className="toolbar">
        <div className="chips">
          <button type="button" className="chipbtn" aria-pressed={!c} onClick={() => set("c", "")}>Tümü <span className="n">{data.universities.length}</span></button>
          {countries.map(k => (
            <button key={k.code} type="button" className="chipbtn" aria-pressed={c === k.code} onClick={() => set("c", k.code)}>
              <Flag c={k} /> {k.name} <span className="n">{data.universities.filter(u => u.country === k.code).length}</span>
            </button>
          ))}
        </div>
        <input type="search" placeholder="Okul veya şehir ara…" value={q} onChange={e => set("q", e.target.value)} className="push" aria-label="Okul ara" />
        {hiddenUnis > 0 && <label className="check"><input type="checkbox" checked={showHidden} onChange={e => set("gizli", e.target.checked ? "1" : "")} /> Gizlediklerimi de göster ({hiddenUnis})</label>}
      </div>

      {countries.filter(k => list.some(u => u.country === k.code)).map(k => {
        const inC = list.filter(u => u.country === k.code);
        const de = k.code === "de";
        return (
          <section key={k.code} className="country-group">
            <div className="city-title"><h3><Flag c={k} /> {k.name}</h3><span className="eyebrow">{inC.length} okul</span></div>
            {de && (
              <p className="hint">
                <b>uni-assist</b>: <b>+</b> başvuruda uni-assist adımı var (tam başvuru ya da VPD), <b>−</b> doğrudan okula başvuruluyor, <b>±</b> okulun programlarına göre değişiyor. Değerler Türkiye'de alınmış bir lisans diploması içindir; ayrıntı program sayfasında.
              </p>
            )}
            <ul className="unilist">
              {inC.map(u => {
                const metaParts = [
                  <span key="t">{TYPE_LABEL[u.type]}</span>,
                  <span key="p" className="num">{u.programs.length} program</span>,
                  u.rankings.theWorld ? <WorldRank key="the" r={u.rankings.theWorld} /> : null,
                  u.rankings.yok ? <span key="yok" className="num">YÖK {u.rankings.yok}</span> : null,
                  u.rankings.theCs ? <span key="cs" className="num">THE CS {u.rankings.theCs.rank}</span> : null,
                ].filter(Boolean);
                return (
                  <li key={u.id}>
                    <Link to={`/okul/${u.id}`} className="unirow">
                      <span className="u-name">
                        <b>{u.short}</b>
                        <span className="sub">{u.name}</span>
                      </span>
                      <span className="u-city">{u.city}{u.region && u.region !== u.city && k.code !== "tr" ? <span className="sub">{u.region}</span> : null}</span>
                      <span className="u-meta">
                        {metaParts.map((part, i) => (
                          <Fragment key={i}>
                            {i > 0 && <span className="sep" aria-hidden="true">·</span>}
                            {part}
                          </Fragment>
                        ))}
                      </span>
                      <span className="u-terms"><TermTags intakes={schoolIntakes(u)} labels={k.terms} /></span>
                      {de && <span className="u-ua"><SchoolUa u={u} /></span>}
                      <span className="u-stale"><StaleBadge verifiedAt={u.verifiedAt} /></span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}
      {!list.length && <div className="empty">Eşleşen okul yok.</div>}
    </>
  );
}
