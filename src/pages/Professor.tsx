import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { data, profByKey, viewByKey } from "../state/data";
import { useStore } from "../state/store";
import { checkRequirements } from "../lib/eligibility";
import { nextDeadline } from "../lib/programs";
import { fmt, today } from "../lib/dates";
import { PROF_TOPIC_LABEL } from "../lib/text";
import { EligBadge, ExtLinks, Flag, StaleBadge, StatusPill, WorldRank } from "../components/bits";
import { NotFound } from "./NotFound";
import { LinkedNotes } from "./Notes";

export function ProfessorPage() {
  const { uni, id } = useParams();
  const v = profByKey.get(`${uni}/${id}`);
  const { profile } = useStore();
  const [copied, setCopied] = useState(false);
  const T = useMemo(today, []);
  if (!v) return <NotFound what="Hoca" />;
  const { prof: p, country, linkedPrograms } = v;

  const copyEmail = async () => {
    if (!p.email) return;
    try {
      await navigator.clipboard.writeText(p.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard permission unavailable */
    }
  };

  return (
    <>
      <header className="page-head">
        <nav className="crumbs" aria-label="Konum">
          <Link to="/hocalar">Hocalar</Link>›<Link to={`/ulke/${country.code}`}><Flag c={country} /> {country.name}</Link>›<Link to={`/okul/${v.uni.id}`}>{v.uni.short}</Link>
        </nav>
        <div className="head-title">
          <h1>{p.title} {p.name}</h1>
          {p.status === "tahmin" && <StatusPill k="tahmin" />}
          <StaleBadge verifiedAt={v.verifiedAt} />
        </div>
        <p className="head-meta-line">
          <span>{v.uni.name} · {p.department}{p.lab ? ` · ${p.lab}` : ""}</span>
          {p.fields.length > 0 && <span>· {p.fields.map(f => data.fields[f]?.n.split(" / ")[0].split(":")[0] ?? f).join(", ")}</span>}
        </p>
        <div className="btnrow">
          {p.email ? (
            <>
              <button type="button" className={`btn primary${copied ? " on" : ""}`} onClick={copyEmail}>
                {copied ? `Kopyalandı ✓ (${p.email})` : `E-postayı kopyala: ${p.email}`}
              </button>
              <a className="btn" href={`mailto:${p.email}`}>Mail uygulamasında aç ↗</a>
            </>
          ) : (
            <span className="small muted">{p.emailNote ?? "Doğrudan e-posta adresi resmi sayfada yayımlanmamış"}</span>
          )}
          <Link className="btn" to={`/hocalar?uni=${v.uni.id}`}>{v.uni.short} hocaları</Link>
        </div>
      </header>

      <div className="dstrip" aria-label="Özet bilgiler">
        <div className="dstrip-cell">
          <span className="dstrip-k">Kurum &amp; Sıra</span>
          <span className="dstrip-v"><Flag c={country} /> {v.uni.short}</span>
          <span className="dstrip-sub">
            {v.uni.city}{v.uni.rankings.theWorld ? <> <WorldRank r={v.uni.rankings.theWorld} /></> : null}
          </span>
        </div>
        <div className="dstrip-cell">
          <span className="dstrip-k">Alt uzmanlıklar</span>
          <span className="dstrip-v">{p.topics.map(t => PROF_TOPIC_LABEL[t] ?? t).join(" · ") || "—"}</span>
          <span className="dstrip-sub">{p.keywords.slice(0, 3).join(", ") || "Anahtar kelime yok"}</span>
        </div>
        <div className="dstrip-cell">
          <span className="dstrip-k">İlgili programlar</span>
          <span className="dstrip-v">{linkedPrograms.length ? `${linkedPrograms.length} program` : "Doğrudan eşleşme yok"}</span>
          <span className="dstrip-sub">{linkedPrograms.slice(0, 2).map(x => x.name).join(", ") || "Okul programlarına bak"}</span>
        </div>
        <div className="dstrip-cell">
          <span className="dstrip-k">İletişim</span>
          <span className="dstrip-v">{p.email ?? "Resmi sayfada yok"}</span>
          <span className="dstrip-sub">{p.emailNote ?? `Doğrulama: ${fmt(v.verifiedAt)}`}</span>
        </div>
      </div>

      <div className="detail">
        <div className="stack">
          <div className="panel">
            <h3>Ne yapar?</h3>
            <p>{p.summary}</p>
            {p.keywords.length > 0 && (
              <div className="chips">
                {p.keywords.map(k => <span key={k} className="chip">{k}</span>)}
              </div>
            )}
          </div>

          <div className="panel">
            <h3>Geçmişte öne çıkan çalışmalar ve başarılar</h3>
            <ul className="reqlist prof-detail-hl">
              {p.highlights.map((h, i) => (
                <li key={i}>
                  <span className="rk">{h.period ?? "Öne çıkan"}</span>
                  <span>
                    <b>{h.title}:</b> {h.detail}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="panel">
            <h3>Son dönem odakları</h3>
            <ul className="people">
              {p.recentWork.map((w, i) => <li key={i}>{w}</li>)}
            </ul>
          </div>

          <div className="panel">
            <h3>Mail atarken nasıl yaklaşmalı?</h3>
            <p className="callout">{p.mailHook}</p>
            {p.supervisionNote && <p className="small muted">{p.supervisionNote}</p>}
            {p.emailNote && p.email && <p className="hint">{p.emailNote}</p>}
          </div>
        </div>

        <div className="stack">
          <div className="panel">
            <div className="panel-head">
              <h3>İlgili programlar ({linkedPrograms.length})</h3>
              <Link className="small" to={`/okul/${v.uni.id}`}>Okul sayfası →</Link>
            </div>
            {linkedPrograms.length > 0 ? (
              <ul className="reqlist">
                {linkedPrograms.map(prog => {
                  const pv = viewByKey.get(`${v.uni.id}/${prog.id}`);
                  const intakes = pv?.intakes ?? prog.intakes ?? v.uni.intakes;
                  const next = nextDeadline(intakes, T, profile.nonEU);
                  const check = pv ? checkRequirements(pv.requirements, profile, country) : undefined;
                  return (
                    <li key={prog.id}>
                      <span className="rk">{prog.degree}</span>
                      <span>
                        <Link to={`/program/${v.uni.id}/${prog.id}`}><b>{prog.name}</b></Link>
                        {next && <span className="sub" style={{ display: "block" }}>{next.kind === "deadline" ? "Son gün" : "Açılış"} {fmt(next.date)}</span>}
                      </span>
                      <span>{check && <EligBadge s={check.overall} short />}</span>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <p className="muted small">Doğrudan eşleşen program yok; okulun <Link to={`/okul/${v.uni.id}`}>tüm programlarına</Link> bak.</p>
            )}
          </div>

          {p.unverified.length > 0 && (
            <div className="panel">
              <h3>Doğrulanamayan noktalar</h3>
              <ul className="people">
                {p.unverified.map((u, i) => <li key={i}>{u}</li>)}
              </ul>
            </div>
          )}

          <LinkedNotes link={`hoca:${v.key}`} />

          <div className="panel">
            <h3>Resmi sayfalar ve kaynaklar</h3>
            <ExtLinks links={[...p.links, ...p.sources]} />
            <p className="hint">Son doğrulama: {fmt(v.verifiedAt)}</p>
          </div>
        </div>
      </div>
    </>
  );
}
