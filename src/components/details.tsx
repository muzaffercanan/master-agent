import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import type { Country, Costs, Intake, Requirements, Scholarship } from "../schema";
import { worst, type CheckResult } from "../lib/eligibility";
import type { CostSummary } from "../lib/cost";
import { fmt, fmtRange } from "../lib/dates";
import { fmtAmount, fmtMoney } from "../lib/money";
import { GRE_LABEL, TERM_LABEL } from "../lib/text";
import { UA_LABEL } from "../lib/apply";
import { Countdown, EligBadge, StatusPill } from "./bits";

const AUD: Record<string, string> = { all: "", eu: "AB vatandaşları", "non-eu": "AB dışı (Türk vatandaşları)", tr: "T.C. vatandaşları" };

export function IntakeList({ intakes, country }: { intakes: Intake[]; country: Country }) {
  if (!intakes.length) return <p className="muted small">Dönem ve tarih bilgisi henüz girilmedi.</p>;
  return (
    <div className="intakes">
      {intakes.map((i, n) => (
        <div key={n} className={`intake${i.offered === "no" ? " no" : ""}`}>
          <div className="ih">
            {country.terms[i.term]?.name ?? TERM_LABEL[i.term]} {i.cycle}
            <StatusPill k={i.status} />
            {i.offered === "no" && <span className="pill bad">bu dönemde alım yok</span>}
            {i.offered === "unknown" && <span className="pill na">alım belirsiz</span>}
          </div>
          {i.rounds.length > 0 && (
            <div className="rounds">
              {i.rounds.map((r, k) => (
                <div key={k}>
                  <span className="rn">{r.name}{AUD[r.audience] && !/ab dışı|ab vatandaş/i.test(r.name) ? ` · ${AUD[r.audience]}` : ""}</span>
                  <span className="num">{fmtRange(r.open, r.deadline)}</span>
                  {i.offered !== "no" && <Countdown s={r.open} e={r.deadline} />}
                </div>
              ))}
            </div>
          )}
          {i.note && <p className="small muted">{i.note}</p>}
        </div>
      ))}
    </div>
  );
}

/** Requirements as a list; when a check result is passed, each row shows the applicant's status. */
export function RequirementList({ req, check, unverified = [] }: { req: Requirements; check?: CheckResult; unverified?: string[] }) {
  const unvSet = new Set(unverified.map(u => u.toLocaleLowerCase("tr")));
  const status = (key: string) => {
    const all = check?.items.filter(i => i.key === key) ?? [];
    if (!all.length) return undefined;
    if (all.length === 1) return all[0];
    return {
      status: all.map(i => i.status).reduce(worst),
      detail: all.map(i => (i.detail ? `${i.need}: ${i.detail}` : i.need)).join(" · "),
    };
  };
  const rows: [string, ReactNode, string?][] = [];
  if (req.gpa) {
    const parts = [req.gpa.min != null ? `en az ${req.gpa.min}/${req.gpa.scale ?? 4}` : null, req.gpa.deMax != null ? `Alman notu en kötü ${req.gpa.deMax}` : null, req.gpa.none && !/^Asgari/.test(req.gpa.note ?? "") ? "asgari not yok" : null, req.gpa.note].filter(Boolean);
    rows.push(["GNO", parts.join(" · "), "gpa"]);
  }
  if (req.ales) {
    const m = req.ales.min;
    const t = req.ales.notRequired ? "Aranmıyor" : m == null ? (req.ales.required ? "gerekli, eşik bilinmiyor" : "") : typeof m === "number" ? `en az ${m}` : `GNO'ya göre: ${m.tiers.map(x => `GNO ≥ ${x.gpa} → ${x.ales}`).join(", ")}`;
    const gre = req.ales.minGreQ != null ? `yerine GRE Quant ≥ ${req.ales.minGreQ}` : req.ales.greAccepted === true ? "yerine GRE de kabul (eşik bilinmiyor)" : req.ales.greAccepted === false ? "GRE yerine geçmez" : null;
    rows.push(["ALES", [t, gre, req.ales.note].filter(Boolean).join(" · "), "ales"]);
  }
  if (req.english) {
    const e = req.english;
    const parts = [e.ielts != null ? `IELTS ${e.ielts}` : null, e.toefl != null ? `TOEFL iBT ${e.toefl}` : null, e.yds != null ? `YDS/YÖKDİL ${e.yds}` : null, e.yokdil != null ? `YÖKDİL ${e.yokdil}` : null, e.pte != null ? `PTE ${e.pte}` : null, e.duolingo != null ? `Duolingo ${e.duolingo}` : null, e.cambridge ? `Cambridge ${e.cambridge}` : null, e.moiAccepted ? "İngilizce eğitim belgesi kabul" : null, e.notAccepted?.length ? `${e.notAccepted.map(t => t.toUpperCase()).join(", ")} kabul edilmiyor` : null].filter(Boolean);
    rows.push(["İngilizce", [parts.join(" / "), e.note].filter(Boolean).join(" · "), "english"]);
  }
  if (req.otherLanguage) rows.push(["Diğer dil", req.otherLanguage, "german"]);
  if (req.gre) rows.push(["GRE", GRE_LABEL[req.gre.policy] + (req.gre.minQuant ? ` · Quant ≥ ${req.gre.minQuant}` : "") + (req.gre.minVerbal ? ` · Verbal ≥ ${req.gre.minVerbal}` : "") + (req.gre.minWriting ? ` · AW ≥ ${req.gre.minWriting}` : "") + (req.gre.note ? ` · ${req.gre.note}` : ""), "gre"]);
  if (req.ects) rows.push(["Ders uyumu", [req.ects.total ? `toplam ${req.ects.total} ECTS` : null, ...req.ects.areas.map(a => `${a.area} ${a.min} ECTS`), req.ects.note].filter(Boolean).join(" · "), "ects"]);
  if (req.advisorLetter) rows.push(["Danışman", req.advisorLetter === "required" ? "Öğretim üyesinden kabul mektubu zorunlu" : "Destek mektubu öneriliyor", "advisorLetter"]);
  if (req.interview) rows.push(["Mülakat / sınav", req.interview, "interview"]);
  if (req.workExperience) rows.push(["İş deneyimi", req.workExperience, "workExperience"]);
  if (req.portal || req.portalUrl)
    rows.push([
      "Başvuru yolu",
      <>
        {req.portal}
        {req.portalUrl && <>{req.portal ? " · " : ""}<a className="small" href={req.portalUrl} target="_blank" rel="noopener noreferrer">başvuru sayfası →</a></>}
      </>,
      "portal",
    ]);
  if (req.uniAssist)
    rows.push([
      "uni-assist",
      <>
        <b className={`ua-sign ${req.uniAssist.mode}`}>{req.uniAssist.mode === "no" ? "−" : "+"}</b> {UA_LABEL[req.uniAssist.mode]} {req.uniAssist.status === "tahmin" && <StatusPill k="tahmin" />}
        {req.uniAssist.note && <span className="muted small"> · {req.uniAssist.note}</span>}
        {req.uniAssist.source && <> · <a className="small" href={req.uniAssist.source} target="_blank" rel="noopener noreferrer">kaynak</a></>}
      </>,
      "uniAssist",
    ]);
  if (req.documents?.length) rows.push(["Belgeler", req.documents.join(" · "), "documents"]);
  if (req.note) rows.push(["Not", req.note]);
  if (!rows.length) return <p className="muted small">Bu program için şart verisi henüz girilmedi. Okul genel şartlarına bak.</p>;
  return (
    <ul className="reqlist">
      {rows.map(([k, v, key]) => {
        const s = key ? status(key) : undefined;
        const isUnv = (key && unvSet.has(key.toLocaleLowerCase("tr"))) || unvSet.has(k.toLocaleLowerCase("tr"));
        return (
          <li key={k}>
            <span className="rk">{k}</span>
            <span>
              {v}
              {isUnv && <> <span className="pill tahmin" title="Resmi kaynaktan henüz doğrulanmadı">doğrulanmadı</span></>}
              {s?.detail && <span className="muted small"> — {s.detail}</span>}
            </span>
            <span>{s && <EligBadge s={s.status} short />}</span>
          </li>
        );
      })}
    </ul>
  );
}

export function CostBox({ cost, note, raw }: { cost: CostSummary; note?: string; raw?: Costs }) {
  if (!cost.lines.length) return <p className="muted small">Ücret bilgisi yok.</p>;
  return (
    <div className="costlines">
      {cost.lines.map(l => (
        <div className="cl" key={l.label}>
          <span>{l.label}{l.note && <span className="muted small"> — {l.note}</span>}</span>
          <span className="num">{l.eurPerYear == null ? "?" : l.eurPerYear === 0 ? "0" : `${fmtAmount(Math.round(l.eurPerYear), "EUR")}/yıl`}</span>
        </div>
      ))}
      <div className="cl total">
        <span>Yıllık toplam (yaşam gideri hariç)</span>
        <span className="num">{cost.eurPerYear == null ? "bilinmiyor" : cost.eurPerYear === 0 ? "Ücretsiz" : `${fmtAmount(Math.round(cost.eurPerYear), "EUR")}`}</span>
      </div>
      {raw?.applicationFee && (
        <div className="cl">
          <span>Başvuru ücreti</span>
          <span className="num">{fmtMoney(raw.applicationFee)}</span>
        </div>
      )}
      {raw?.livingPerMonth && (
        <div className="cl">
          <span>Yaşam gideri (tahmini)</span>
          <span className="num">{fmtMoney(raw.livingPerMonth)}</span>
        </div>
      )}
      {note && <p className="small muted">{note}</p>}
    </div>
  );
}

export function ScholarshipList({ items }: { items: Scholarship[] }) {
  if (!items.length) return <p className="muted small">Kayıtlı burs yok.</p>;
  return (
    <div className="schol">
      {items.map(s => (
        <div className="s" key={s.provider + s.name}>
          <b>
            {s.ref ? <Link to={`/burs/${s.ref}`}>{s.name}</Link> : s.link ? <a href={s.link} target="_blank" rel="noopener noreferrer">{s.name}</a> : s.name} <span className="muted small">· {s.provider}</span>
          </b>
          {s.amount && <span className="num">{fmtMoney(s.amount)} · </span>}
          {s.coverage}
          {s.deadline && <span className="muted"> · son başvuru {fmt(s.deadline)}</span>}
          {AUD[s.audience] && <span className="muted"> · {AUD[s.audience]}</span>}
          {s.status === "tahmin" && <> <StatusPill k="tahmin" /></>}
        </div>
      ))}
    </div>
  );
}
