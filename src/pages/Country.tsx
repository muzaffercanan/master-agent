import { Link, useParams } from "react-router-dom";
import { countries, countryByCode, data } from "../state/data";
import { useStore } from "../state/store";
import { bavarian } from "../lib/eligibility";
import { fmt } from "../lib/dates";
import { ExtLinks, Flag, MoneyText, StaleBadge, StatusPill } from "../components/bits";
import { ScholarshipList } from "../components/details";
import { Timeline } from "../components/Timeline";
import { TurkeyGuide } from "../content/TurkeyGuide";
import { GermanyGuide } from "../content/GermanyGuide";
import { NotFound } from "./NotFound";
import { fmtMoney } from "../lib/money";
import { hostsOf } from "../lib/scholarships";
import { locative } from "../lib/text";
import { LinkedNotes } from "./Notes";

/** scholarships open to Turkish citizens that can be used for study in the country */
const fundingsIn = (code: string) => data.fundings.filter(f => f.turkish !== "no" && hostsOf(f).includes(code)).length;

export function CountriesPage() {
  return (
    <>
      <header className="page-head-row">
        <div className="head-title">
          <h1>Ülkeler</h1>
          <span className="head-count"><b>{countries.length}</b> ülke rehberi</span>
        </div>
        <span className="hint">Dönem sistemi, ücret kuralları, bölgesel ücretler ve not dönüşümü</span>
      </header>
      <div className="cards">
        {countries.map(c => {
          const unis = data.universities.filter(u => u.country === c.code);
          return (
            <Link key={c.code} to={`/ulke/${c.code}`} className="card">
              <h3><Flag c={c} /> {c.name}</h3>
              <span className="big">{unis.reduce((a, u) => a + u.programs.length, 0)}</span>
              <span className="small muted">program · {unis.length} okul</span>
              <p className="small">{c.summary}</p>
            </Link>
          );
        })}
      </div>
    </>
  );
}

export function CountryPage() {
  const { code } = useParams();
  const c = code ? countryByCode.get(code) : undefined;
  const { profile } = useStore();
  if (!c) return <NotFound what="Ülke" />;
  const unis = data.universities.filter(u => u.country === c.code);
  const gc = c.gpaConversion;

  return (
    <>
      <header className="page-head">
        <nav className="crumbs"><Link to="/ulkeler">Ülkeler</Link></nav>
        <div className="head-title">
          <h1><Flag c={c} /> {c.name}</h1>
          <StaleBadge verifiedAt={c.verifiedAt} />
        </div>
        <p className="lede">{c.summary}</p>
        <div className="btnrow">
          <Link className="btn primary" to={`/programlar?country=${c.code}`}>{unis.reduce((a, u) => a + u.programs.length, 0)} programı listele</Link>
          <Link className="btn" to={`/okullar?c=${c.code}`}>{unis.length} okul</Link>
        </div>
      </header>

      <div className="detail">
        <div className="stack">
          {c.facts.length > 0 && (
            <div className="panel">
              <h3>Temel bilgiler</h3>
              <dl className="kvgrid">
                {c.facts.map(f => (
                  <div key={f.label} style={{ display: "contents" }}>
                    <dt>{f.label}</dt>
                    <dd>{f.value} {f.status === "tahmin" && <StatusPill k="tahmin" />}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
          {c.timeline.length > 0 && (
            <div className="panel">
              <h3>Takvim</h3>
              <Timeline events={c.timeline.map(e => ({ ...e, country: c }))} compact />
            </div>
          )}
        </div>
        <div className="stack">
          <div className="panel">
            <h3>Dönemler</h3>
            <dl className="kvgrid">
              {Object.entries(c.terms).map(([k, t]) => (
                <div key={k} style={{ display: "contents" }}>
                  <dt>{t.name}</dt>
                  <dd>{locative(t.starts)} başlar</dd>
                </div>
              ))}
            </dl>
          </div>
          {gc && (
            <div className="panel">
              <h3>Not dönüşümü <StatusPill k={gc.status} /></h3>
              <p className="small">Bavyera formülü: not = 1 + 3 × ({gc.nMax} − GNO) / ({gc.nMax} − {gc.nMin})</p>
              {profile.gpa != null && profile.gpaScale === 4 ? (
                <p>Senin GNO'n <b className="num">{profile.gpa.toFixed(2)}</b> → <b className="num">{bavarian(profile.gpa, gc.nMax, gc.nMin).toFixed(2)}</b> (1.0 en iyi, 4.0 geçer)</p>
              ) : (
                <p className="hint">Kendi notunu görmek için <Link to="/profil">profiline</Link> GNO gir.</p>
              )}
              <p className="small muted">{gc.note}</p>
            </div>
          )}
          {c.regionalFees.length > 0 && (
            <div className="panel">
              <h3>Bölgesel / eyalet ücretleri</h3>
              {c.regionalFees.map(r => (
                <div key={r.region} className="small">
                  <b>{r.region}</b>: <MoneyText m={r.fee} /> {r.appliesTo === "non-eu" ? "(AB dışı öğrenciler)" : ""} <StatusPill k={r.status} />
                  {r.note && <div className="muted">{r.note}</div>}
                </div>
              ))}
            </div>
          )}
          <div className="panel">
            <h3>Ulusal burslar</h3>
            <ScholarshipList items={c.scholarships} />
            <Link className="small" to={`/burslar?host=${c.code}&tr=1`}>{locative(c.name)} geçerli bütün burslar ({fundingsIn(c.code)}) →</Link>
          </div>
          {c.proofOfFunds && (
            <div className="panel">
              <h3>Geçim kanıtı (vize) <span className={`pill ${c.proofOfFunds.kind === "blocked-account" ? "bad" : "ok"}`}>{c.proofOfFunds.kind === "blocked-account" ? "Bloke hesap zorunlu" : "Bloke hesap yok"}</span></h3>
              <p className="small">{c.proofOfFunds.amounts.map(a => `${a.label}: ${fmtMoney(a.money)}`).join(" · ")}</p>
              <Link className="small" to="/burslar/bloke-hesap">Kabul edilen kanıtlar ve yerine geçen burslar →</Link>
            </div>
          )}
          <LinkedNotes link={`ulke:${c.code}`} />
          {c.sources.length > 0 && (
            <div className="panel">
              <h3>Kaynaklar</h3>
              <ExtLinks links={c.sources} />
              <p className="hint">Son doğrulama: {fmt(c.verifiedAt)}</p>
            </div>
          )}
        </div>
      </div>
      {(c.code === "tr" || c.code === "de") && (
        <div className="guide-prose">
          {c.code === "tr" && <TurkeyGuide />}
          {c.code === "de" && <GermanyGuide />}
        </div>
      )}
    </>
  );
}
