import { useState } from "react";
import { Link } from "react-router-dom";
import { applyLinks } from "../lib/apply";
import type { Requirements } from "../schema";
import { MAX_COMPARE, useStore } from "../state/store";
import { StarButton } from "./bits";

/** Links to the application systems, first in the button row of a program page. */
export function ApplyButtons({ req }: { req: Requirements | undefined }) {
  const links = applyLinks(req);
  if (!links.length) return <span className="apply-none">Başvuru portalı kayıtlı değil</span>;
  return (
    <>
      {links.map((l, i) => (
        <a
          key={l.url}
          className={`btn${i === 0 && !l.info ? " primary" : ""}`}
          href={l.url}
          target="_blank"
          rel="noopener noreferrer"
          title={l.info ? "Portalın kendisi değil, başvuruyu anlatan resmi sayfa" : `Başvuru sistemini yeni sekmede açar: ${new URL(l.url).hostname}`}
        >
          {l.label}{l.info && <span className="apply-info"> (portal değil)</span>} ↗
        </a>
      ))}
    </>
  );
}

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
