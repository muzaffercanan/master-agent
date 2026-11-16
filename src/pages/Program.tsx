import { useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { data, profsByUni, viewByKey } from "../state/data";
import { MAX_COMPARE, useStore } from "../state/store";
import { checkRequirements, isProfileEmpty } from "../lib/eligibility";
import { yearlyCost } from "../lib/cost";
import { LANG_LABEL, LEVEL_LABEL, locative } from "../lib/text";
import { fmt } from "../lib/dates";
import { buildCalendar } from "../lib/calendar";
import { buildIcs, downloadText } from "../lib/ics";
import { CostBox, IntakeList, RequirementList, ScholarshipList } from "../components/details";
import { EligBadge, ExtLinks, Flag, StaleBadge, StarButton } from "../components/bits";
import { NotFound } from "./NotFound";
import { programHref } from "../lib/programs";
import { LinkedNotes } from "./Notes";

export function ProgramPage() {
  const { uni, prog } = useParams();
  const v = viewByKey.get(`${uni}/${prog}`);
  const { profile, shortlist, toggleShortlist, compare, toggleCompare, tracker, setTrack, hidden, toggleHidden } = useStore();
  const [trackMsg, setTrackMsg] = useState(false);
  if (!v) return <NotFound what="Program" />;
  // joint masters live on the scholarship pages
  if (v.funded) return <Navigate to={programHref(v)} replace />;
  const check = checkRequirements(v.requirements, profile, v.country);
  const cost = yearlyCost(v, data.fx, profile.nonEU);
  const p = v.program;
  // this program's own rounds as calendar events (same builder as the Takvim page)
  const events = buildCalendar([v], [], [], profile.nonEU).filter(e => e.kind === "application");
  const dated = events.length > 0;
  const exportIcs = () =>
    downloadText(
      `${v.uni.id}-${p.id}.ics`,
      buildIcs(events.map(e => ({ uid: e.uid, start: e.s, end: e.e, title: `${e.k === "tahmin" ? "[tahmin] " : ""}${e.t}`, description: e.d, url: typeof window !== "undefined" ? window.location.href : undefined, alarmDays: [14, 3] }))),
    );
  const allSources = [...p.sources, ...v.uni.sources, ...(v.requirements.uniAssist?.source ? [{ label: "uni-assist üye listesi", url: v.requirements.uniAssist.source }] : [])];
  const pickSources = (re: RegExp) => allSources.filter(s => re.test(`${s.label} ${s.url}`));
  const reqSources = pickSources(/kabul|şart|dil|english|admission|requirement|uni-assist|başvuru|application|fpso|ordnung/i);
  const dateSources = pickSources(/tarih|son gün|takvim|deadline|date|çağrı|call|enrol|başvuru/i);
  const costSources = pickSources(/ücret|harç|burs|tuition|fee|beitrag|cost|scholarship|funding/i);

  return (
    <>
      <div className="page-head">
        <nav className="crumbs" aria-label="Konum">
          <Link to="/programlar">Programlar</Link>›<Link to={`/ulke/${v.country.code}`}><Flag c={v.country} /> {v.country.name}</Link>›<Link to={`/okul/${v.uni.id}`}>{v.uni.short}</Link>
        </nav>
        <h1>{p.name}</h1>
        <p className="lede">{v.uni.name} · {v.uni.city}{v.uni.region ? `, ${v.uni.region}` : ""}</p>
        <div className="btnrow">
          <span className="chip">{p.degree}</span>
          {p.levels.map(l => <span key={l} className="chip">{LEVEL_LABEL[l]}</span>)}
          {p.languages.map(l => <span key={l} className="chip">{LANG_LABEL[l]}</span>)}
          {p.ects && <span className="chip">{p.ects} ECTS</span>}
          {p.durationSemesters && <span className="chip">{p.durationSemesters} dönem</span>}
          <StaleBadge verifiedAt={p.verifiedAt ?? v.uni.verifiedAt} />
        </div>
        <div className="btnrow" style={{ marginTop: 6 }}>
          <StarButton on={shortlist.includes(v.key)} onClick={() => toggleShortlist(v.key)} />
          <button type="button" className={`btn${compare.includes(v.key) ? " on" : ""}`} onClick={() => toggleCompare(v.key)} disabled={!compare.includes(v.key) && compare.length >= MAX_COMPARE}>
            {compare.includes(v.key) ? "Karşılaştırmadan çıkar" : "Karşılaştırmaya ekle"}
          </button>
          {tracker[v.key] ? (
            <Link className="btn on" to="/takip" role="status">{trackMsg ? "✓ Takibe alındı · " : "Takipte: "}{tracker[v.key].status}</Link>
          ) : (
            <button type="button" className="btn" onClick={() => { setTrack(v.key, { status: "araştırılıyor" }); setTrackMsg(true); setTimeout(() => setTrackMsg(false), 2400); }}>Takibe al</button>
          )}
          <button type="button" className="btn" onClick={exportIcs} disabled={!dated} title="Bu programın başvuru tarihlerini takvim dosyası olarak indir">Tarihleri takvime aktar</button>
          <button type="button" className={`btn${hidden.includes(v.key) ? " on" : ""}`} onClick={() => toggleHidden(v.key)} title="Gizlenen program listelerde ve Bugün sayfasında çıkmaz">{hidden.includes(v.key) ? "Gizlendi · geri al" : "Listelerden gizle"}</button>
        </div>
      </div>

      <div className="detail">
        <div style={{ display: "grid", gap: 16 }}>
          <div className="panel">
            <div className="panel-head">
              <h3>Başvuru şartları</h3>
              <EligBadge s={check.overall} unchecked={check.unchecked} />
            </div>
            <RequirementList req={v.requirements} check={check} unverified={p.unverified} />
            {check.unchecked.length > 0 && <p className="hint">Profilinle karşılaştırılamayan şartlar (kayıtta yalnızca metin olarak var): {check.unchecked.join(", ")}. Bunlara kendin bak.</p>}
            {isProfileEmpty(profile) && <p className="hint">Uygunluk için <Link to="/profil">profilini</Link> doldur.</p>}
            {reqSources.length > 0 && <div className="small muted" style={{ borderTop: "1px solid var(--line)", paddingTop: 6 }}>Kaynak: {reqSources.map((s, i) => <span key={s.url}>{i > 0 && " · "}<a href={s.url} target="_blank" rel="noopener noreferrer">{s.label} ↗</a></span>)}</div>}
          </div>
          <div className="panel">
            <h3>Dönemler ve tarihler</h3>
            <IntakeList intakes={v.intakes} country={v.country} />
            {!p.intakes && v.uni.intakes.length > 0 && <p className="hint">Tarihler okulun enstitü genelindeki takviminden.</p>}
            {dateSources.length > 0 && <div className="small muted" style={{ borderTop: "1px solid var(--line)", paddingTop: 6 }}>Kaynak: {dateSources.map((s, i) => <span key={s.url}>{i > 0 && " · "}<a href={s.url} target="_blank" rel="noopener noreferrer">{s.label} ↗</a></span>)}</div>}
          </div>
          {(p.notes || p.quota) && (
            <div className="panel">
              <h3>Notlar</h3>
              {p.quota && <p><b>Kontenjan:</b> {p.quota}</p>}
              {p.notes && <p>{p.notes}</p>}
            </div>
          )}
        </div>
        <div style={{ display: "grid", gap: 16 }}>
          <div className="panel">
            <h3>Ücret {profile.nonEU ? "(AB dışı başvuran)" : "(AB vatandaşı)"}</h3>
            <CostBox cost={cost} note={v.costs?.note} raw={v.costs} />
            {costSources.length > 0 && <div className="small muted" style={{ borderTop: "1px solid var(--line)", paddingTop: 6 }}>Kaynak: {costSources.map((s, i) => <span key={s.url}>{i > 0 && " · "}<a href={s.url} target="_blank" rel="noopener noreferrer">{s.label} ↗</a></span>)}</div>}
          </div>
          <div className="panel">
            <h3>Burslar</h3>
            <ScholarshipList items={v.scholarships} />
            {v.nationalScholarships.length > 0 && (
              <>
                <span className="eyebrow" style={{ color: "var(--muted)" }}>Ulusal burslar ({v.country.name})</span>
                <ScholarshipList items={v.nationalScholarships} />
              </>
            )}
            <Link className="small" to={`/burslar?host=${v.country.code}&tr=1`}>{locative(v.country.name)} geçerli bütün burslar →</Link>
          </div>
          {(() => {
            const profs = (profsByUni.get(v.uni.id) ?? []).filter(pv => pv.linkedPrograms.some(p => p.id === v.program.id));
            return profs.length > 0 && (
              <div className="panel">
                <h3>İlgili hocalar</h3>
                <ul className="people">
                  {profs.map(pv => (
                    <li key={pv.key}>
                      <Link to={`/hoca/${pv.key}`}>{pv.prof.title} {pv.prof.name}</Link>
                      {pv.prof.lab && <span className="muted"> · {pv.prof.lab}</span>}
                    </li>
                  ))}
                </ul>
                <p className="small"><Link to={`/hocalar?uni=${v.uni.id}&prog=${encodeURIComponent(v.key)}`}>Hocalarda aç ({profs.length}) →</Link></p>
              </div>
            );
          })()}
          <LinkedNotes link={v.key} />
          <div className="panel">
            <h3>Bağlantılar</h3>
            <ExtLinks links={[...p.links, ...p.sources, ...v.uni.links]} />
            <p className="hint">Son doğrulama: {fmt(p.verifiedAt ?? v.uni.verifiedAt)}{p.verifiedAt ? " (bu program)" : " (okul kaydı)"}</p>
          </div>
        </div>
      </div>
    </>
  );
}
