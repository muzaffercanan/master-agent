import { Link, Navigate, useParams } from "react-router-dom";
import { data, profsByUni, viewByKey } from "../state/data";
import { useStore } from "../state/store";
import { checkRequirements, isProfileEmpty } from "../lib/eligibility";
import { yearlyCost } from "../lib/cost";
import { LANG_LABEL, LEVEL_LABEL, locative } from "../lib/text";
import { fmt, today } from "../lib/dates";
import { buildCalendar } from "../lib/calendar";
import { buildIcs, downloadText } from "../lib/ics";
import { UA_LABEL } from "../lib/apply";
import { fmtAmount } from "../lib/money";
import { nextDeadline, pickProgramSources, programHref } from "../lib/programs";
import { CostBox, IntakeList, NoteText, RequirementList, ScholarshipList } from "../components/details";
import { Countdown, EligBadge, ExtLinks, Flag, StaleBadge } from "../components/bits";
import { ApplyButtons, ProgramActions } from "../components/ProgramActions";
import { NotFound } from "./NotFound";
import { LinkedNotes } from "./Notes";

export function ProgramPage() {
  const { uni, prog } = useParams();
  const v = viewByKey.get(`${uni}/${prog}`);
  const { profile, hidden, toggleHidden } = useStore();
  if (!v) return <NotFound what="Program" />;
  // joint masters live on the scholarship pages
  if (v.funded) return <Navigate to={programHref(v)} replace />;
  const T = today();
  const check = checkRequirements(v.requirements, profile, v.country);
  const cost = yearlyCost(v, data.fx, profile.nonEU);
  const next = nextDeadline(v.intakes, T, profile.nonEU);
  const p = v.program;
  // this program's own rounds as calendar events (same builder as the Takvim page)
  const events = buildCalendar([v], [], [], profile.nonEU).filter(e => e.kind === "application");
  const dated = events.length > 0;
  const exportIcs = () =>
    downloadText(
      `${v.uni.id}-${p.id}.ics`,
      buildIcs(events.map(e => ({ uid: e.uid, start: e.s, end: e.e, title: `${e.k === "tahmin" ? "[tahmin] " : ""}${e.t}`, description: e.d, url: typeof window !== "undefined" ? window.location.href : undefined, alarmDays: [14, 3] }))),
    );
  const { req: reqSources, date: dateSources, cost: costSources, all: allLinks } = pickProgramSources(v);
  const { documents = [], ...reqWithoutDocs } = v.requirements;
  const docsUnverified = p.unverified.some(u => /documents|belge/i.test(u));
  const profs = (profsByUni.get(v.uni.id) ?? []).filter(pv => pv.linkedPrograms.some(lp => lp.id === v.program.id));

  return (
    <>
      <header className="page-head">
        <nav className="crumbs" aria-label="Konum">
          <Link to="/programlar">Programlar</Link>›<Link to={`/ulke/${v.country.code}`}><Flag c={v.country} /> {v.country.name}</Link>›<Link to={`/okul/${v.uni.id}`}>{v.uni.short}</Link>
        </nav>
        <div className="head-title">
          <h1>{p.name}</h1>
          <StaleBadge verifiedAt={p.verifiedAt ?? v.uni.verifiedAt} />
        </div>
        <p className="head-meta-line">
          <span>{v.uni.name} · {v.uni.city}{v.uni.region ? `, ${v.uni.region}` : ""}</span>
          <span>· {p.degree}</span>
          <span>· {p.levels.map(l => LEVEL_LABEL[l]).join(", ")}</span>
          <span>· {p.languages.map(l => LANG_LABEL[l]).join(", ")}</span>
          {p.ects && <span>· {p.ects} ECTS</span>}
          {p.durationSemesters && <span>· {p.durationSemesters} dönem</span>}
        </p>
        <div className="btnrow">
          <ApplyButtons req={v.requirements} />
          <ProgramActions k={v.key} />
          <button type="button" className="btn" onClick={exportIcs} disabled={!dated} title="Bu programın başvuru tarihlerini takvim dosyası olarak indir">Tarihleri takvime aktar</button>
          <button type="button" className={`btn${hidden.includes(v.key) ? " on" : ""}`} onClick={() => toggleHidden(v.key)} title="Gizlenen program listelerde ve Bugün sayfasında çıkmaz">{hidden.includes(v.key) ? "Gizlendi · geri al" : "Listelerden gizle"}</button>
        </div>
      </header>

      <div className="dstrip" aria-label="Özet karar bilgileri">
        <div className="dstrip-cell">
          <span className="dstrip-k">Uygunluk</span>
          <span className="dstrip-v"><EligBadge s={check.overall} unchecked={check.unchecked} /></span>
          <span className="dstrip-sub">
            {check.unchecked.length > 0 ? `${check.unchecked.length} şart metin kontrolü` : isProfileEmpty(profile) ? "Profil girilmedi" : "Profilinle karşılaştırıldı"}
          </span>
        </div>
        <div className="dstrip-cell">
          <span className="dstrip-k">Sonraki tarih</span>
          <span className="dstrip-v">{next ? `${next.kind === "deadline" ? "Son gün" : "Açılış"} ${fmt(next.date)}` : "Tarih yok"}</span>
          <span className="dstrip-sub">
            {next ? (
              <>
                <Countdown s={next.kind === "open" ? next.date : next.round.open} e={next.kind === "deadline" ? next.date : undefined} />
                {next.intake.status === "tahmin" && " · tahmin"}
              </>
            ) : "Yaklaşan açık pencere yok"}
          </span>
        </div>
        <div className="dstrip-cell">
          <span className="dstrip-k">Yıllık maliyet</span>
          <span className="dstrip-v">
            {cost.free ? "Ücretsiz" : cost.eurPerYear != null ? `${fmtAmount(Math.round(cost.eurPerYear), "EUR")}/yıl` : v.costs?.tuition.kind === "varies" ? "Değişken" : "Bilinmiyor"}
          </span>
          <span className="dstrip-sub">
            {profile.nonEU ? "AB dışı başvuran" : "AB vatandaşı"}
            {cost.hasRegionalFee ? " · bölgesel dahil" : ""}
          </span>
        </div>
        <div className="dstrip-cell">
          <span className="dstrip-k">Başvuru yolu</span>
          <span className="dstrip-v">
            {v.requirements.uniAssist ? UA_LABEL[v.requirements.uniAssist.mode] : v.requirements.portal ?? "Doğrudan / bilgi yok"}
          </span>
          <span className="dstrip-sub">
            {v.requirements.uniAssist?.status === "tahmin" ? "uni-assist durumu tahmin" : v.scholarships.length > 0 ? `${v.scholarships.length} burs kaydı` : "Okul / bölüm portalı"}
          </span>
        </div>
      </div>

      <div className="detail">
        <div className="stack">
          <div className="panel">
            <div className="panel-head">
              <h3>Başvuru şartları</h3>
              <EligBadge s={check.overall} unchecked={check.unchecked} />
            </div>
            <RequirementList req={reqWithoutDocs} check={check} unverified={p.unverified} country={v.country.code} fixed hideDocuments />
            {check.unchecked.length > 0 && <p className="hint">Profilinle karşılaştırılamayan şartlar (kayıtta yalnızca metin olarak var): {check.unchecked.join(", ")}. Bunlara kendin bak.</p>}
            {isProfileEmpty(profile) && <p className="hint">Uygunluk için <Link to="/profil">profilini</Link> doldur.</p>}
            {reqSources.length > 0 && <div className="panel-foot">Kaynak: {reqSources.map((s, i) => <span key={s.url}>{i > 0 && " · "}<a href={s.url} target="_blank" rel="noopener noreferrer">{s.label} ↗</a></span>)}</div>}
          </div>
          <div className="panel">
            <div className="panel-head">
              <h3>İstenen belgeler</h3>
              {docsUnverified && <span className="pill tahmin" title="Resmi kaynaktan henüz doğrulanmadı">doğrulanmadı</span>}
            </div>
            {documents.length > 0 ? (
              <ul className="steps">{documents.map((d, i) => <li key={i}>{d}</li>)}</ul>
            ) : (
              <p className="muted small">Belge listesi henüz kayıtlı değil.</p>
            )}
          </div>
          <div className="panel">
            <h3>Dönemler ve tarihler</h3>
            <IntakeList intakes={v.intakes} country={v.country} />
            {!p.intakes && v.uni.intakes.length > 0 && <p className="hint">Tarihler okulun enstitü genelindeki takviminden.</p>}
            {dateSources.length > 0 && <div className="panel-foot">Kaynak: {dateSources.map((s, i) => <span key={s.url}>{i > 0 && " · "}<a href={s.url} target="_blank" rel="noopener noreferrer">{s.label} ↗</a></span>)}</div>}
          </div>
          {(p.notes || p.quota) && (
            <div className="panel">
              <h3>Notlar</h3>
              {p.quota && <p><b>Kontenjan:</b> {p.quota}</p>}
              <NoteText text={p.notes} className="req-main" />
            </div>
          )}
        </div>
        <div className="stack">
          <div className="panel">
            <h3>Ücret {profile.nonEU ? "(AB dışı başvuran)" : "(AB vatandaşı)"}</h3>
            <CostBox cost={cost} note={v.costs?.note} raw={v.costs} />
            {costSources.length > 0 && <div className="panel-foot">Kaynak: {costSources.map((s, i) => <span key={s.url}>{i > 0 && " · "}<a href={s.url} target="_blank" rel="noopener noreferrer">{s.label} ↗</a></span>)}</div>}
          </div>
          <div className="panel">
            <h3>Burslar</h3>
            <ScholarshipList items={v.scholarships} />
            {v.nationalScholarships.length > 0 && (
              <>
                <span className="eyebrow">Ulusal burslar ({v.country.name})</span>
                <ScholarshipList items={v.nationalScholarships} />
              </>
            )}
            <Link className="small" to={`/burslar?host=${v.country.code}&tr=1`}>{locative(v.country.name)} geçerli bütün burslar →</Link>
          </div>
          {profs.length > 0 && (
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
          )}
          <LinkedNotes link={v.key} />
          <div className="panel">
            <h3>Bağlantılar</h3>
            <ExtLinks links={allLinks} />
            <p className="hint">Son doğrulama: {fmt(p.verifiedAt ?? v.uni.verifiedAt)}{p.verifiedAt ? " (bu program)" : " (okul kaydı)"}</p>
          </div>
        </div>
      </div>
    </>
  );
}
