// Minimal iCalendar (RFC 5545) export: all-day events, one per date window.
export interface IcsEvent {
  uid: string;
  start: string; // YYYY-MM-DD
  end?: string; // inclusive YYYY-MM-DD
  title: string;
  description?: string;
  url?: string;
  /** reminders this many days before the event's last day (the deadline of an application window) */
  alarmDays?: number[];
}

const esc = (s: string) => s.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\r?\n/g, "\\n");
const compact = (d: string) => d.replace(/-/g, "");
function nextDay(d: string) {
  const [y, m, day] = d.split("-").map(Number);
  const x = new Date(Date.UTC(y, m - 1, day + 1));
  return x.toISOString().slice(0, 10);
}
/** fold lines longer than 75 octets as required by the spec */
function fold(line: string) {
  const enc = new TextEncoder();
  const out: string[] = [];
  let cur = "", bytes = 0;
  // whole characters only: "ş" is two octets and must not be split across lines
  for (const ch of line) {
    const n = enc.encode(ch).length;
    if (bytes + n > 75) {
      out.push(cur);
      cur = " ";
      bytes = 1;
    }
    cur += ch;
    bytes += n;
  }
  out.push(cur);
  return out.join("\r\n");
}

export function buildIcs(events: IcsEvent[], stamp = new Date()): string {
  const dtstamp = stamp.toISOString().replace(/[-:]/g, "").replace(/\.\d+Z$/, "Z");
  const lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Master Atlasi//TR", "CALSCALE:GREGORIAN"];
  for (const e of events) {
    const hasSeparateEnd = !!(e.end && e.end !== e.start);
    lines.push(
      "BEGIN:VEVENT",
      `UID:${e.uid}@master-atlasi`,
      `DTSTAMP:${dtstamp}`,
      `DTSTART;VALUE=DATE:${compact(e.start)}`,
      // DTEND is exclusive for all-day events
      `DTEND;VALUE=DATE:${compact(nextDay(e.end ?? e.start))}`,
      `SUMMARY:${esc(e.title)}`,
    );
    if (e.description) lines.push(`DESCRIPTION:${esc(e.description)}`);
    if (e.url) lines.push(`URL:${e.url}`);
    // if single-day event, attach alarms directly; if multi-day window, attach alarms to the dedicated deadline event below
    if (!hasSeparateEnd) {
      for (const d of e.alarmDays ?? []) lines.push("BEGIN:VALARM", "ACTION:DISPLAY", `DESCRIPTION:${esc(e.title)}`, `TRIGGER;RELATED=END:-P${d + 1}D`, "END:VALARM");
    }
    lines.push("END:VEVENT");

    if (hasSeparateEnd) {
      const endTitle = `Son gün: ${e.title}`;
      lines.push(
        "BEGIN:VEVENT",
        `UID:${e.uid}-son@master-atlasi`,
        `DTSTAMP:${dtstamp}`,
        `DTSTART;VALUE=DATE:${compact(e.end!)}`,
        `DTEND;VALUE=DATE:${compact(nextDay(e.end!))}`,
        `SUMMARY:${esc(endTitle)}`,
      );
      if (e.description) lines.push(`DESCRIPTION:${esc(e.description)}`);
      if (e.url) lines.push(`URL:${e.url}`);
      for (const d of e.alarmDays ?? []) lines.push("BEGIN:VALARM", "ACTION:DISPLAY", `DESCRIPTION:${esc(endTitle)}`, `TRIGGER;RELATED=END:-P${d + 1}D`, "END:VALARM");
      lines.push("END:VEVENT");
    }
  }
  lines.push("END:VCALENDAR");
  return lines.map(fold).join("\r\n") + "\r\n";
}

export function downloadText(filename: string, text: string, mime = "text/calendar") {
  const url = URL.createObjectURL(new Blob([text], { type: `${mime};charset=utf-8` }));
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
