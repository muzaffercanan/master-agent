import { Link } from "react-router-dom";
import type { Country, TimelineEvent } from "../schema";
import { datedEntries, entryCountdown, type DatedEntry } from "../lib/calendar";
import { AYLAR, fmt, fmtShort, today } from "../lib/dates";
import { Flag, StatusPill } from "./bits";

export interface TlItem extends TimelineEvent {
  /** absent for events that span several countries */
  country?: Country;
  /** link to a program or school page */
  href?: string;
}

const ROLE_PREFIX: Record<DatedEntry<TlItem>["role"], string> = { start: "Açılış: ", end: "Son gün: ", single: "" };

/** Events grouped by month with live countdowns; a window shows on its opening day and again on its last day. */
export function Timeline({ events, compact, hidePast }: { events: TlItem[]; compact?: boolean; hidePast?: boolean }) {
  const T = today();
  const groups = new Map<string, DatedEntry<TlItem>[]>();
  for (const x of datedEntries(events, { T, hidePast })) {
    const k = x.date.slice(0, 7);
    groups.set(k, [...(groups.get(k) ?? []), x]);
  }
  if (!groups.size) return <p className="muted small">Gösterilecek tarih yok.</p>;
  return (
    <div className="tl">
      {[...groups.entries()].map(([k, items]) => {
        const [y, m] = k.split("-").map(Number);
        return (
          <div className="tl-month" key={k} style={compact ? { gridTemplateColumns: "1fr", gap: 6 } : undefined}>
            <div className="m" style={compact ? { position: "static", paddingTop: 0 } : undefined}>{AYLAR[m - 1]} {y}</div>
            <div className="tl-items">
              {items.map((x, i) => {
                const { ev, role } = x;
                const c = entryCountdown(x, T);
                const other = role === "start" ? `Son gün ${fmt(ev.e!)}.` : role === "end" ? `Açılış ${fmt(ev.s)}.` : "";
                const note = [other, ev.d].filter(Boolean).join(" ");
                return (
                  <div key={i} className={`tl-item${c.past ? " past" : ""}${c.soon && !c.past ? " soon" : ""}`}>
                    <div className="d">{fmtShort(x.date)}</div>
                    <div className="t">
                      {ev.country && <><Flag c={ev.country} /> </>}
                      {ROLE_PREFIX[role] && <span className={`tl-role ${role}`}>{ROLE_PREFIX[role]}</span>}
                      {ev.href ? <Link to={ev.href}>{ev.t}</Link> : ev.t}
                    </div>
                    <div className="s"><StatusPill k={ev.k} /><span className="left-pill">{c.text}</span></div>
                    {note && <div className="x">{note}</div>}
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}
