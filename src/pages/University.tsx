import { useMemo } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { countryByCode, data, profsByUni, uniById, views } from "../state/data";
import { PROF_TOPIC_LABEL } from "../lib/text";
import { useStore } from "../state/store";
import { derive } from "../lib/filters";
import { today, fmt } from "../lib/dates";
import { TYPE_LABEL, LANG_LABEL } from "../lib/text";
import { IntakeList, RequirementList, ScholarshipList } from "../components/details";
import { ExtLinks, Flag, StaleBadge, WorldRank } from "../components/bits";
import { ProgramRow } from "../components/ProgramRow";
import { NotFound } from "./NotFound";
import { schoolHref } from "../lib/programs";
import { LinkedNotes } from "./Notes";

export function UniversityPage() {
  const { id } = useParams();
  const uni = id ? uniById.get(id) : undefined;
  const { profile, hidden, toggleHidden } = useStore();
  const T = useMemo(today, []);
  const rows = useMemo(() => derive(views.filter(v => v.uni.id === id), { profile, fx: data.fx, T }), [id, profile, T]);
  if (!uni) {
    // the stand-in school of the joint masters is the scheme's page
    const em = views.find(v => v.funded && v.uni.id === id);
    return em ? <Navigate to={schoolHref(em)} replace /> : <NotFound what="Okul" />;
  }
  const country = countryByCode.get(uni.country)!;

  return (
    <>
      <div className="page-head">
        <nav className="crumbs" aria-label="Konum">
          <Link to="/okullar">Okullar</Link>›<Link to={`/ulke/${country.code}`}><Flag c={country} /> {country.name}</Link>›<span>{uni.city}</span>
        </nav>
        <h1>{uni.name}</h1>
        <div className="btnrow">
          <span className="chip">{uni.city}{uni.region ? `, ${uni.region}` : ""}</span>
          <span className="chip">{TYPE_LABEL[uni.type]}</span>
          {uni.languages.map(l => <span key={l} className="chip">{LANG_LABEL[l]}</span>)}
          <WorldRank r={uni.rankings.theWorld} />
          {uni.rankings.note && <span className="pill na">{uni.rankings.note}</span>}
          {uni.rankings.yok && <span className="pill kesin">YÖK {uni.rankings.yok}</span>}
          {uni.rankings.csrankings && <span className="pill na">{uni.rankings.csrankings}</span>}
          {uni.rankings.qs && <span className="pill na">QS {uni.rankings.qs}</span>}
          {uni.rankings.theCs && <span className="pill na">THE CS {uni.rankings.theCs.year}: {uni.rankings.theCs.rank}</span>}
          <StaleBadge verifiedAt={uni.verifiedAt} />
        </div>
        <div className="btnrow" style={{ marginTop: 6 }}>
          <button type="button" className={`btn${hidden.includes(`okul:${uni.id}`) ? " on" : ""}`} onClick={() => toggleHidden(`okul:${uni.id}`)} title="Gizlenen okulun programları listelerde ve Bugün sayfasında çıkmaz">
            {hidden.includes(`okul:${uni.id}`) ? "Okul gizlendi · geri al" : "Bu okulu listelerden gizle"}
          </button>
        </div>
      </div>

      <div className="detail">
        <div style={{ display: "grid", gap: 16 }}>
          <div className="panel">
            <h3>Programlar ({uni.programs.length})</h3>
            <div className="plist">{rows.map(d => <ProgramRow key={d.view.key} d={d} />)}</div>
          </div>
        </div>
        <div style={{ display: "grid", gap: 16 }}>
          <div className="panel">
            <h3>Okul geneli takvim</h3>
            <IntakeList intakes={uni.intakes} country={country} />
          </div>
          {(uni.admissionsSummary || uni.requirements) && (
            <div className="panel">
              <h3>Genel şartlar</h3>
              {uni.requirements && <RequirementList req={uni.requirements} />}
              {uni.admissionsSummary && <p className="small">{uni.admissionsSummary}</p>}
            </div>
          )}
          <div className="panel">
            <h3>Ücret ve burs</h3>
            {uni.fundingSummary && <p className="small">{uni.fundingSummary}</p>}
            <ScholarshipList items={uni.scholarships} />
          </div>
          {(profsByUni.get(uni.id)?.length ?? 0) > 0 && (
            <div className="panel">
              <h3>Çalışılabilecek hocalar</h3>
              <ul className="people">
                {profsByUni.get(uni.id)!.map(pv => (
                  <li key={pv.key}>
                    <Link to={`/hoca/${pv.key}`}>{pv.prof.title} {pv.prof.name}</Link>
                    <span className="muted"> · {pv.prof.topics.slice(0, 2).map(t => PROF_TOPIC_LABEL[t] ?? t).join(", ")}</span>
                  </li>
                ))}
              </ul>
              <p className="small"><Link to={`/hocalar?uni=${uni.id}`}>Hocalar sekmesinde aç ({profsByUni.get(uni.id)!.length}) →</Link></p>
            </div>
          )}
          {uni.people.length > 0 && (
            <div className="panel">
              <h3>Öne çıkan araştırmacılar</h3>
              <ul className="people">{uni.people.map(p => <li key={p}>{p}</li>)}</ul>
              <p className="hint">CSRankings verisi ve bölüm sayfalarından. Başvurmadan önce hâlâ bölümde olduklarını kontrol et.</p>
            </div>
          )}
          <LinkedNotes link={`okul:${uni.id}`} />
          <div className="panel">
            <h3>Resmi sayfalar</h3>
            <ExtLinks links={[...uni.links, ...uni.sources]} />
            <p className="hint">Son doğrulama: {fmt(uni.verifiedAt)}</p>
          </div>
        </div>
      </div>
    </>
  );
}
