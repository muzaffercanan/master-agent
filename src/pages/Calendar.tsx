import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { countries, data, viewByKey, views } from "../state/data";
import { useStore } from "../state/store";
import { buildCalendar, checklistEvents, type CalEvent } from "../lib/calendar";
import type { ProgramView } from "../lib/programs";
import { buildIcs, downloadText } from "../lib/ics";
import { AYLAR, countdown, iso, today } from "../lib/dates";
import { Timeline } from "../components/Timeline";
import { Flag } from "../components/bits";

const DAYS_TR = ["Pzt", "Sal", "Çar", "Per", "Cum", "Cmt", "Paz"];

function MonthGrid({ events, hidePast }: { events: CalEvent[]; hidePast: boolean }) {
  const T = today();
  const todayIso = iso(T);
  const visible = useMemo(() => (hidePast ? events.filter(e => !countdown(e.s, e.e, T).past) : events), [events, hidePast]);
  const months = useMemo(() => {
    const set = new Set<string>();
    for (const e of visible) {
      set.add(e.s.slice(0, 7));
      if (e.e) set.add(e.e.slice(0, 7));
    }
    if (!set.size) set.add(todayIso.slice(0, 7));
    return [...set].sort();
  }, [visible, todayIso]);

  const [idx, setIdx] = useState(() => {
    const cur = todayIso.slice(0, 7);
    const i = months.findIndex(m => m >= cur);
    return i >= 0 ? i : 0;
  });
  const activeMonth = months[Math.min(idx, months.length - 1)] ?? todayIso.slice(0, 7);
  const [y, m] = activeMonth.split("-").map(Number);
  const firstDow = (new Date(y, m - 1, 1).getDay() + 6) % 7; // Monday = 0
  const daysInMonth = new Date(y, m, 0).getDate();
  const cells: (number | null)[] = [...Array(firstDow).fill(null), ...Array.from({ length: daysInMonth }, (_, i) => i + 1)];

  const byDay = useMemo(() => {
    const map = new Map<number, { ev: CalEvent; role: "start" | "end" | "single" }[]>();
    const add = (dStr: string, ev: CalEvent, role: "start" | "end" | "single") => {
      if (dStr.slice(0, 7) !== activeMonth) return;
      const day = Number(dStr.slice(8, 10));
      map.set(day, [...(map.get(day) ?? []), { ev, role }]);
    };
    for (const ev of visible) {
      if (ev.e && ev.e !== ev.s) {
        add(ev.s, ev, "start");
        add(ev.e, ev, "end");
      } else {
        add(ev.s, ev, "single");
      }
    }
    return map;
  }, [visible, activeMonth]);

  return (
    <div className="panel" style={{ gap: 12 }}>
      <div className="panel-head">
        <h3>{AYLAR[m - 1]} {y}</h3>
        <div className="btnrow">
          <button type="button" className="btn sm" disabled={idx <= 0} onClick={() => setIdx(i => Math.max(0, i - 1))}>← Önceki ay</button>
          <select value={activeMonth} onChange={e => setIdx(months.indexOf(e.target.value))} aria-label="Ay seç">
            {months.map(ym => {
              const [yy, mm] = ym.split("-").map(Number);
              return <option key={ym} value={ym}>{AYLAR[mm - 1]} {yy}</option>;
            })}
          </select>
          <button type="button" className="btn sm" disabled={idx >= months.length - 1} onClick={() => setIdx(i => Math.min(months.length - 1, i + 1))}>Sonraki ay →</button>
        </div>
      </div>
      <div className="cal-grid">
        {DAYS_TR.map(d => <div key={d} className="cal-dow">{d}</div>)}
        {cells.map((day, i) => {
          if (!day) return <div key={`e-${i}`} className="cal-cell empty-cell" />;
          const items = byDay.get(day) ?? [];
          const dIso = `${activeMonth}-${String(day).padStart(2, "0")}`;
          return (
            <div key={day} className={`cal-cell${dIso === todayIso ? " today" : ""}`}>
              <span className="cal-day num">{day}</span>
              <div className="cal-evs">
                {items.map(({ ev, role }, j) => (
                  <div key={`${ev.uid}-${role}-${j}`} className={`cal-ev ${role === "end" ? "end" : ev.kind}`}>
                    {ev.country && <><Flag c={ev.country} /> </>}
                    {role === "end" ? "Son gün: " : role === "start" ? "Açılış: " : ""}
                    {ev.href ? <Link to={ev.href}>{ev.t}</Link> : ev.t}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function CalendarPage() {
  const [sp, setSp] = useSearchParams();
  const { shortlist, profile, checklist } = useStore();
  const T = useMemo(today, []);
  const c = sp.get("c") ?? "";
  const mine = sp.get("sl") === "1";
  const kind = sp.get("kind") ?? "";
  const past = sp.get("past") === "1";
  const viewMode = sp.get("v") === "ay" ? "ay" : "akis";
  const set = (k: string, v: string) => {
    const n = new URLSearchParams(sp);
    if (v) n.set(k, v);
    else n.delete(k);
    setSp(n, { replace: true, preventScrollReset: true });
  };

  const all = useMemo(() => {
    const base = buildCalendar(views, countries, data.fundings, profile.nonEU);
    const slViews = shortlist.map(k => viewByKey.get(k)).filter((v): v is ProgramView => !!v);
    const todos = checklistEvents(data.checklist, slViews, countries, data.fundings, profile, checklist, T);
    return [...base, ...todos].sort((a, b) => a.s.localeCompare(b.s));
  }, [profile, shortlist, checklist, T]);

  const events = useMemo(
    () => all.filter(e => (!c || e.country?.code === c || !!e.hosts?.includes(c)) && (!kind || e.kind === kind) && (!mine || e.kind !== "application" || e.keys.some(k => shortlist.includes(k)))),
    [all, c, kind, mine, shortlist],
  );

  const exportIcs = () => {
    // export what the list shows: past events only when "Geçmişi göster" is on
    const shown = past ? events : events.filter(e => !countdown(e.s, e.e, T).past);
    const origin = typeof window !== "undefined" ? window.location.origin : "";
    const ics = buildIcs(
      shown.map(e => ({
        uid: e.uid,
        start: e.s,
        end: e.e,
        title: `${e.k === "tahmin" ? "[tahmin] " : ""}${e.t}`,
        description: e.d,
        url: e.href && origin ? `${origin}${e.href}` : undefined,
        alarmDays: e.kind === "general" ? undefined : [14, 3],
      })),
    );
    downloadText(`master-atlasi-takvim${c ? "-" + c : ""}.ics`, ics);
  };

  return (
    <>
      <div className="page-head">
        <div className="eyebrow">Bütün ülkeler tek akışta</div>
        <h1>Takvim</h1>
        <p className="lede">Sınavlar, burs çağrıları, başvuru dönemleri ve kısa listene göre hesaplanan yapılacaklar tarihleri. "Takvime aktar" ile görünen olayları telefonuna veya Google Takvim'e ekleyebilirsin; başvuru pencerelerinin son günü ayrıca işaretlenir ve 14 ile 3 gün öncesine hatırlatıcı eklenir.</p>
      </div>
      <div className="toolbar">
        <div className="chips">
          <button type="button" className="chipbtn" aria-pressed={!c} onClick={() => set("c", "")}>Tüm ülkeler</button>
          {countries.map(k => <button key={k.code} type="button" className="chipbtn" aria-pressed={c === k.code} onClick={() => set("c", k.code)}><Flag c={k} /> {k.name}</button>)}
        </div>
        <div className="chips">
          <button type="button" className="chipbtn" aria-pressed={!kind} onClick={() => set("kind", "")}>Hepsi</button>
          <button type="button" className="chipbtn" aria-pressed={kind === "application"} onClick={() => set("kind", "application")}>Başvuru dönemleri</button>
          <button type="button" className="chipbtn" aria-pressed={kind === "scholarship"} onClick={() => set("kind", "scholarship")}>Burs çağrıları</button>
          <button type="button" className="chipbtn" aria-pressed={kind === "general"} onClick={() => set("kind", "general")}>Sınavlar</button>
          {shortlist.length > 0 && <button type="button" className="chipbtn" aria-pressed={kind === "todo"} onClick={() => set("kind", "todo")}>Yapılacaklar</button>}
        </div>
        <div className="chips" role="group" aria-label="Görünüm">
          <button type="button" className="chipbtn" aria-pressed={viewMode === "akis"} onClick={() => set("v", "")}>Akış</button>
          <button type="button" className="chipbtn" aria-pressed={viewMode === "ay"} onClick={() => set("v", "ay")}>Ay görünümü</button>
        </div>
        <label className="check"><input type="checkbox" checked={mine} onChange={e => set("sl", e.target.checked ? "1" : "")} /> Yalnızca kısa listemdeki okullar</label>
        <label className="check"><input type="checkbox" checked={past} onChange={e => set("past", e.target.checked ? "1" : "")} /> Geçmişi göster</label>
        <button type="button" className="btn primary push" onClick={exportIcs} disabled={!events.length}>Takvime aktar (.ics)</button>
      </div>
      {viewMode === "ay" ? <MonthGrid events={events} hidePast={!past} /> : <Timeline events={events} hidePast={!past} />}
    </>
  );
}
