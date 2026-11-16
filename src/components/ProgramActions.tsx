import { useState } from "react";
import { Link } from "react-router-dom";
import { MAX_COMPARE, useStore } from "../state/store";
import { StarButton } from "./bits";

/** Shortlist, compare and track buttons of a program's own page (a school program or a joint master). */
export function ProgramActions({ k }: { k: string }) {
  const { shortlist, toggleShortlist, compare, toggleCompare, tracker, setTrack } = useStore();
  const [trackMsg, setTrackMsg] = useState(false);
  const inCmp = compare.includes(k);
  return (
    <>
      <StarButton on={shortlist.includes(k)} onClick={() => toggleShortlist(k)} />
      <button type="button" className={`btn${inCmp ? " on" : ""}`} onClick={() => toggleCompare(k)} disabled={!inCmp && compare.length >= MAX_COMPARE} title={!inCmp && compare.length >= MAX_COMPARE ? `En fazla ${MAX_COMPARE} program` : undefined}>
        {inCmp ? "Karşılaştırmadan çıkar" : "Karşılaştırmaya ekle"}
      </button>
      {tracker[k] ? (
        <Link className="btn on" to="/takip" role="status">{trackMsg ? "✓ Takibe alındı · " : "Takipte: "}{tracker[k].status}</Link>
      ) : (
        <button type="button" className="btn" onClick={() => { setTrack(k, { status: "araştırılıyor" }); setTrackMsg(true); setTimeout(() => setTrackMsg(false), 2400); }}>Takibe al</button>
      )}
    </>
  );
}
