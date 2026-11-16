// Turns country timelines, program/university intake rounds and scholarship calls into one list of calendar events.
import type { Checklist, Country, Funding } from "../schema";
import type { Profile } from "./eligibility";
import { hintCountries, itemTargetDate, type HintCtx } from "./checklist";
import { audienceApplies, type ProgramView } from "./programs";
import { allCalls, hostsOf } from "./scholarships";
import { TERM_LABEL } from "./text";
import { countdown, daysBetween, iso, parseD, type Countdown } from "./dates";

export interface CalEvent {
  uid: string;
  s: string;
  e?: string;
  t: string;
  d?: string;
  k: "kesin" | "tahmin";
  /** absent for scholarships that span several countries */
  country?: Country;
  /** study countries of a scholarship event (for the country filter) */
  hosts?: string[];
  href?: string;
  /** program keys this event applies to (for shortlist filtering) */
  keys: string[];
  kind: "general" | "application" | "scholarship" | "todo";
}

/** One event per scholarship call; single-country schemes carry that country's flag. */
export function scholarshipEvents(fundings: Funding[], countries: Country[]): CalEvent[] {
  const byCode = new Map(countries.map(c => [c.code, c]));
  return fundings.flatMap(f =>
    allCalls(f).flatMap(({ call, program }, i) => {
      if (!call.open && !call.deadline) return [];
      const hosts = program ? program.countries : hostsOf(f);
      const what = [program?.short, call.name].filter(Boolean).join(" · ");
      return [{
        uid: `fund-${f.id}-${i}`,
        s: call.open ?? call.deadline!,
        e: call.open && call.deadline ? call.deadline : undefined,
        t: `${f.name}${what ? ` (${what})` : ""}: ${call.cycle}`,
        d: call.open && !call.deadline ? "Açılış tarihi; son gün henüz bilinmiyor." : !call.open && call.deadline ? "Son başvuru günü." : undefined,
        k: call.status,
        country: hosts.length === 1 ? byCode.get(hosts[0]) : undefined,
        hosts,
        href: `/burs/${f.id}`,
        keys: [],
        kind: "scholarship" as const,
      }];
    }),
  );
}

export function buildCalendar(views: ProgramView[], countries: Country[], fundings: Funding[] = [], nonEU = true): CalEvent[] {
  const out: CalEvent[] = [];
  for (const c of countries)
    c.timeline.forEach((ev, i) =>
      out.push({ uid: `tl-${c.code}-${i}`, s: ev.s, e: ev.e, t: ev.t, d: ev.d, k: ev.k, country: c, kind: "general", keys: ev.uni ? views.filter(v => v.uni.id === ev.uni).map(v => v.key) : [], href: ev.uni ? `/okul/${ev.uni}` : undefined }),
    );

  // university-wide rounds become one event per school; program overrides one event per program.
  // Joint masters from scholarship records already appear through their scheme's calls.
  const seen = new Set<string>();
  for (const v of views) {
    if (v.funded) continue;
    const own = !!v.program.intakes;
    for (const intake of v.intakes) {
      if (intake.offered === "no") continue;
      intake.rounds.forEach((r, i) => {
        if (!r.open && !r.deadline) return;
        if (!audienceApplies(r.audience ?? "all", nonEU)) return;
        const scope = own ? v.key : v.uni.id;
        const uid = `app-${scope}-${intake.term}-${intake.cycle}-${i}`.replace(/\//g, "_");
        const term = v.country.terms[intake.term]?.name ?? TERM_LABEL[intake.term];
        const existing = out.find(e => e.uid === uid);
        if (seen.has(uid)) {
          existing?.keys.push(v.key);
          return;
        }
        seen.add(uid);
        out.push({
          uid,
          s: r.open ?? r.deadline!,
          e: r.open && r.deadline ? r.deadline : undefined,
          t: `${v.uni.short}${own ? ` · ${v.program.name}` : ""}: ${term} ${intake.cycle} başvurusu${r.name !== "normal" ? ` (${r.name})` : ""}`,
          d: r.open && !r.deadline ? "Açılış tarihi; son gün henüz bilinmiyor." : !r.open && r.deadline ? "Son başvuru günü." : undefined,
          k: intake.status,
          country: v.country,
          href: own ? `/program/${v.key}` : `/okul/${v.uni.id}`,
          keys: [v.key],
          kind: "application",
        });
      });
    }
  }
  out.push(...scholarshipEvents(fundings, countries));
  return out.sort((a, b) => a.s.localeCompare(b.s));
}

/** One dated row of a calendar list: a window [s, e] gives an opening and a closing row. */
export interface DatedEntry<E> {
  ev: E;
  /** the date this row stands for */
  date: string;
  role: "single" | "start" | "end";
}

// on the same day a closing window comes before a single date, an opening after both
const ROLE_ORDER: Record<DatedEntry<unknown>["role"], number> = { end: 0, single: 1, start: 2 };

/**
 * Calendar rows sorted strictly by their own date. A window is split into its opening and its last day, so every row
 * sits in the month and on the day it shows; with `hidePast`, rows before `T` are left out (an open window keeps its
 * closing row only).
 */
export function datedEntries<E extends { s: string; e?: string; t: string }>(events: E[], opts: { T?: Date; hidePast?: boolean } = {}): DatedEntry<E>[] {
  const out: DatedEntry<E>[] = [];
  for (const ev of events) {
    if (ev.e && ev.e !== ev.s) out.push({ ev, date: ev.s, role: "start" }, { ev, date: ev.e, role: "end" });
    else out.push({ ev, date: ev.s, role: "single" });
  }
  const from = opts.hidePast && opts.T ? iso(opts.T) : null;
  return out
    .filter(x => !from || x.date >= from)
    .sort((a, b) => a.date.localeCompare(b.date) || ROLE_ORDER[a.role] - ROLE_ORDER[b.role] || a.ev.t.localeCompare(b.ev.t, "tr"));
}

/** Countdown of one row: days to the opening, to the last day, or to the single date. */
export function entryCountdown(x: DatedEntry<{ s: string; e?: string }>, T: Date, soonDays = 21): Countdown {
  const days = daysBetween(T, parseD(x.date));
  const past = days < 0;
  if (x.role === "single") return countdown(x.ev.s, undefined, T, soonDays);
  if (x.role === "start") {
    const text = past ? "açıldı" : days === 0 ? "bugün açılıyor" : `${days} gün sonra açılıyor`;
    return { text, past, soon: !past && days <= soonDays, days };
  }
  const open = daysBetween(T, parseD(x.ev.s)) <= 0;
  const text = past ? "geçti" : days === 0 ? "bugün bitiyor" : open ? `${days} gün kaldı` : `${days} gün sonra`;
  return { text, past, soon: !past && days <= soonDays, days };
}

/** Turns uncompleted checklist tasks with a relative `when` offset into concrete calendar events based on the user's shortlist. */
export function checklistEvents(list: Checklist | null | undefined, shortlist: ProgramView[], countries: Country[], fundings: Funding[], profile: Profile, done: Record<string, boolean>, T: Date): CalEvent[] {
  if (!list || !shortlist.length) return [];
  const allCodes = countries.map(c => c.code);
  const byCode = new Map(countries.map(c => [c.code, c]));
  const ctx: HintCtx = { shortlist, profile, countries, fundings, T };
  const out: CalEvent[] = [];
  for (const item of list.items) {
    if (item.kind !== "task" || done[item.id]) continue;
    const codes = hintCountries(item, allCodes);
    const target = itemTargetDate(item, codes, ctx);
    if (!target) continue;
    out.push({
      uid: `todo-${item.id}`,
      s: target.date,
      t: `Yapılacaklar: ${item.title}`,
      d: `${item.when ? `${item.when} · ` : ""}En erken son başvuru: ${target.program} (${target.deadline})`,
      k: "tahmin",
      country: codes.length === 1 ? byCode.get(codes[0]) : undefined,
      hosts: codes,
      href: "/yapilacaklar",
      keys: shortlist.filter(v => codes.includes(v.country.code)).map(v => v.key),
      kind: "todo",
    });
  }
  return out.sort((a, b) => a.s.localeCompare(b.s));
}
