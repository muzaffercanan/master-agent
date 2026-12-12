import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import type { Country, Costs, Intake, Requirements, Scholarship } from "../schema";
import { worst, type CheckResult } from "../lib/eligibility";
import type { CostSummary } from "../lib/cost";
import { fmt, fmtRange } from "../lib/dates";
import { fmtAmount, fmtMoney } from "../lib/money";
import { GRE_LABEL, TERM_LABEL, splitNotePoints } from "../lib/text";
import { applyLinks, UA_LABEL } from "../lib/apply";
import { Countdown, EligBadge, StatusPill } from "./bits";

const AUD: Record<string, string> = { all: "", eu: "AB vatandaşları", "non-eu": "AB dışı (Türk vatandaşları)", tr: "T.C. vatandaşları" };

export function NoteText({ text, className = "req-note" }: { text?: string; className?: string }) {
  const items = splitNotePoints(text);
  if (!items.length) return null;
  if (items.length === 1) return <p className={className}>{items[0]}</p>;
  return <ul className="req-bullets">{items.map((x, i) => <li key={i}>{x}</li>)}</ul>;
}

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
          <NoteText text={i.note} className="small muted" />
        </div>
      ))}
    </div>
  );
}

/** Requirements as a list; when a check result is passed, each row shows the applicant's status. */
export function RequirementList({
  req,
  check,
  unverified = [],
  country,
  fixed = false,
  hideDocuments = false,
}: {
  req: Requirements;
  check?: CheckResult;
  unverified?: string[];
  country?: string;
  fixed?: boolean;
  hideDocuments?: boolean;
}) {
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
    const head = [
      req.gpa.min != null ? `en az ${req.gpa.min}/${req.gpa.scale ?? 4}` : null,
      req.gpa.deMax != null ? `Alman notu en kötü ${req.gpa.deMax}` : null,
      req.gpa.none && !/^Asgari/.test(req.gpa.note ?? "") ? "Asgari sınır yok" : null,
    ].filter(Boolean).join(" · ");
    rows.push(["GNO", <>{head && <div className="req-main">{head}</div>}<NoteText text={req.gpa.note} /></>, "gpa"]);
  } else if (fixed) {
    rows.push(["GNO", <span className="req-empty">Kayıtlı değil</span>, "gpa"]);
  }

  if (req.english) {
    const e = req.english;
    const head = [
      e.ielts != null ? `IELTS ${e.ielts}` : null,
      e.toefl != null ? `TOEFL iBT ${e.toefl}` : null,
      e.yds != null ? `YDS/YÖKDİL ${e.yds}` : null,
      e.yokdil != null ? `YÖKDİL ${e.yokdil}` : null,
      e.pte != null ? `PTE ${e.pte}` : null,
      e.duolingo != null ? `Duolingo ${e.duolingo}` : null,
      e.cambridge ? `Cambridge ${e.cambridge}` : null,
      e.moiAccepted ? "İngilizce eğitim belgesi kabul" : null,
      e.notAccepted?.length ? `${e.notAccepted.map(t => t.toUpperCase()).join(", ")} kabul edilmiyor` : null,
    ].filter(Boolean).join(" / ");
    rows.push(["İngilizce", <>{head && <div className="req-main">{head}</div>}<NoteText text={e.note} /></>, "english"]);
  } else if (fixed) {
    rows.push(["İngilizce", <span className="req-empty">Kayıtlı değil</span>, "english"]);
  }

  if (req.otherLanguage) rows.push(["Diğer dil", <NoteText text={req.otherLanguage} className="req-main" />, "german"]);

  const renderAles = (a: NonNullable<Requirements["ales"]>) => {
    const m = a.min;
    const t = a.notRequired ? "Aranmıyor" : m == null ? (a.required ? "Gerekli, eşik bilinmiyor" : "") : typeof m === "number" ? `en az ${m}` : `GNO'ya göre: ${m.tiers.map(x => `GNO ≥ ${x.gpa} → ${x.ales}`).join(", ")}`;
    const gre = a.minGreQ != null ? `yerine GRE Quant ≥ ${a.minGreQ}` : a.greAccepted === true ? "yerine GRE de kabul (eşik bilinmiyor)" : a.greAccepted === false ? "GRE yerine geçmez" : null;
    const head = [t, gre].filter(Boolean).join(" · ");
    return <>{head && <div className="req-main">{head}</div>}<NoteText text={a.note} /></>;
  };
  const renderGre = (g: NonNullable<Requirements["gre"]>) => {
    const head = GRE_LABEL[g.policy] + (g.minQuant ? ` · Quant ≥ ${g.minQuant}` : "") + (g.minVerbal ? ` · Verbal ≥ ${g.minVerbal}` : "") + (g.minWriting ? ` · AW ≥ ${g.minWriting}` : "");
    return <><div className="req-main">{head}</div><NoteText text={g.note} /></>;
  };

  if (country === "tr") {
    if (req.ales) rows.push(["ALES / GRE", renderAles(req.ales), "ales"]);
    else if (fixed) rows.push(["ALES / GRE", <span className="req-empty">Kayıtlı değil</span>, "ales"]);
    if (req.gre) rows.push(["GRE", renderGre(req.gre), "gre"]);
  } else {
    if (req.gre) rows.push(["GRE", renderGre(req.gre), "gre"]);
    else if (fixed) rows.push(["GRE", <span className="req-empty">İstenmiyor</span>, "gre"]);
    if (req.ales) rows.push(["ALES", renderAles(req.ales), "ales"]);
  }

  if (req.ects) {
    rows.push([
      "Ders uyumu",
      <>
        {req.ects.total != null && <div className="req-main">Toplam en az {req.ects.total} ECTS</div>}
        {req.ects.areas.length > 0 && (
          <ul className="ects-list">
            {req.ects.areas.map((a, idx) => {
              const item = check?.items.find(i => i.key === "ects" && i.areaIndex === idx);
              return (
                <li key={`${a.area}-${idx}`}>
                  <span className="ects-area">{a.area}</span>
                  <span className="ects-min">{a.min} ECTS</span>
                  {item && (
                    <div className="ects-meta">
                      <EligBadge s={item.status} short />
                      {item.detail && <span>{item.detail}</span>}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        )}
        <NoteText text={req.ects.note} />
      </>,
      "ects",
    ]);
  } else if (fixed) {
    rows.push(["Ders uyumu", <span className="req-empty">{country === "tr" ? "Alan bazlı ECTS şartı yok" : "Kayıtlı değil"}</span>, "ects"]);
  }

  if (req.advisorLetter) rows.push(["Danışman", <div className="req-main">{req.advisorLetter === "required" ? "Öğretim üyesinden kabul mektubu zorunlu" : "Destek mektubu öneriliyor"}</div>, "advisorLetter"]);

  if (req.interview) rows.push(["Mülakat / sınav", <NoteText text={req.interview} className="req-main" />, "interview"]);
  else if (fixed) rows.push(["Mülakat / sınav", <span className="req-empty">Kayıtlı değil</span>, "interview"]);

  if (req.workExperience) rows.push(["İş deneyimi", <NoteText text={req.workExperience} className="req-main" />, "workExperience"]);

  const links = applyLinks(req);
  if (req.portal || links.length)
    rows.push([
      "Başvuru yolu",
      <div className="req-main">
        {req.portal}
        {links.map((l, i) => (
          <span key={l.url}>{i > 0 || req.portal ? " · " : ""}<a className="small" href={l.url} target="_blank" rel="noopener noreferrer">{l.label} ↗</a></span>
        ))}
      </div>,
      "portal",
    ]);
  else if (fixed) rows.push(["Başvuru yolu", <span className="req-empty">Kayıtlı değil</span>, "portal"]);

  if (req.uniAssist)
    rows.push([
      "uni-assist",
      <>
        <div className="req-main">
          <b className={`ua-sign ${req.uniAssist.mode}`}>{req.uniAssist.mode === "no" ? "−" : "+"}</b> {UA_LABEL[req.uniAssist.mode]} {req.uniAssist.status === "tahmin" && <StatusPill k="tahmin" />}
          {req.uniAssist.source && <> · <a className="small" href={req.uniAssist.source} target="_blank" rel="noopener noreferrer">kaynak</a></>}
        </div>
        <NoteText text={req.uniAssist.note} />
      </>,
      "uniAssist",
    ]);

  if (!hideDocuments) {
    if (req.documents?.length) rows.push(["Belgeler", <ul className="req-bullets">{req.documents.map((d, i) => <li key={i}>{d}</li>)}</ul>, "documents"]);
    else if (fixed) rows.push(["Belgeler", <span className="req-empty">Kayıtlı değil</span>, "documents"]);
  }

  if (req.note) rows.push(["Not", <NoteText text={req.note} />]);
  if (!rows.length) return <p className="muted small">Bu program için şart verisi henüz girilmedi. Okul genel şartlarına bak.</p>;
  return (
    <ul className="reqlist req-rows">
      {rows.map(([k, v, key]) => {
        const s = key ? status(key) : undefined;
        const isUnv = (key && unvSet.has(key.toLocaleLowerCase("tr"))) || unvSet.has(k.toLocaleLowerCase("tr"));
        const showDetail = !!s?.detail && !(key === "ects" && (req.ects?.areas.length ?? 0) > 0);
        return (
          <li key={k}>
            <span className="rk">{k}</span>
            <div className="req-val">
              {v}
              {isUnv && <div><span className="pill tahmin" title="Resmi kaynaktan henüz doğrulanmadı">doğrulanmadı</span></div>}
              {showDetail && <p className="req-check-detail">{s.detail}</p>}
            </div>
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
      <NoteText text={note} className="small muted" />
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
