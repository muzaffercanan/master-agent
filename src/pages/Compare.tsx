import { useEffect, type ReactNode } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { data, viewByKey } from "../state/data";
import { MAX_COMPARE, useStore } from "../state/store";
import { checkRequirements, minAles } from "../lib/eligibility";
import { yearlyCost } from "../lib/cost";
import { nextDeadline, offeredTerms, programHref } from "../lib/programs";
import { fmt, today } from "../lib/dates";
import { UA_LABEL } from "../lib/apply";
import { fmtAmount, fmtMoney } from "../lib/money";
import { GRE_LABEL, LANG_LABEL, TERM_LABEL } from "../lib/text";
import { EligBadge, Flag } from "../components/bits";

export function ComparePage() {
  const { compare, toggleCompare, clearCompare, profile } = useStore();
  const [sp, setSp] = useSearchParams();
  const T = today();
  const urlKeys = (sp.get("p") ?? "").split(",").filter(k => viewByKey.has(k)).slice(0, MAX_COMPARE);
  const activeKeys = compare.length ? compare : urlKeys;

  useEffect(() => {
    const nextP = activeKeys.join(",");
    if ((sp.get("p") ?? "") !== nextP) {
      setSp(nextP ? { p: nextP } : {}, { replace: true, preventScrollReset: true });
    }
  }, [activeKeys.join(",")]);

  const cols = activeKeys
    .map(k => viewByKey.get(k))
    .filter((v): v is NonNullable<typeof v> => !!v)
    .map(v => ({ v, check: checkRequirements(v.requirements, profile, v.country), cost: yearlyCost(v, data.fx, profile.nonEU), next: nextDeadline(v.intakes, T, profile.nonEU) }));

  if (!cols.length)
    return (
      <>
        <header className="page-head-row">
          <div className="head-title"><h1>Karşılaştır</h1></div>
        </header>
        <div className="empty">Henüz program seçmedin. <Link to="/programlar">Programlar</Link> listesinde “Kıyasla” düğmesiyle en fazla {MAX_COMPARE} program ekle.</div>
      </>
    );

  const row = (label: string, cell: (c: (typeof cols)[number]) => ReactNode, diffKey?: (c: (typeof cols)[number]) => string) => {
    const vals = cols.map(cell);
    // rows whose values are not all the same are tinted, so differences can be scanned
    const texts = cols.map((c, i) => (diffKey ? diffKey(c) : vals[i] == null ? "" : typeof vals[i] === "string" ? (vals[i] as string) : null));
    const differs = cols.length > 1 && texts.every(t => t !== null) && new Set(texts).size > 1;
    return (
      <tr className={differs ? "diff" : undefined}>
        <th scope="row">{label}</th>
        {cols.map((c, i) => <td key={c.v.key}>{vals[i] ?? <span className="muted">—</span>}</td>)}
      </tr>
    );
  };
  const terms = (c: (typeof cols)[number]) => {
    const t = offeredTerms(c.v.intakes);
    const name = (x: string) => c.v.country.terms[x as keyof typeof c.v.country.terms]?.name ?? TERM_LABEL[x];
    return [t.yes.map(name).join(", "), t.no.length ? `alım yok: ${t.no.map(name).join(", ")}` : ""].filter(Boolean).join(" · ") || null;
  };

  return (
    <>
      <header className="page-head-row">
        <div className="head-title">
          <h1>Karşılaştır</h1>
          <span className="head-count"><b>{cols.length}</b> / {MAX_COMPARE} program</span>
        </div>
        <div className="head-acts">
          {cols.length > 1 && <span className="hint">Renkli satırlar farkları gösterir</span>}
          <button type="button" className="btn sm" onClick={clearCompare}>Listeyi temizle</button>
        </div>
      </header>
      <div className="cmp">
        <table>
          <thead>
            <tr>
              <th />
              {cols.map(c => (
                <th key={c.v.key} className="cmp-col">
                  <Link to={programHref(c.v)}>{c.v.program.name}</Link>
                  <div className="small muted"><Flag c={c.v.country} /> {c.v.uni.short} · {c.v.uni.city}</div>
                  <button type="button" className="btn sm" style={{ marginTop: 6 }} onClick={() => toggleCompare(c.v.key)}>Çıkar</button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {row("Uygunluk", c => <EligBadge s={c.check.overall} unchecked={c.check.unchecked} />, c => `${c.check.overall}:${c.check.unchecked.length > 0 ? "p" : "f"}`)}
            {row("THE dünya sırası", c => c.v.uni.rankings.theWorld?.rank ?? null)}
            {row("Derece", c => c.v.program.degree)}
            {row("Dil", c => c.v.program.languages.map(l => LANG_LABEL[l]).join(", "))}
            {row("Dönemler", terms)}
            {row("Sonraki tarih", c => (c.next ? `${c.next.kind === "deadline" ? "Son gün" : "Açılış"} ${fmt(c.next.date)}${c.next.intake.status === "tahmin" ? " (tahmin)" : ""}` : null))}
            {row("GNO", c => (c.v.requirements.gpa?.min != null ? `≥ ${c.v.requirements.gpa.min}` : c.v.requirements.gpa?.deMax != null ? `Alman notu ≤ ${c.v.requirements.gpa.deMax}` : null))}
            {row("ALES", c => {
              const a = c.v.requirements.ales;
              if (!a) return null;
              if (a.notRequired) return "Aranmıyor";
              const gre = a.minGreQ != null ? ` (GRE Q ${a.minGreQ})` : a.greAccepted === true ? " (GRE de olur)" : a.greAccepted === false ? " (GRE geçmez)" : "";
              if (a.min == null) return a.required ? `Gerekli, eşik ?${gre}` : null;
              return `≥ ${minAles(a.min, profile.gpaScale === 4 ? profile.gpa : undefined) ?? "GNO yetmiyor"}${gre}`;
            })}
            {row("İngilizce", c => {
              const e = c.v.requirements.english;
              if (!e) return null;
              const scores = [
                e.ielts != null && `IELTS ${e.ielts}`,
                e.toefl != null && `TOEFL ${e.toefl}`,
                e.yds != null && `YDS ${e.yds}`,
                e.yokdil != null && `YÖKDİL ${e.yokdil}`,
                e.pte != null && `PTE ${e.pte}`,
                e.duolingo != null && `Duolingo ${e.duolingo}`,
                e.notAccepted?.length && `${e.notAccepted.map(t => t.toUpperCase()).join(", ")} kabul edilmiyor`,
              ].filter(Boolean).join(" / ");
              return [scores, e.note].filter(Boolean).join(" · ") || null;
            })}
            {row("İngilizce lisans (MOI)", c => (c.v.requirements.english?.moiAccepted === true ? "Kabul ediliyor" : c.v.requirements.english?.moiAccepted === false ? "Kabul edilmiyor" : null))}
            {row("GRE", c => (c.v.requirements.gre ? `${GRE_LABEL[c.v.requirements.gre.policy]}${c.v.requirements.gre.minQuant ? ` · Q ≥ ${c.v.requirements.gre.minQuant}` : ""}${c.v.requirements.gre.minVerbal ? ` · V ≥ ${c.v.requirements.gre.minVerbal}` : ""}` : null))}
            {row("Ders uyumu", c => c.v.requirements.ects?.areas.map(a => `${a.area} ${a.min}`).join(", ") || null)}
            {row("Danışman mektubu", c => (c.v.requirements.advisorLetter === "required" ? "Zorunlu" : c.v.requirements.advisorLetter === "recommended" ? "Önerilir" : null))}
            {row("Mülakat / sınav", c => c.v.requirements.interview ?? null)}
            {row("Başvuru yolu", c => (c.v.requirements.uniAssist ? UA_LABEL[c.v.requirements.uniAssist.mode] : c.v.requirements.portal ?? null))}
            {row("Yıllık maliyet", c => (c.cost.free ? "Ücretsiz" : c.cost.eurPerYear != null ? `${fmtAmount(Math.round(c.cost.eurPerYear), "EUR")}/yıl` : c.v.costs?.tuition.note ?? null))}
            {row("Maliyet dökümü", c => c.cost.lines.map(l => `${l.label}: ${l.eurPerYear == null ? "?" : l.eurPerYear === 0 ? "0" : `${fmtAmount(Math.round(l.eurPerYear), "EUR")}/yıl`}`).join(" · ") || null)}
            {row("Bölgesel ücret", c => (c.v.costs?.regionalFee ? `${c.v.costs.regionalFee.region}: ${fmtMoney(c.v.costs.regionalFee.fee)}` : null))}
            {row("Burslar (okul / program)", c => (c.v.scholarships.length ? c.v.scholarships.map(s => s.name).join(", ") : null))}
            {row("Ulusal burslar", c => (c.v.nationalScholarships.length ? c.v.nationalScholarships.map(s => s.name).join(", ") : null))}
          </tbody>
        </table>
      </div>
    </>
  );
}
