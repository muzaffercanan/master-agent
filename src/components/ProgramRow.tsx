import { Link } from "react-router-dom";
import type { Profile } from "../lib/eligibility";
import type { Derived } from "../lib/filters";
import { alesLabel } from "../lib/filters";
import { daysBetween, fmt, parseD, today } from "../lib/dates";
import { fmtAmount, fmtMoney } from "../lib/money";
import { LANG_LABEL, LEVEL_LABEL, TERM_LABEL } from "../lib/text";
import { programHref, schoolHref, type ProgramView } from "../lib/programs";
import { PROGRAM_SCHOL_LABEL } from "../lib/scholarships";
import { MAX_COMPARE, useStore } from "../state/store";
import { Countdown, DeadlineBar, EligBadge, Flag, StarButton, TermTags, WorldRank } from "./bits";

export function costText(d: Derived): string {
  if (d.cost.free) return "Ücretsiz";
  if (d.cost.eurPerYear != null) return `${fmtAmount(Math.round(d.cost.eurPerYear), "EUR")}/yıl`;
  const k = d.view.costs?.tuition.kind;
  return k === "varies" ? "Değişken / burslu" : k === "covered" ? "Burslu" : "Bilinmiyor";
}

/** Under the self-funded fee of a joint master: what the scholarship pays, or that the next intake has none. */
export function emFundingNote(d: Derived): string {
  const s = d.view.funded?.program.scholarships;
  const st = d.view.scholarships[0]?.amount;
  if (s === "yes") return `bursuz ücret · bursla ücretsiz${st ? ` + ${fmtMoney(st)}` : ""}`;
  return s === "no" ? "bursuz ücret · 2027'de burs yok" : "bursuz ücret · 2027 bursu belirsiz";
}

/** Short requirement summary list shared by both table and card program rows. */
export function reqSummary(v: ProgramView, profile: Profile): string[] {
  const ales = alesLabel(v, profile.gpaScale === 4 ? profile.gpa : undefined);
  const r = v.requirements;
  return [
    ales,
    r.gpa?.min != null ? `GNO ${r.gpa.min}` : null,
    r.gpa?.deMax != null ? `Not ≤ ${r.gpa.deMax}` : null,
    r.english?.ielts != null ? `IELTS ${r.english.ielts}` : null,
    r.english?.toefl != null ? `TOEFL ${r.english.toefl}` : null,
    r.english?.yds != null ? `YDS ${r.english.yds}` : null,
    r.gre?.policy === "required" ? "GRE zorunlu" : null,
    r.advisorLetter === "required" ? "Danışman mektubu" : null,
  ].filter((x): x is string => Boolean(x));
}

/** Summary of already-passed applicable deadlines, most recent first. */
export function pastSummary(d: Derived, T: Date): { date: string; term: string; daysAgo: number; extra: number; status: "kesin" | "tahmin"; title: string } | null {
  const past = d.past ?? [];
  if (!past.length) return null;
  const first = past[0];
  const termName = (p: (typeof past)[number]) => d.view.country.terms[p.intake.term]?.name ?? TERM_LABEL[p.intake.term];
  const title = past.map(p => `${termName(p)} ${p.intake.cycle}${p.round.name !== "normal" ? ` (${p.round.name})` : ""}: ${fmt(p.date)}`).join("\n");
  return {
    date: first.date,
    term: termName(first),
    daysAgo: daysBetween(parseD(first.date), T),
    extra: past.length - 1,
    status: first.intake.status,
    title,
  };
}

export function ProgramRow({ d, showMissed = false }: { d: Derived; showMissed?: boolean }) {
  const { shortlist, toggleShortlist, compare, toggleCompare, tracker, setTrack, profile } = useStore();
  const { view: v, next, check } = d;
  const sl = shortlist.includes(v.key);
  const inCmp = compare.includes(v.key);
  const reqBits = reqSummary(v, profile);
  const pastInfo = pastSummary(d, today());

  return (
    <article className={`prow${sl ? " sl" : ""}`}>
      <div className="prow-head">
        <div className="title">
          <Link className="pname" to={programHref(v)}>{v.program.name}</Link>
          <span className="school">
            <Flag c={v.country} /> <Link to={schoolHref(v)}>{v.uni.short}</Link> <WorldRank r={v.uni.rankings.theWorld} /> · {v.uni.city}
            {v.uni.region ? `, ${v.uni.region}` : ""}
          </span>
          <span className="meta">
            <span>{v.program.degree}</span>
            {v.funded && <span>{PROGRAM_SCHOL_LABEL[v.funded.program.scholarships]}</span>}
            {v.program.languages.map(l => <span key={l}>{LANG_LABEL[l]}</span>)}
            {v.program.levels.length === 1 && v.program.levels[0] !== "master" && <span>{LEVEL_LABEL[v.program.levels[0]]}</span>}
          </span>
        </div>
        <div className="acts">
          <EligBadge s={check.overall} short unchecked={check.unchecked} />
          <StarButton on={sl} onClick={() => toggleShortlist(v.key)} />
          <button type="button" className={`btn sm${inCmp ? " on" : ""}`} onClick={() => toggleCompare(v.key)} disabled={!inCmp && compare.length >= MAX_COMPARE} title={!inCmp && compare.length >= MAX_COMPARE ? `En fazla ${MAX_COMPARE} program` : undefined}>
            {inCmp ? "Karşılaştırmada" : "Karşılaştır"}
          </button>
          {tracker[v.key] ? (
            <Link className="btn sm on" to="/takip" role="status">Takipte: {tracker[v.key].status}</Link>
          ) : (
            <button type="button" className="btn sm" onClick={() => setTrack(v.key, { status: "araştırılıyor" })}>Takibe al</button>
          )}
        </div>
      </div>
      <div className="prow-facts">
        <div className="fact">
          <span className="k">Dönem</span>
          <TermTags intakes={v.intakes} labels={v.country.terms} />
        </div>
        <div className="fact" title={pastInfo && (!next || showMissed) ? pastInfo.title : undefined}>
          <span className="k">{!next && pastInfo ? "Son tarih" : "Sonraki tarih"}</span>
          {next ? (
            <>
              <span className="when">
                {next.kind === "deadline" ? "Son gün" : "Açılış"} <span className="num">{fmt(next.date)}</span>
                {next.intake.status === "tahmin" && <span className="muted"> (tahmin)</span>}
              </span>
              <Countdown s={next.kind === "open" ? next.date : next.round.open} e={next.kind === "deadline" ? next.date : undefined} />
              {next.kind === "deadline" && <DeadlineBar open={next.round.open} deadline={next.date} />}
              {showMissed && pastInfo && (
                <span className="deadline past">
                  Kaçan: {fmt(pastInfo.date)} ({pastInfo.term} · {pastInfo.daysAgo} gün önce{pastInfo.extra > 0 ? `, +${pastInfo.extra}` : ""})
                </span>
              )}
            </>
          ) : pastInfo ? (
            <>
              <span className="when">
                Son gün <span className="num">{fmt(pastInfo.date)}</span>
                <span className="muted"> · {pastInfo.term}</span>
                {pastInfo.status === "tahmin" && <span className="muted"> (tahmin)</span>}
              </span>
              <span className="deadline past">{pastInfo.daysAgo} gün önce geçti{pastInfo.extra > 0 ? ` (+${pastInfo.extra} önceki)` : ""}</span>
            </>
          ) : (
            <span className="muted">Yaklaşan tarih yok</span>
          )}
        </div>
        <div className="fact">
          <span className="k">Şartlar</span>
          <span>{reqBits.length ? reqBits.join(" · ") : <span className="muted">Şart verisi yok</span>}</span>
        </div>
        <div className="fact">
          <span className="k">Yıllık ücret</span>
          <span className="cost">{costText(d)}</span>
          {v.funded ? (
            <span className="muted small">{emFundingNote(d)}</span>
          ) : (d.cost.hasRegionalFee || v.scholarships.length > 0) && (
            <span className="muted small">
              {d.cost.hasRegionalFee && "bölgesel ücret dahil"}
              {d.cost.hasRegionalFee && v.scholarships.length > 0 && " · "}
              {v.scholarships.length > 0 && `${v.scholarships.length} burs`}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
