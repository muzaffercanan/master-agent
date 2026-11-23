import { useState } from "react";
import { Link } from "react-router-dom";
import type { ProfessorView } from "../lib/professors";
import { PROF_TOPIC_LABEL } from "../lib/text";
import { Flag, StatusPill, WorldRank } from "./bits";

export function ProfCopyBtn({ email, compact }: { email: string; compact?: boolean }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard permission unavailable */
    }
  };
  return (
    <button type="button" className={`btn sm${copied ? " on" : ""}`} onClick={copy} title={`E-postayı kopyala: ${email}`}>
      {copied ? "Kopyalandı ✓" : compact ? "Mail" : email}
    </button>
  );
}

export function ProfessorRow({ v }: { v: ProfessorView }) {
  const { prof: p, uni, country, linkedPrograms } = v;

  return (
    <article className="prow">
      <div className="prow-head">
        <div className="title">
          <Link className="pname" to={`/hoca/${v.key}`}>{p.title} {p.name}</Link>
          <span className="school">
            <Flag c={country} /> <Link to={`/okul/${uni.id}`}>{uni.short}</Link> <WorldRank r={uni.rankings.theWorld} /> · {uni.city}
            {uni.region ? `, ${uni.region}` : ""} · {p.department}
            {p.lab ? ` (${p.lab})` : ""}
          </span>
          <span className="meta">
            {p.topics.map(t => <span key={t}>{PROF_TOPIC_LABEL[t] ?? t}</span>)}
            {linkedPrograms.length > 0 && <span>{linkedPrograms.length} ilgili program</span>}
          </span>
        </div>
        <div className="acts">
          {p.status === "tahmin" && <StatusPill k="tahmin" />}
          {p.email ? (
            <ProfCopyBtn email={p.email} />
          ) : (
            <span className="small muted" title={p.emailNote ?? "Doğrudan e-posta adresi resmi sayfada yer almıyor"}>E-posta sayfada yok</span>
          )}
          <Link className="btn sm" to={`/hoca/${v.key}`}>Detay →</Link>
        </div>
      </div>

      <div className="prow-facts prof">
        <div className="fact">
          <span className="k">Ne yapar?</span>
          <span>{p.summary}</span>
          {p.keywords.length > 0 && (
            <div className="chips" style={{ marginTop: 4 }}>
              {p.keywords.slice(0, 4).map(k => <span key={k} className="chip">{k}</span>)}
            </div>
          )}
        </div>
        <div className="fact">
          <span className="k">Geçmişte öne çıktıkları</span>
          <ul className="prof-hl">
            {p.highlights.slice(0, 3).map((h, i) => (
              <li key={i}>
                <b>{h.period ? `${h.period} · ` : ""}{h.title}:</b> {h.detail}
              </li>
            ))}
          </ul>
        </div>
        <div className="fact">
          <span className="k">Son odak ve mail kancası</span>
          <span><b>Güncel:</b> {p.recentWork[0]}</span>
          <span className="muted">{p.mailHook}</span>
          {p.supervisionNote && <span className="hint">{p.supervisionNote}</span>}
        </div>
      </div>
    </article>
  );
}
