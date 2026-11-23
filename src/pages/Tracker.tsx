import { useState } from "react";
import { Link } from "react-router-dom";
import { viewByKey } from "../state/data";
import { TRACK_STATUSES, useStore, type TrackEntry, type TrackStatus } from "../state/store";
import { docId, isDocDone } from "../lib/userdata";
import { nextDeadline, programHref, type ProgramView } from "../lib/programs";
import { fmt, today } from "../lib/dates";
import { Countdown, Flag } from "../components/bits";

/** Document checklist derived from the program's requirements. */
export function docsFor(v: ProgramView): string[] {
  const r = v.requirements;
  const docs = ["Transkript", "Diploma / mezuniyet belgesi", "CV", "Niyet mektubu", "Referans mektubu 1", "Referans mektubu 2"];
  if (r.english && (r.english.ielts != null || r.english.toefl != null || r.english.yds != null || r.english.note)) docs.push("İngilizce belgesi");
  if (r.ales && !r.ales.notRequired) docs.push("ALES sonuç belgesi");
  if (r.gre?.policy === "required") docs.push("GRE sonucu");
  if (r.advisorLetter === "required") docs.push("Danışman kabul mektubu");
  for (const d of r.documents ?? []) if (!docs.includes(d)) docs.push(d);
  return docs;
}

function TrackCard({ k, e }: { k: string; e: TrackEntry }) {
  const { setTrack, removeTrack, profile } = useStore();
  const v = viewByKey.get(k);
  if (!v) return null;
  const docs = docsFor(v);
  const done = docs.filter(d => isDocDone(e.docs, d)).length;
  const next = nextDeadline(v.intakes, today(), profile.nonEU);
  return (
    <div className="panel trow">
      <div>
        <Link to={programHref(v)}><b>{v.program.name}</b></Link>
        <div className="small muted"><Flag c={v.country} /> {v.uni.short} · {v.uni.city}</div>
      </div>
      <div className="btnrow">
        <select value={e.status} onChange={x => setTrack(k, { status: x.target.value as TrackEntry["status"] })} aria-label="Durum">
          {TRACK_STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
        {next && <span className="small">{next.kind === "deadline" ? "Son gün" : "Açılış"} {fmt(next.date)} <Countdown s={next.kind === "open" ? next.date : next.round.open} e={next.kind === "deadline" ? next.date : undefined} /></span>}
      </div>
      <div className="progress" title={`${done}/${docs.length} belge`}><i style={{ width: `${(done / docs.length) * 100}%` }} /></div>
      <details>
        <summary className="small">Belgeler ({done}/{docs.length})</summary>
        <div className="doclist" style={{ marginTop: 6 }}>
          {docs.map(d => {
            const id = docId(d);
            const checked = isDocDone(e.docs, d);
            return (
              <label key={id} className="check">
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={x => {
                    const nextDocs = { ...e.docs, [id]: x.target.checked };
                    if (!x.target.checked) delete nextDocs[d];
                    setTrack(k, { docs: nextDocs });
                  }}
                />{" "}
                {d}
              </label>
            );
          })}
        </div>
      </details>
      <div className="tcard-grid">
        <label className="subfield"><span className="hint">Başvuru tarihi</span><input type="date" value={e.appliedAt ?? ""} onChange={x => setTrack(k, { appliedAt: x.target.value || undefined })} /></label>
        <label className="subfield"><span className="hint">Sonuç tarihi</span><input type="date" value={e.resultAt ?? ""} onChange={x => setTrack(k, { resultAt: x.target.value || undefined })} /></label>
        <label className="subfield"><span className="hint">Ödenen ücret</span><input type="text" placeholder="örn. 75 €" value={e.paidFee ?? ""} onChange={x => setTrack(k, { paidFee: x.target.value || undefined })} /></label>
        <label className="subfield"><span className="hint">Referanslar</span><input type="text" placeholder="örn. Prof. X (5 Kas)" value={e.refLetters ?? ""} onChange={x => setTrack(k, { refLetters: x.target.value || undefined })} /></label>
      </div>
      <textarea placeholder="Notlar (hocayla yazışma, mülakat tarihi…)" value={e.notes} onChange={x => setTrack(k, { notes: x.target.value })} />
      <div className="btnrow" style={{ justifyContent: "space-between" }}>
        <span className="hint">Güncelleme: {e.updated ? fmt(e.updated) : "—"}</span>
        <button type="button" className="btn sm" onClick={() => removeTrack(k)}>Takipten çıkar</button>
      </div>
    </div>
  );
}

export function TrackerPage() {
  const { tracker, removeTrack } = useStore();
  const [statusFilter, setStatusFilter] = useState<TrackStatus | "">("");
  const entries = Object.entries(tracker).filter(([k]) => viewByKey.has(k));
  // programs deleted from the data keep their status and notes here instead of vanishing
  const orphans = Object.entries(tracker).filter(([k]) => !viewByKey.has(k));
  const usedStatuses = TRACK_STATUSES.filter(s => entries.some(([, e]) => e.status === s));
  const shownStatuses = statusFilter ? usedStatuses.filter(s => s === statusFilter) : usedStatuses;

  return (
    <>
      <header className="page-head-row">
        <div className="head-title">
          <h1>Takip</h1>
          <span className="head-count"><b>{entries.length}</b> program</span>
        </div>
        {usedStatuses.length > 1 && (
          <div className="chips" role="group" aria-label="Durum filtresi">
            <button type="button" className="chipbtn" aria-pressed={!statusFilter} onClick={() => setStatusFilter("")}>Tümü <span className="n">{entries.length}</span></button>
            {usedStatuses.map(s => (
              <button key={s} type="button" className="chipbtn" aria-pressed={statusFilter === s} onClick={() => setStatusFilter(cur => (cur === s ? "" : s))}>
                {s} <span className="n">{entries.filter(([, e]) => e.status === s).length}</span>
              </button>
            ))}
          </div>
        )}
      </header>

      {!entries.length && !orphans.length && <div className="empty">Takipte program yok. <Link to="/programlar">Programlar</Link> listesinde “Takip” düğmesine bas.</div>}

      {shownStatuses.map(s => {
        const list = entries.filter(([, e]) => e.status === s);
        if (!list.length) return null;
        return (
          <div key={s} className="tgroup">
            <div className="city-title"><h3 style={{ textTransform: "capitalize" }}>{s}</h3><span className="eyebrow">{list.length}</span></div>
            <div className="kanban">{list.map(([k, e]) => <TrackCard key={k} k={k} e={e} />)}</div>
          </div>
        );
      })}

      {orphans.length > 0 && (
        <div className="tgroup">
          <div className="city-title"><h3>Atlastan kaldırılan programlar</h3><span className="eyebrow">{orphans.length}</span></div>
          <p className="hint">Bu programlar artık veride yok. Durumun ve notların silinmedi; işin bittiyse takipten çıkar.</p>
          <div className="kanban">
            {orphans.map(([k, e]) => (
              <div key={k} className="panel trow">
                <div>
                  <b>{k}</b>
                  <div className="small muted">{e.status}{e.updated ? ` · güncelleme ${fmt(e.updated)}` : ""}</div>
                </div>
                {e.notes && <p className="small" style={{ whiteSpace: "pre-wrap" }}>{e.notes}</p>}
                <div className="btnrow"><button type="button" className="btn sm" onClick={() => removeTrack(k)}>Takipten çıkar</button></div>
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
