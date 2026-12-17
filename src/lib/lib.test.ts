import { describe, expect, it } from "vitest";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { Readable } from "node:stream";
import type { IncomingMessage, ServerResponse } from "node:http";
import { notesPlugin } from "../../scripts/notes-plugin";
import { qaFilter, qaGroups, qaTitle, qaTopics } from "./qa";
import { applyQaEdits, cleanQaEdits, deletedQa, isQaEdited, mergeQaEdits, parseSourceLines, qaEditFromDraft, sourceLines, type QaEditable } from "./qaedit";
import { applyLinks, memberSign, UNI_ASSIST_URL, uniAssistSummary } from "./apply";
import { continueNumberedList, deletedNotes, filterLinkGroups, mergeNotes, nextIsoAfter, noteSnippet, noteStats, noteTitle, notesDiffer, notesMarkdown, parseNoteBlocks, parseNoteInline, reorderNotesList, restoreDeletedNote, softDeleteNote, visibleNotes, type LinkGroup, type Note } from "./notes";
import { noteLink } from "../pages/Notes";
import { EMPTY_USER, hasUserData, isNewer, mergeUser, parseBackup, pickUser, summarizeBackup, userDiffer, docId, isDocDone, type UserData } from "./userdata";
import { bavarian, checkRequirements, ectsFor, EMPTY_PROFILE, isProfileEmpty, minAles } from "./eligibility";
import { audienceApplies, buildFundedViews, dedupeLinks, nextDeadline, pastDeadlines, pickProgramSources, programHref, schoolHref, singleTermOnly } from "./programs";
import { yearlyCost } from "./cost";
import { buildIcs } from "./ics";
import { countdown, parseD, urgency, windowProgress } from "./dates";
import { checklistHint, firstOpenPhase, itemTargetDate, progress, sectionOf, whenOffsetDays } from "./checklist";
import { median, mergeTables, rankingRows, rankTier, rankValue, sortRankingRows, sourceMismatches } from "./rank";
import { applyFilters, DEFAULT_FILTERS, derive, isHidden, matchesSchoolTier, parseFilters, serializeFilters } from "./filters";
import { filterUnverified, parseUnverified } from "./unverified";
import { DEFAULT_FUNDING_FILTERS, eurPerMonth, filterQuotas, fundingCheck, hostsOf, matchFunding, nextCall, parseFundingFilters, programCheck, programPath, quotaSum, serializeFundingFilters, sortFundings } from "./scholarships";
import { buildCalendar, datedEntries, entryCountdown, scholarshipEvents } from "./calendar";
import { fold, locative, norm, splitNotePoints } from "./text";
import { matchesQuery } from "./filters";
import { parseDataset } from "../data/dataset";
import { fmtMoney } from "./money";
import { toeflAtLeast, toeflAtMost, toeflBand, toeflBandRange } from "./toefl";
import { examKind, examLabel } from "./exam";
import { getTheme, isThemeId, parseThemeChoice, resolveTheme, THEMES, THEME_IDS } from "./themes";
import { pastSummary } from "../components/ProgramRow";
import type { ChecklistItem, Country, Funding, Fx, Intake, QuotaRow, RankingTable } from "../schema";
import type { ProgramView } from "./programs";

const ituTiers = { default: 80, tiers: [{ gpa: 2.75, ales: 80 }, { gpa: 2.6, ales: 85 }] };

describe("minAles", () => {
  it("applies GPA tiers (İTÜ Bilgisayar)", () => {
    expect(minAles(ituTiers, 3.0)).toBe(80);
    expect(minAles(ituTiers, 2.75)).toBe(80);
    expect(minAles(ituTiers, 2.65)).toBe(85);
    expect(minAles(ituTiers, 2.5)).toBeNull();
    expect(minAles(ituTiers, undefined)).toBe(80);
    expect(minAles(70, 1.0)).toBe(70);
  });
});

describe("bavarian", () => {
  it("converts a Turkish 4.0 GPA with Nmax=4, Nmin=1", () => {
    expect(bavarian(2.75, 4, 1)).toBe(2.25);
    expect(bavarian(4, 4, 1)).toBe(1);
    expect(bavarian(1, 4, 1)).toBe(4);
  });
});

describe("checkRequirements", () => {
  const de = { gpaConversion: { method: "bavarian", nMax: 4, nMin: 1, status: "tahmin", note: "" } } as unknown as Country;
  it("ALES near/fail/ok", () => {
    const req = { ales: { min: ituTiers } };
    expect(checkRequirements(req, { ...EMPTY_PROFILE, gpa: 2.65, ales: 82 }).overall).toBe("near");
    expect(checkRequirements(req, { ...EMPTY_PROFILE, gpa: 2.65, ales: 70 }).overall).toBe("fail");
    expect(checkRequirements(req, { ...EMPTY_PROFILE, gpa: 3.2, ales: 81 }).overall).toBe("ok");
    expect(checkRequirements(req, { ...EMPTY_PROFILE, gpa: 3.2 }).overall).toBe("unknown");
  });
  it("English: any accepted test is enough", () => {
    const req = { english: { ielts: 6.5, toefl: 88 } };
    expect(checkRequirements(req, { ...EMPTY_PROFILE, toefl: 90 }).overall).toBe("ok");
    expect(checkRequirements(req, { ...EMPTY_PROFILE, ielts: 6.0 }).overall).toBe("near");
    expect(checkRequirements(req, { ...EMPTY_PROFILE, yds: 90 }).overall).toBe("unknown");
  });
  it("German grade ceiling", () => {
    const req = { gpa: { deMax: 2.5, scale: 4 as const } };
    expect(checkRequirements(req, { ...EMPTY_PROFILE, gpa: 2.75 }, de).overall).toBe("ok");
    expect(checkRequirements(req, { ...EMPTY_PROFILE, gpa: 2.4 }, de).overall).toBe("near");
    expect(checkRequirements(req, { ...EMPTY_PROFILE, gpa: 2.0 }, de).overall).toBe("fail");
  });
  it("GRE: every section with a minimum counts", () => {
    const req = { gre: { policy: "required" as const, minQuant: 162, minVerbal: 151 } };
    expect(checkRequirements(req, { ...EMPTY_PROFILE, greQ: 165, greV: 152 }).overall).toBe("ok");
    expect(checkRequirements(req, { ...EMPTY_PROFILE, greQ: 165, greV: 149 }).overall).toBe("near");
    expect(checkRequirements(req, { ...EMPTY_PROFILE, greQ: 170, greV: 145 }).overall).toBe("fail");
    expect(checkRequirements(req, { ...EMPTY_PROFILE, greQ: 165 }).overall).toBe("unknown");
    expect(checkRequirements(req, { ...EMPTY_PROFILE, greQ: 150 }).overall).toBe("fail");
    expect(checkRequirements(req, EMPTY_PROFILE).items[0].need).toBe("GRE Quant ≥ 162, Verbal ≥ 151");
    const aw = { gre: { policy: "required" as const, minWriting: 3.5 } };
    expect(checkRequirements(aw, { ...EMPTY_PROFILE, greQ: 160, greV: 150, greAW: 3.0 }).overall).toBe("near");
    expect(checkRequirements(aw, { ...EMPTY_PROFILE, greQ: 160, greV: 150, greAW: 2.5 }).overall).toBe("fail");
  });
  it("not-required ALES alone gives no verdict, and does not spoil one", () => {
    expect(checkRequirements({ ales: { notRequired: true } }, EMPTY_PROFILE).overall).toBe("none");
    expect(checkRequirements({ ales: { notRequired: true }, gpa: { min: 2.5, scale: 4 as const } }, { ...EMPTY_PROFILE, gpa: 2.75 }).overall).toBe("ok");
  });
  it("lists requirements that exist only as text", () => {
    const r = checkRequirements({ gpa: { min: 2.5, scale: 4 as const }, english: { note: "B2" }, ects: { areas: [], note: "CS lisansı" }, workExperience: "1 yıl" }, { ...EMPTY_PROFILE, gpa: 2.75 });
    expect(r.overall).toBe("ok");
    expect(r.unchecked).toEqual(["İngilizce", "Ders uyumu", "İş deneyimi"]);
    expect(checkRequirements({ english: { ielts: 6.5 } }, EMPTY_PROFILE).unchecked).toEqual([]);
  });
});

describe("intakes", () => {
  const T = parseD("2026-10-24");
  const intakes: Intake[] = [
    { term: "winter", cycle: "2027-28", offered: "yes", status: "kesin", rounds: [{ name: "AB dışı", deadline: "2027-05-31", audience: "non-eu" }, { name: "eski", deadline: "2026-07-15", audience: "all" }] },
    { term: "summer", cycle: "2027", offered: "no", status: "kesin", rounds: [{ name: "normal", deadline: "2026-11-30", audience: "all" }] },
  ];
  it("next deadline skips past rounds and closed terms", () => {
    expect(nextDeadline(intakes, T)?.date).toBe("2027-05-31");
    expect(pastDeadlines(intakes, T).map(p => p.date)).toEqual(["2026-07-15"]);
  });
  it("pastDeadlines orders most recent first, ignores open-only or today deadlines, and respects nonEU", () => {
    const mixed: Intake[] = [
      { term: "summer", cycle: "2027", offered: "yes", status: "kesin", rounds: [{ name: "1. dönem", open: "2026-10-01", deadline: "2026-11-01", audience: "all" }, { name: "2. dönem", open: "2026-12-15", deadline: "2027-01-15", audience: "eu" }] },
      { term: "fall", cycle: "2027-28", offered: "yes", status: "tahmin", rounds: [{ name: "açık", open: "2026-10-01", audience: "all" }, { name: "bugün", deadline: "2026-12-01", audience: "all" }, { name: "erken", deadline: "2026-11-20", audience: "non-eu" }, { name: "ab-geçti", deadline: "2026-11-25", audience: "eu" }] },
      { term: "winter", cycle: "2026-27", offered: "no", status: "kesin", rounds: [{ name: "kapalı", deadline: "2026-08-01", audience: "all" }] },
    ];
    const ref = parseD("2026-12-01");
    expect(pastDeadlines(mixed, ref, true).map(p => p.date)).toEqual(["2026-11-20", "2026-11-01"]);
    expect(pastDeadlines(mixed, ref, false).map(p => p.date)).toEqual(["2026-11-25", "2026-11-01"]);
    expect(nextDeadline(mixed, ref, true)?.date).toBe("2026-12-01");
  });
  it("skips rounds meant for the other group of applicants", () => {
    const two: Intake[] = [{ term: "winter", cycle: "2027-28", offered: "yes", status: "kesin", rounds: [{ name: "AB", deadline: "2027-07-15", audience: "eu" }, { name: "AB dışı", deadline: "2027-05-31", audience: "non-eu" }, { name: "erken", deadline: "2027-08-01", audience: "all" }] }];
    expect(nextDeadline(two, T, true)?.date).toBe("2027-05-31");
    expect(nextDeadline(two, T, false)?.date).toBe("2027-07-15");
    expect(nextDeadline(two, T)?.date).toBe("2027-05-31");
    expect(audienceApplies("tr", true)).toBe(true);
    expect(audienceApplies("tr", false)).toBe(false);
  });
  it("detects winter-only programs", () => {
    expect(singleTermOnly(intakes)).toBe(true);
    expect(singleTermOnly([intakes[0]])).toBe(false);
  });
});

describe("yearlyCost", () => {
  const fx: Fx = { date: "2026-10-23", source: "", perEUR: { EUR: 1, TRY: 50 } };
  const view = (costs: ProgramView["costs"]) => ({ costs }) as ProgramView;
  it("adds semester and regional fees for non-EU applicants", () => {
    const c = yearlyCost(
      view({
        tuition: { kind: "free" },
        semesterFee: { amount: 150, currency: "EUR", per: "semester" },
        regionalFee: { region: "Baden-Württemberg", fee: { amount: 1500, currency: "EUR", per: "semester" }, appliesTo: "non-eu", status: "kesin" },
      }),
      fx,
      true,
    );
    expect(c.eurPerYear).toBe(3300);
    expect(c.hasRegionalFee).toBe(true);
    const euOnly = view({ tuition: { kind: "free" }, regionalFee: { region: "BW", fee: { amount: 1500, currency: "EUR", per: "semester" }, appliesTo: "non-eu", status: "kesin" } });
    expect(yearlyCost(euOnly, fx, false).eurPerYear).toBe(0);
  });
  it("tells tuition-free from costing nothing", () => {
    const de = yearlyCost(view({ tuition: { kind: "free" }, semesterFee: { amount: 150, currency: "EUR", per: "semester" } }), fx, true);
    expect(de.tuitionFree).toBe(true);
    expect(de.free).toBe(false);
    expect(yearlyCost(view({ tuition: { kind: "free" } }), fx, true).free).toBe(true);
    expect(yearlyCost(view({ tuition: { kind: "paid", fee: { amount: 1, currency: "EUR", per: "year" } } }), fx, true).tuitionFree).toBe(false);
  });
  it("applies an EU-only regional fee to EU applicants only", () => {
    const v = view({ tuition: { kind: "free" }, regionalFee: { region: "X", fee: { amount: 100, currency: "EUR", per: "year" }, appliesTo: "eu", status: "kesin" } });
    expect(yearlyCost(v, fx, false).eurPerYear).toBe(100);
    expect(yearlyCost(v, fx, true).eurPerYear).toBe(0);
  });
  it("spreads a whole-program fee over the program's length", () => {
    const costs = { tuition: { kind: "paid" as const, fee: { amount: 8000, currency: "EUR" as const, per: "total" as const } } };
    expect(yearlyCost({ costs, program: { durationSemesters: 4 } } as ProgramView, fx, true).eurPerYear).toBe(4000);
    expect(yearlyCost(view(costs), fx, true).eurPerYear).toBeNull();
  });
  it("converts TRY and returns null for unknown tuition", () => {
    expect(yearlyCost(view({ tuition: { kind: "paid", fee: { amount: 100000, currency: "TRY", per: "year" } } }), fx, true).eurPerYear).toBe(2000);
    expect(yearlyCost(view({ tuition: { kind: "varies" } }), fx, true).eurPerYear).toBeNull();
  });
});

describe("countdown & ics", () => {
  const T = parseD("2026-10-24");
  it("countdown", () => {
    expect(countdown("2026-10-01", "2026-10-20", T).past).toBe(true);
    expect(countdown(undefined, "2026-11-27", T).text).toBe("34 gün kaldı");
    expect(countdown("2026-11-10", "2027-01-26", T).text).toBe("17 gün sonra açılıyor");
  });
  it("ics folds long lines at 75 octets without splitting a character", () => {
    const s = buildIcs([{ uid: "a", start: "2026-11-27", title: "ş".repeat(60) }], new Date("2026-10-24T00:00:00Z"));
    const lines = s.split("\r\n");
    expect(Math.max(...lines.map(l => new TextEncoder().encode(l).length))).toBeLessThanOrEqual(75);
    expect(lines.filter(l => l.startsWith(" ")).length).toBe(1);
    expect(s.replace(/\r\n /g, "")).toContain("SUMMARY:" + "ş".repeat(60));
  });
  it("ics uses exclusive end dates and escapes text", () => {
    const s = buildIcs([{ uid: "a", start: "2026-11-27", title: "Sabancı, bahar" }], new Date("2026-10-24T00:00:00Z"));
    expect(s).toContain("DTSTART;VALUE=DATE:20261127");
    expect(s).toContain("DTEND;VALUE=DATE:20261128");
    expect(s).toContain("SUMMARY:Sabancı\\, bahar");
  });
});

describe("calendar rows", () => {
  const T = parseD("2026-11-17");
  const evs = [
    { s: "2026-11-16", e: "2027-01-12", t: "EDISS" },
    { s: "2026-10-14", e: "2026-11-22", t: "Özyeğin" },
    { s: "2026-11-01", e: "2026-12-15", t: "Bochum" },
    { s: "2026-11-29", t: "ALES" },
    { s: "2026-11-20", t: "Burs" },
    { s: "2026-11-22", t: "Açılan" , e: "2026-12-01" },
  ];
  it("splits windows into an opening and a closing row and sorts strictly by date", () => {
    const rows = datedEntries(evs).map(x => `${x.date} ${x.role} ${x.ev.t}`);
    expect(rows).toEqual([
      "2026-10-14 start Özyeğin",
      "2026-11-01 start Bochum",
      "2026-11-16 start EDISS",
      "2026-11-20 single Burs",
      "2026-11-22 end Özyeğin",
      "2026-11-22 start Açılan",
      "2026-11-29 single ALES",
      "2026-12-01 end Açılan",
      "2026-12-15 end Bochum",
      "2027-01-12 end EDISS",
    ]);
  });
  it("hides rows before today, so an open window keeps only its last day", () => {
    const rows = datedEntries(evs, { T, hidePast: true }).map(x => `${x.date} ${x.role} ${x.ev.t}`);
    expect(rows[0]).toBe("2026-11-20 single Burs");
    expect(rows.filter(r => r.includes("Bochum"))).toEqual(["2026-12-15 end Bochum"]);
    expect(rows).toHaveLength(7);
  });
  it("counts down to the date each row stands for", () => {
    const rows = datedEntries(evs);
    const text = (t: string, role: string) => entryCountdown(rows.find(x => x.ev.t === t && x.role === role)!, T).text;
    expect(text("Bochum", "end")).toBe("28 gün kaldı");
    expect(text("Bochum", "start")).toBe("açıldı");
    expect(text("Açılan", "start")).toBe("5 gün sonra açılıyor");
    expect(text("Açılan", "end")).toBe("14 gün sonra");
    expect(text("Burs", "single")).toBe("3 gün sonra");
    expect(entryCountdown(rows.find(x => x.ev.t === "Özyeğin" && x.role === "end")!, T)).toMatchObject({ days: 5, soon: true, past: false });
  });
});

describe("rankTier", () => {
  it("splits at 100 and 200, reading ties and bands by their first number", () => {
    expect(rankTier("25")).toBe("top");
    expect(rankTier("=45")).toBe("top");
    expect(rankTier("=101")).toBe("mid");
    expect(rankTier("176–200")).toBe("mid");
    expect(rankTier("=201")).toBe("low");
    expect(rankTier("2001+")).toBe("low");
    expect(rankTier("Reporter")).toBeUndefined();
  });
});

describe("ranking table", () => {
  it("reads bands by their midpoint and open bands by their floor", () => {
    expect(rankValue("25")).toBe(25);
    expect(rankValue("=143")).toBe(143);
    expect(rankValue("301–325")).toBe(313);
    expect(rankValue("51–75")).toBe(63);
    expect(rankValue("1401+")).toBe(1401);
    expect(rankValue("Reporter")).toBeUndefined();
  });
  it("takes the median of what is there", () => {
    expect(median([3, 1, 2])).toBe(2);
    expect(median([1, 2, 3, 4])).toBe(2.5);
    expect(median([])).toBeUndefined();
  });
  const table: RankingTable = {
    country: "de",
    sources: ["a", "b", "c"].map(id => ({ id, name: id, short: id, edition: "2026", kind: "overall" as const, publisher: "x", url: "https://x.org", retrievedAt: "2026-10-28" })),
    entries: [
      { id: "x", name: "X", short: "X", city: "", ranks: { a: "90", b: "301–325", c: "=40" } },
      { id: "y", name: "Y", short: "Y", city: "", ranks: { a: "25", c: "1401+" } },
      { id: "z", name: "Z", short: "Z", city: "", ranks: { b: "10" } },
      { id: "w", name: "W", short: "W", city: "", ranks: {} },
    ],
  };
  it("keeps rows ranked in at least one shown list and sorts missing values last", () => {
    const rows = rankingRows(table, ["a", "c"]);
    expect(rows.map(r => r.entry.id)).toEqual(["x", "y"]);
    expect(rows[0].median).toBe(65);
    expect(rows[1].median).toBe(713);
    const all = rankingRows(table, ["a", "b", "c"]);
    // z has the best median but sits in 1 of 3 lists, so it follows x and y
    expect(sortRankingRows(all, "median").map(r => r.entry.id)).toEqual(["x", "y", "z"]);
    expect(sortRankingRows(all, 0).map(r => r.entry.id)).toEqual(["y", "x", "z"]);
    expect(sortRankingRows(all, 1).map(r => r.entry.id)).toEqual(["z", "x", "y"]);
  });
  it("merges country tables into one and remembers each row's country", () => {
    const other: RankingTable = { ...table, country: "it", entries: [{ ...table.entries[1], id: "x" }] };
    const m = mergeTables([{ ...table, entries: [table.entries[0]] }, other]);
    expect(m.table.entries.map(e => e.id)).toEqual(["de/x", "it/x"]);
    expect(m.countryOf.get("it/x")).toBe("it");
    expect(m.table.sources.map(s => s.id)).toEqual(["a", "b", "c"]);
    expect(mergeTables([]).table.entries).toEqual([]);
  });
  it("flags tables whose lists differ from the first table's", () => {
    const other: RankingTable = { ...table, country: "it", sources: table.sources.map(s => (s.id === "b" ? { ...s, edition: "2025" } : s)) };
    expect(sourceMismatches([table, other])).toEqual(["it: b"]);
    expect(sourceMismatches([table, { ...table, country: "at", sources: table.sources.slice(0, 2) }])).toEqual(["at: liste sırası"]);
    expect(sourceMismatches([table, { ...table, country: "tr" }])).toEqual([]);
  });
});

describe("school tier filters", () => {
  const odtu = { topTier: true, rankings: { theWorld: { year: 2027, rank: "326–350" } } };
  const tum = { topTier: false, rankings: { theWorld: { year: 2027, rank: "25" } } };
  const fau = { topTier: false, rankings: { theWorld: { year: 2027, rank: "=201" } } };
  const mef = { topTier: false, rankings: {} };
  it("filters by the Turkish pick list or by world rank", () => {
    expect([odtu, tum, fau, mef].map(u => matchesSchoolTier(u, true, null))).toEqual([true, false, false, false]);
    expect([odtu, tum, fau, mef].map(u => matchesSchoolTier(u, false, 250))).toEqual([false, true, true, false]);
    expect([odtu, tum, fau, mef].map(u => matchesSchoolTier(u, false, 100))).toEqual([false, true, false, false]);
  });
  it("with both on, either one is enough", () => {
    expect([odtu, tum, fau, mef].map(u => matchesSchoolTier(u, true, 250))).toEqual([true, true, true, false]);
    expect(matchesSchoolTier(mef, false, null)).toBe(true);
  });
  it("round-trips through the URL", () => {
    const f = { ...DEFAULT_FILTERS, top: true, rank: 250 };
    expect(serializeFilters(f).toString()).toBe("top=1&rank=250");
    expect(parseFilters(serializeFilters(f))).toEqual(f);
  });
});

describe("deadline progress", () => {
  const T = parseD("2026-10-25");
  it("measures the elapsed share of an application window", () => {
    expect(windowProgress("2026-10-01", "2026-11-30", T)).toBeCloseTo(24 / 60);
    expect(windowProgress("2026-11-01", "2026-11-30", T)).toBe(0);
    expect(windowProgress("2026-09-01", "2026-10-01", T)).toBe(1);
    expect(windowProgress(undefined, "2026-11-30", T)).toBeNull();
    expect(windowProgress("2026-11-30", "2026-11-30", T)).toBeNull();
  });
  it("bands days left", () => {
    expect(urgency(-1)).toBe("past");
    expect(urgency(0)).toBe("urgent");
    expect(urgency(21)).toBe("urgent");
    expect(urgency(45)).toBe("near");
    expect(urgency(46)).toBe("calm");
  });
});

describe("scholarships", () => {
  const T = parseD("2026-10-26");
  const base: Funding = {
    id: "x", name: "X", provider: "P", category: "de", hostCountries: ["de"], summary: "", level: "partial", tuition: "not-covered",
    extras: [], blockedAccount: "replaces", turkish: "yes", cs: "yes", calls: [], howToApply: [], notes: [], programs: [], links: [], sources: [{ label: "s", url: "https://a.b" }], verifiedAt: "2026-10-26",
  };
  const em: Funding = {
    ...base, id: "em", name: "Erasmus Mundus", category: "eu", hostCountries: ["fi"], level: "full", blockedAccount: "replaces",
    calls: [{ cycle: "2026-27", deadline: "2026-01-12", status: "kesin" }],
    programs: [
      { id: "a", name: "A", short: "A", fields: ["ai"], countries: ["fi", "se"], partners: "Åbo Akademi", scholarships: "yes", calls: [{ cycle: "2027-28", open: "2026-11-16", deadline: "2027-01-12", status: "kesin" }], link: "https://a.b" },
      { id: "b", name: "B", short: "B", fields: ["data"], countries: ["it"], partners: "", scholarships: "no", calls: [{ cycle: "2027-28", deadline: "2026-12-01", status: "kesin" }], link: "https://a.b" },
      { id: "c", name: "C", short: "C", fields: ["sec"], countries: ["no"], partners: "", scholarships: "unknown", calls: [{ cycle: "2027-28", open: "2026-11-01", status: "tahmin" }], link: "https://a.b" },
    ],
  };
  it("next call skips past calls and programs without scholarships, and uses an opening date when no deadline is known", () => {
    const n = nextCall(em, T);
    expect(n?.date).toBe("2026-11-01");
    expect(n?.kind).toBe("open");
    expect(n?.program?.id).toBe("c");
    expect(nextCall({ ...em, programs: em.programs.slice(0, 2) }, T)?.date).toBe("2027-01-12");
    expect(nextCall(base, T)).toBeNull();
  });
  it("filters quota lines by level and country and sums their places", () => {
    const q = (code: string, level: QuotaRow["level"], countries: string[], n = 1): QuotaRow => ({ code, body: "MEB", area: "Siber Güvenlik", group: "G", n, level, countries, post: "Mühendis" });
    const rows = [q("1", "msc", ["de", "nl"]), q("2", "msc-phd", ["de"], 3), q("3", "phd", ["us"])];
    expect(filterQuotas(rows, "", "").length).toBe(3);
    expect(filterQuotas(rows, "", "de").map(r => r.code)).toEqual(["1", "2"]);
    expect(filterQuotas(rows, "msc", "us")).toEqual([]);
    expect(quotaSum(filterQuotas(rows, "", "de"))).toBe(4);
  });
  it("collects the study countries of all programs", () => {
    expect(hostsOf(em).sort()).toEqual(["fi", "it", "no", "se"]);
  });
  it("checks a program's own requirements and builds its page path", () => {
    const p = { ...em.programs[0], admission: { english: { ielts: 6.5 } } };
    expect(programCheck(p, { ...EMPTY_PROFILE, ielts: 7 }).overall).toBe("ok");
    expect(programCheck(p, { ...EMPTY_PROFILE, ielts: 6 }).overall).toBe("near");
    expect(programCheck(em.programs[1], { ...EMPTY_PROFILE, ielts: 7 }).overall).toBe("none");
    expect(programPath(em, em.programs[0])).toBe("/burs/em/a");
  });
  it("filters by blocked account, full funding, country, search and open calls", () => {
    const tev = { ...base, id: "tev", blockedAccount: "replaces" as const };
    const ds = { ...base, id: "ds", name: "Deutschlandstipendium", blockedAccount: "partial" as const, level: "small" as const };
    const se = { ...base, id: "se", name: "SI", turkish: "no" as const, hostCountries: ["se"], level: "full" as const };
    const f = (p: Partial<typeof DEFAULT_FUNDING_FILTERS>) => [tev, ds, se, em].filter(x => matchFunding(x, { ...DEFAULT_FUNDING_FILTERS, ...p }, T)).map(x => x.id);
    expect(f({ ba: true })).toEqual(["tev", "se", "em"]);
    expect(f({ full: true, tr: true })).toEqual(["em"]);
    expect(f({ host: "se" })).toEqual(["se", "em"]);
    expect(f({ q: "åbo" })).toEqual(["em"]);
    expect(f({ q: "DEUTSCHLAND" })).toEqual(["ds"]);
    expect(f({ open: true })).toEqual(["em"]);
    expect(f({ cat: "eu" })).toEqual(["em"]);
  });
  it("round-trips filters through the URL and drops unknown values", () => {
    const ff = { ...DEFAULT_FUNDING_FILTERS, cat: "it" as const, host: "it", ba: true, open: true };
    expect(serializeFundingFilters(ff).toString()).toBe("cat=it&host=it&ba=1&open=1");
    expect(parseFundingFilters(serializeFundingFilters(ff))).toEqual(ff);
    expect(parseFundingFilters(new URLSearchParams("cat=xx&host=Germany"))).toEqual(DEFAULT_FUNDING_FILTERS);
    expect(parseFundingFilters(new URLSearchParams("cat=gulf&host=qa"))).toEqual({ ...DEFAULT_FUNDING_FILTERS, cat: "gulf", host: "qa" });
  });
  it("sorts schemes open to Turkish citizens and full scholarships first", () => {
    const a = { ...base, id: "a", name: "A", turkish: "no" as const, level: "full" as const };
    const b = { ...base, id: "b", name: "B", level: "small" as const };
    const c = { ...base, id: "c", name: "C", level: "full" as const };
    expect(sortFundings([a, b, c]).map(x => x.id)).toEqual(["c", "b", "a"]);
    const fx: Fx = { date: "2026-10-23", source: "", perEUR: { EUR: 1 } };
    const low = { ...base, id: "low", name: "Avicenna", stipend: { amount: 844, currency: "EUR" as const, per: "month" as const } };
    const high = { ...base, id: "high", name: "TEV-DAAD", stipend: { amount: 992, currency: "EUR" as const, per: "month" as const } };
    const none = { ...base, id: "none", name: "Böll" };
    expect(sortFundings([none, low, high], fx).map(x => x.id)).toEqual(["high", "low", "none"]);
  });
  it("converts stipends to euros per month", () => {
    const fx: Fx = { date: "2026-10-23", source: "", perEUR: { EUR: 1, HUF: 366.73 } };
    expect(eurPerMonth({ amount: 43700, currency: "HUF", per: "month" }, fx)).toBeCloseTo(119.16, 1);
    expect(eurPerMonth({ amount: 16800, currency: "EUR", per: "year" }, fx)).toBe(1400);
    expect(eurPerMonth({ amount: 3500, currency: "EUR", per: "once" }, fx)).toBeNull();
  });
  it("checks the GPA floor against the profile", () => {
    const tevGpa = { ...base, requirements: { gpa: { min: 3.0, scale: 4 as const } } };
    expect(fundingCheck(tevGpa, { ...EMPTY_PROFILE, gpa: 2.75 }).overall).toBe("fail");
    expect(fundingCheck(tevGpa, { ...EMPTY_PROFILE, gpa: 3.1 }).overall).toBe("ok");
    expect(fundingCheck(base, EMPTY_PROFILE).overall).toBe("none");
  });
  it("turns calls into calendar events with a flag only for single-country schemes", () => {
    const de = { code: "de", name: "Almanya", flag: "" } as Country;
    const tev = { ...base, id: "tev", name: "TEV-DAAD", calls: [{ cycle: "2027-28", open: "2026-10-12", deadline: "2027-02-08", status: "kesin" as const }] };
    const evs = scholarshipEvents([tev, em], [de]);
    expect(evs.map(e => e.uid)).toEqual(["fund-tev-0", "fund-em-0", "fund-em-1", "fund-em-2"]);
    expect(evs[0]).toMatchObject({ s: "2026-10-12", e: "2027-02-08", country: de, href: "/burs/tev", kind: "scholarship" });
    expect(evs[2]).toMatchObject({ t: "Erasmus Mundus (A): 2027-28", country: undefined, hosts: ["fi", "se"] });
    expect(evs[3].d).toBe("Açılış tarihi; son gün henüz bilinmiyor.");
  });
  it("lists the Erasmus Mundus joint masters as programs with one intake per call", () => {
    const fx: Fx = { date: "2026-10-23", source: "", perEUR: { EUR: 1 } };
    const scheme: Funding = {
      ...em,
      id: "erasmus-mundus",
      stipend: { amount: 1400, currency: "EUR", per: "month" },
      programs: [
        { ...em.programs[0], selfFundedFee: { amount: 9000, currency: "EUR", per: "year" }, admission: { english: { ielts: 6.5 } }, calls: [...em.programs[0].calls, { cycle: "2027-28", name: "Kendi finansmanı", open: "2027-04-06", deadline: "2027-04-14", status: "tahmin" }] },
        em.programs[1],
        { ...em.programs[2], selfFundedFee: { amount: 15000, currency: "EUR", per: "total" }, detail: { about: "", duration: "2 yıl, 4 dönem, 120 ECTS.", degree: "", path: [{ when: "", where: "", what: "" }], tracks: [], eligibility: [], selection: [], funding: [], living: [], forTurkey: [], unverified: [], sources: [{ label: "s", url: "https://a.b" }], verifiedAt: "2026-11-01" } },
      ],
    };
    // only the degree schemes count; Konrad Zuse schools fund places in other masters
    expect(buildFundedViews([em, { ...scheme, id: "konrad-zuse-ai" }])).toEqual([]);
    const vs = buildFundedViews([scheme]);
    expect(vs.map(v => v.key)).toEqual(["erasmus-mundus/a", "erasmus-mundus/b", "erasmus-mundus/c"]);
    const [a, b, c] = vs;
    expect(a.country.code).toBe("eu");
    expect(a.uni.city).toBe("Finlandiya, İsveç");
    expect(a.intakes.map(i => [i.term, i.status, i.rounds[0].name, i.rounds[0].deadline])).toEqual([["fall", "kesin", "normal", "2027-01-12"], ["fall", "tahmin", "Kendi finansmanı", "2027-04-14"]]);
    expect(nextDeadline(a.intakes, T)?.date).toBe("2027-01-12");
    expect(a.requirements.english?.ielts).toBe(6.5);
    expect(checkRequirements(a.requirements, { ...EMPTY_PROFILE, ielts: 7 }, a.country).overall).toBe("ok");
    // the scholarship is listed only where the next intake awards it
    expect(a.scholarships).toHaveLength(1);
    expect(a.scholarships[0].amount).toEqual({ amount: 1400, currency: "EUR", per: "month" });
    expect(b.scholarships).toHaveLength(0);
    expect(c.scholarships).toHaveLength(0);
    // the cost is the self-funded fee; a fee for the whole programme is spread over its years
    expect(yearlyCost(a, fx, true).eurPerYear).toBe(9000);
    expect(yearlyCost(c, fx, true).eurPerYear).toBe(7500);
    expect(yearlyCost(b, fx, true).eurPerYear).toBeNull();
    expect(programHref(a)).toBe("/burs/erasmus-mundus/a");
    expect(schoolHref(a)).toBe("/burs/erasmus-mundus");
    // the calls already show as scholarship events, so the calendar skips these views
    expect(buildCalendar(vs, [], [], true)).toEqual([]);
    // the program filters work on them like on school programs
    const derived = derive(vs, { profile: EMPTY_PROFILE, fx, T });
    const ids = (p: Partial<typeof DEFAULT_FILTERS>) => applyFilters(derived, { ...DEFAULT_FILTERS, ...p }, { shortlist: [], T }).map(d => d.view.program.id);
    // sorted by the next date: c opens 1 Nov, b closes 1 Dec, a closes 12 Jan
    expect(ids({ country: ["eu"] })).toEqual(["c", "b", "a"]);
    expect(ids({ scope: "tr" })).toEqual([]);
    expect(ids({ q: "åbo" })).toEqual(["a"]);
    expect(ids({ schol: true })).toEqual(["a"]);
    expect(ids({ field: ["sec"], maxEur: 8000 })).toEqual(["c"]);
  });
});

describe("fmtMoney", () => {
  it("keeps cents only when the source has them", () => {
    expect(fmtMoney({ amount: 722.58, currency: "EUR", per: "month" })).toBe("€722,58/ay");
    expect(fmtMoney({ amount: 11904, currency: "EUR", per: "year" })).toBe("€11.904/yıl");
    expect(fmtMoney({ amount: 26.2, currency: "EUR", per: "semester" })).toBe("€26,20/dönem");
    expect(fmtMoney({ amount: 16500, currency: "TRY", per: "month" })).toBe("16.500 ₺/ay");
    expect(fmtMoney({ amount: 43700, currency: "HUF", per: "month" })).toBe("43.700 HUF/ay");
    expect(fmtMoney({ amount: 7000, currency: "QAR", per: "month" })).toBe("7.000 QAR/ay");
    expect(fmtMoney({ amount: 132000, currency: "QAR", per: "total" })).toBe("132.000 QAR toplam");
  });
});

describe("locative", () => {
  it("follows vowel harmony and hardening", () => {
    expect(["Türkiye", "Almanya", "İtalya", "Avusturya", "Macaristan", "Irak", "Mısır"].map(locative)).toEqual(["Türkiye'de", "Almanya'da", "İtalya'da", "Avusturya'da", "Macaristan'da", "Irak'ta", "Mısır'da"]);
  });
  it("adds the buffer n after a possessive compound name", () => {
    expect(["Katar", "Suudi Arabistan", "Birleşik Arap Emirlikleri", "Birleşik Devletleri", "Ülkeleri"].map(locative)).toEqual(["Katar'da", "Suudi Arabistan'da", "Birleşik Arap Emirlikleri'nde", "Birleşik Devletleri'nde", "Ülkeleri'nde"]);
  });
  it("works for the term start months on the country page", () => {
    expect(["Ocak", "Mart", "Nisan", "Ekim", "Haziran", "Ağustos–Eylül", "Şubat–Mart"].map(locative)).toEqual(["Ocak'ta", "Mart'ta", "Nisan'da", "Ekim'de", "Haziran'da", "Ağustos–Eylül'de", "Şubat–Mart'ta"]);
  });
});

describe("isProfileEmpty", () => {
  it("is true until a grade or score is entered", () => {
    expect(isProfileEmpty(EMPTY_PROFILE)).toBe(true);
    expect(isProfileEmpty({ ...EMPTY_PROFILE, ects: { Matematik: 30 } })).toBe(true);
    expect(isProfileEmpty({ ...EMPTY_PROFILE, yds: 70 })).toBe(false);
  });
});

describe("application checklist", () => {
  const item = (id: string, scope: ChecklistItem["scope"], kind: ChecklistItem["kind"] = "task") =>
    ({ id, scope, phase: "hazirlik", title: id, detail: "", kind, links: [], pages: [] }) as ChecklistItem;
  const pv = (code: string, req: ProgramView["requirements"], extra: Partial<ProgramView> = {}) =>
    ({ key: `${code}/p`, uni: { short: code.toUpperCase() }, program: { name: "CS", languages: ["en"] }, country: { code }, intakes: [], requirements: req, costs: undefined, ...extra }) as unknown as ProgramView;
  const ctx = (shortlist: ProgramView[], profile = EMPTY_PROFILE) => ({ shortlist, profile, countries: [] as Country[], fundings: [] as Funding[], T: new Date("2026-10-28") });

  it("puts all-country and multi-country steps in the common section", () => {
    expect(sectionOf(item("a", "all"))).toBe("common");
    expect(sectionOf(item("b", ["de", "it"]))).toBe("common");
    expect(sectionOf(item("c", ["de"]))).toBe("de");
  });
  it("counts only tasks toward progress", () => {
    const items = [item("a", "all"), item("b", "all"), item("i", "all", "info")];
    expect(progress(items, { a: true, i: true })).toEqual({ done: 1, total: 2 });
  });
  it("compares the highest English bar in the shortlist with the profile", () => {
    const sl = [pv("de", { english: { ielts: 6.5 } }), pv("de", { english: { ielts: 7 } }), pv("tr", { english: { ielts: 7.5 } })];
    expect(checklistHint("english", ["de"], ctx(sl, { ...EMPTY_PROFILE, ielts: 7 }))[0]).toEqual({ text: "En yüksek IELTS şartı 7; seninki 7, yetiyor.", tone: "ok" });
    expect(checklistHint("english", ["de", "tr"], ctx(sl, { ...EMPTY_PROFILE, ielts: 7 }))[0].tone).toBe("bad");
    expect(checklistHint("english", ["de"], ctx(sl))[0].tone).toBe("na");
  });
  it("ignores a 100-point GPA when reading 4-point ALES tiers", () => {
    const sl = [pv("tr", { ales: { min: { default: 80, tiers: [{ gpa: 2.75, ales: 80 }, { gpa: 2.6, ales: 85 }] } } })];
    const h = checklistHint("ales", ["tr"], ctx(sl, { ...EMPTY_PROFILE, gpa: 85, gpaScale: 100, ales: 82 }));
    expect(h[h.length - 1].text).toContain("En yüksek ALES şartı 80");
  });
  it("marks a required GRE green only when the scores clear it", () => {
    const sl = [pv("de", { gre: { policy: "required", minQuant: 162 } })];
    expect(checklistHint("gre", ["de"], ctx(sl, { ...EMPTY_PROFILE, greQ: 150 }))[0].tone).toBe("bad");
    expect(checklistHint("gre", ["de"], ctx(sl, { ...EMPTY_PROFILE, greQ: 160 }))[0].tone).toBe("near");
    expect(checklistHint("gre", ["de"], ctx(sl, { ...EMPTY_PROFILE, greQ: 165 }))[0].tone).toBe("ok");
    expect(checklistHint("gre", ["de"], ctx(sl))[0].tone).toBe("bad");
  });
  it("applies GPA tiers to the ALES bar", () => {
    const sl = [pv("tr", { ales: { min: { default: 80, tiers: [{ gpa: 2.75, ales: 80 }, { gpa: 2.6, ales: 85 }] } } })];
    expect(checklistHint("ales", ["tr"], ctx(sl, { ...EMPTY_PROFILE, gpa: 2.65, ales: 82 }))[0]).toEqual({ text: "En yüksek ALES şartı 85; seninki 82, 3 eksik.", tone: "bad" });
  });
  it("tells a VPD-then-portal route apart from a plain uni-assist one", () => {
    const sl = [
      pv("de", { portal: "TUMonline (+ uni-assist VPD)", uniAssist: { mode: "vpd", status: "kesin" } }),
      pv("de", { portal: "uni-assist", uniAssist: { mode: "full", status: "kesin" } }),
      pv("de", { portal: "KIT başvuru portalı", uniAssist: { mode: "no", status: "kesin" } }),
    ];
    expect(checklistHint("portal", ["de"], ctx(sl)).map(h => h.text.split(":")[0])).toEqual(["Önce uni-assist VPD, sonra okulun portalı", "uni-assist üzerinden", "Okulun kendi portalı"]);
    // a structured uniAssist value overrides what the portal text suggests
    const direct = [pv("de", { portal: "uni-assist", uniAssist: { mode: "no", status: "kesin" } })];
    expect(checklistHint("portal", ["de"], ctx(direct)).map(h => h.text.split(":")[0])).toEqual(["Okulun kendi portalı"]);
  });
  it("lists program-specific extra documents, MOI acceptance and interviews", () => {
    const sl = [
      pv("de", { documents: ["Transkript", "CV", "İngilizce deneme (essay)"], english: { moiAccepted: true }, interview: "Online sınav." }),
      pv("it", { documents: ["Bitirme tezi veya eşdeğer araştırma yazısı"], english: { moiAccepted: false } }),
    ];
    expect(checklistHint("extraDocs", ["de", "it"], ctx(sl)).map(h => h.text)).toEqual(["DE CS: İngilizce deneme (essay)", "IT CS: Bitirme tezi veya eşdeğer araştırma yazısı"]);
    expect(checklistHint("moi", ["de", "it"], ctx(sl)).map(h => h.tone)).toEqual(["ok", "bad"]);
    expect(checklistHint("interview", ["de", "it"], ctx(sl))[0].text).toBe("DE CS: Online sınav.");
  });
  it("lists upcoming Erasmus Mundus scholarship deadlines, soonest first", () => {
    const call = (deadline?: string, status: "kesin" | "tahmin" = "kesin") => ({ cycle: "2027-28", deadline, status });
    const em = {
      id: "erasmus-mundus",
      programs: [
        { short: "A", scholarships: "yes", calls: [call("2027-01-12"), call("2027-03-11")] },
        { short: "B", scholarships: "yes", calls: [call("2026-12-01", "tahmin")] },
        { short: "C", scholarships: "yes", calls: [call("2026-10-01")] },
        { short: "D", scholarships: "no", calls: [call("2027-01-05")] },
        { short: "E", scholarships: "unknown", calls: [] },
      ],
    } as unknown as Funding;
    const lines = checklistHint("emCalls", ["em"], { ...ctx([]), fundings: [em] });
    expect(lines.map(l => l.text)).toEqual([
      "B: son başvuru 1 Aralık 2026 (tahmin)",
      "A: son başvuru 12 Ocak 2027",
      "2 programın 2027 burs tarihi henüz kayıtlı değil veya bursu belirsiz.",
    ]);
  });
  it("says so when the shortlist has nothing for the country", () => {
    expect(checklistHint("gre", ["it"], ctx([pv("de", {})]))[0].tone).toBe("na");
    expect(checklistHint("gre", ["de"], ctx([pv("de", { gre: { policy: "required" } })]))[0].text).toBe("Zorunlu: DE CS.");
  });
});

describe("notes", () => {
  const n = (id: string, updated: string, extra: Partial<Note> = {}): Note => ({ id, title: id, body: "", created: "2026-10-01T10:00:00Z", updated, ...extra });
  it("merges two copies note by note, later edit wins", () => {
    const local = [n("a", "2026-10-28T10:00:00Z", { body: "yeni" }), n("b", "2026-10-20T10:00:00Z")];
    const disk = [n("a", "2026-10-27T10:00:00Z", { body: "eski" }), n("c", "2026-10-21T10:00:00Z")];
    const m = mergeNotes(local, disk);
    expect(m.map(x => x.id).sort()).toEqual(["a", "b", "c"]);
    expect(m.find(x => x.id === "a")!.body).toBe("yeni");
  });
  it("keeps deletions as tombstones so they do not come back", () => {
    const m = mergeNotes([n("a", "2026-10-28T10:00:00Z", { deleted: true })], [n("a", "2026-10-27T10:00:00Z")]);
    expect(m[0].deleted).toBe(true);
    expect(visibleNotes(m, "", norm)).toEqual([]);
    expect(mergeNotes([n("a", "t", { deleted: true })], [n("a", "t")])[0].deleted).toBe(true);
  });
  it("detects whether a merge changes anything", () => {
    const base = [n("a", "2026-10-28T10:00:00Z")];
    expect(notesDiffer(base, [n("a", "2026-10-27T10:00:00Z")])).toBe(false);
    expect(notesDiffer(base, [n("a", "2026-10-29T10:00:00Z")])).toBe(true);
    expect(notesDiffer(base, [n("b", "2026-10-01T10:00:00Z")])).toBe(true);
  });
  it("searches and sorts pinned first", () => {
    const list = [n("a", "2026-10-28T10:00:00Z", { body: "Münih bloke hesap" }), n("b", "2026-10-20T10:00:00Z", { pinned: true }), n("c", "2026-10-27T10:00:00Z")];
    expect(visibleNotes(list, "", norm).map(x => x.id)).toEqual(["b", "a", "c"]);
    expect(visibleNotes(list, "munih", norm).map(x => x.id)).toEqual(["a"]);
  });
  it("names untitled notes from their first line", () => {
    expect(noteTitle(n("a", "t", { title: " ", body: "İlk satır\nikinci" }))).toBe("İlk satır");
    expect(noteTitle(n("a", "t", { title: "", body: "" }))).toBe("Başlıksız not");
    expect(notesMarkdown([n("a", "2026-10-28T10:00:00Z", { body: "x" }), n("b", "t", { deleted: true })])).toContain("## a");
  });
  it("preserves content on soft delete, filters legacy empty tombstones, and restores cleanly", () => {
    const orig: Note = { id: "n1", title: "Tübingen", body: "Not metni", link: "tuebingen/ml", pinned: true, created: "2026-10-30T10:00:00.000Z", updated: "2026-10-30T10:00:00.000Z" };
    const del = softDeleteNote(orig, "2026-11-26T10:00:00.000Z");
    expect(del.deleted).toBe(true);
    expect(del.title).toBe("Tübingen");
    expect(del.body).toBe("Not metni");
    expect(del.link).toBe("tuebingen/ml");
    expect(del.pinned).toBe(true);

    const legacyEmpty: Note = { id: "old", title: "", body: "", link: "okul:ozu", pinned: true, created: "2026-10-28T00:00:00.000Z", updated: "2026-10-28T00:00:00.000Z", deleted: true };
    expect(deletedNotes([del, legacyEmpty]).map(x => x.id)).toEqual(["n1"]);

    const restored = restoreDeletedNote(del, "2026-11-26T10:05:00.000Z");
    expect(restored.deleted).toBeUndefined();
    expect(restored.title).toBe("Tübingen");
    expect(restored.body).toBe("Not metni");
    expect(notesDiffer([del], [restored])).toBe(true);
    expect(mergeNotes([del], [restored])[0].deleted).toBeUndefined();

    const sameMs = "2026-11-26T18:00:00.123Z";
    const baseNote: Note = { id: "same", title: "Aynı ms", body: "İçerik", created: sameMs, updated: sameMs };
    const delSame = softDeleteNote(baseNote, sameMs);
    const resSame = restoreDeletedNote(delSame, sameMs);
    expect(delSame.updated > baseNote.updated).toBe(true);
    expect(resSame.updated > delSame.updated).toBe(true);
    expect(resSame.deleted).toBeUndefined();
    expect(mergeNotes([delSame], [resSame])[0].deleted).toBeUndefined();
    expect(mergeNotes([resSame], [delSame])[0].deleted).toBeUndefined();
    expect(nextIsoAfter("not-an-iso", "not-an-iso")).toBe("not-an-iso");
  });
  it("filters, sorts, and searches notes including link labels", () => {
    const list: Note[] = [
      { id: "a", title: "Zeta", body: "Mektup", link: "tuebingen/ml", created: "2026-10-01T10:00:00Z", updated: "2026-10-10T10:00:00Z" },
      { id: "b", title: "Alfa", body: "Genel", pinned: true, created: "2026-10-05T10:00:00Z", updated: "2026-10-05T10:00:00Z" },
      { id: "c", title: "Beta", body: "Ülke notu", link: "ulke:de", created: "2026-10-09T10:00:00Z", updated: "2026-10-09T10:00:00Z" },
    ];
    expect(visibleNotes(list, "", norm, { filter: "pinned" }).map(x => x.id)).toEqual(["b"]);
    expect(visibleNotes(list, "", norm, { filter: "linked" }).map(x => x.id)).toEqual(["a", "c"]);
    expect(visibleNotes(list, "", norm, { filter: "unlinked" }).map(x => x.id)).toEqual(["b"]);
    expect(visibleNotes(list, "", norm, { sort: "title" }).map(x => x.id)).toEqual(["b", "c", "a"]);
    expect(visibleNotes(list, "", norm, { sort: "created" }).map(x => x.id)).toEqual(["b", "c", "a"]);
    expect(visibleNotes(list, "almanya", norm, { linkLabel: l => (l === "ulke:de" ? "Almanya" : l) }).map(x => x.id)).toEqual(["c"]);
  });
  it("strips markdown markers in snippets, computes stats, and parses preview blocks safely", () => {
    expect(noteSnippet("*her bir mektup\n## Başlık\n- madde")).toBe("her bir mektup Başlık madde");
    expect(noteStats({ body: "iki kelime\nüçüncü" })).toEqual({ words: 3, chars: 17 });
    const blocks = parseNoteBlocks("# Başlık\n\n* madde 1\n- madde 2\n\n*italic* satır\n\n1.istanbulda\n2. almanyada\n\n2.0 ortalama https://example.com/a?x=1.");
    expect(blocks).toEqual([
      { kind: "heading", level: 1, text: "Başlık" },
      { kind: "ul", items: ["madde 1", "madde 2"] },
      { kind: "p", text: "*italic* satır" },
      { kind: "ol", items: ["istanbulda", "almanyada"] },
      { kind: "p", text: "2.0 ortalama https://example.com/a?x=1." },
    ]);
    expect(parseNoteInline("Bakınız https://example.com/a?x=1. ve `kod`")).toEqual([
      { kind: "text", text: "Bakınız " },
      { kind: "url", url: "https://example.com/a?x=1", label: "https://example.com/a?x=1" },
      { kind: "text", text: ". ve " },
      { kind: "code", text: "kod" },
    ]);
  });
  it("resolves funded scheme subprograms including konrad-zuse-ai links", () => {
    expect(noteLink("konrad-zuse-ai/eliza")).toEqual({ label: "Konrad Zuse · ELIZA", to: "/burs/konrad-zuse-ai/eliza" });
    expect(noteLink("konrad-zuse-ai/relai")).toEqual({ label: "Konrad Zuse · relAI", to: "/burs/konrad-zuse-ai/relai" });
    expect(noteLink("konrad-zuse-ai/secai")).toEqual({ label: "Konrad Zuse · SECAI", to: "/burs/konrad-zuse-ai/secai" });
    expect(noteLink("erasmus-mundus/ediss")).toEqual({ label: "Erasmus Mundus · EDISS", to: "/burs/erasmus-mundus/ediss" });
  });
  it("keeps full compatibility with version-1 notlar.json fixtures including tombstones", () => {
    const v1Fixture = {
      version: 1,
      saved: "2026-11-26T17:25:59.519Z",
      notes: [
        { id: "live1", title: "Sorularım", body: "1.istanbulda", created: "2026-10-28T00:57:06.320Z", updated: "2026-11-13T13:30:22.700Z" },
        { id: "live2", title: "Tübingen", body: "2.0", link: "tuebingen/machine-learning", created: "2026-10-30T22:45:50.691Z", updated: "2026-10-30T22:47:09.906Z" },
        { id: "tomb1", title: "", body: "", created: "2026-10-28T01:00:00.000Z", updated: "2026-10-28T01:00:00.000Z", deleted: true },
        { id: "tomb2", title: "", body: "", link: "okul:ozu", created: "2026-10-28T02:00:00.000Z", updated: "2026-10-28T02:00:00.000Z", deleted: true },
      ],
    };
    expect(visibleNotes(v1Fixture.notes, "", norm).map(x => x.id)).toEqual(["live1", "live2"]);
    expect(deletedNotes(v1Fixture.notes)).toEqual([]);
    const parsed = parseBackup(JSON.stringify({ profile: EMPTY_PROFILE, notes: v1Fixture.notes }));
    expect(parsed.notes).toHaveLength(4);
  });
});

describe("application links", () => {
  const ua = (mode: "vpd" | "full" | "no") => ({ mode, status: "kesin" as const });
  const url = "https://apply.example.org/";
  it("puts uni-assist before the school portal", () => {
    expect(applyLinks({ uniAssist: ua("vpd"), portalUrl: url, portalUrlKind: "portal" }).map(l => [l.label, l.url])).toEqual([["uni-assist (VPD)", UNI_ASSIST_URL], ["Okulun portalı", url]]);
    expect(applyLinks({ uniAssist: ua("full"), portalMore: [{ label: "Ek portal", url }] }).map(l => l.url)).toEqual([UNI_ASSIST_URL, url]);
  });
  it("links directly when uni-assist is not involved", () => {
    expect(applyLinks({ uniAssist: ua("no"), portalUrl: url, portalUrlKind: "portal" })).toEqual([{ label: "Başvuru portalı", url, info: false }]);
  });
  it("marks explanation pages and stays empty without an address", () => {
    expect(applyLinks({ portalUrl: url, portalUrlKind: "info" })).toEqual([{ label: "Başvuru bilgileri", url, info: true }]);
    expect(applyLinks({ uniAssist: ua("no") })).toEqual([]);
    expect(applyLinks(undefined)).toEqual([]);
  });
});

describe("uni-assist summary", () => {
  const vpd = { mode: "vpd" as const, status: "kesin" as const };
  const no = { mode: "no" as const, status: "kesin" as const };
  it("signs a school by its programs", () => {
    expect(uniAssistSummary([vpd, vpd]).sign).toBe("+");
    expect(uniAssistSummary([no]).sign).toBe("−");
    expect(uniAssistSummary([vpd, no])).toEqual({ sign: "±", modes: ["vpd", "no"], tahmin: false });
    expect(uniAssistSummary([undefined]).sign).toBe("?");
    expect(uniAssistSummary([vpd, undefined]).sign).toBe("±");
    expect(uniAssistSummary([{ mode: "no", status: "tahmin" }]).tahmin).toBe(true);
  });
  it("hedges member-list-only schools", () => {
    expect(memberSign("full")).toBe("+?");
    expect(memberSign("no")).toBe("−");
    expect(memberSign(undefined)).toBe("?");
  });
});

describe("soru-cevap", () => {
  const e = (id: string, topic: string, asked: string, extra: Partial<{ title: string; q: string; short: string }> = {}) => ({ id, topic, asked, q: `${id} sorusu?`, short: "", ...extra });
  const items = [e("a", "Sınavlar", "2026-11-03", { title: "GRE Verbal zorunlu mu?" }), e("b", "Dil şartı", "2026-10-30"), e("c", "Sınavlar", "2026-10-30", { short: "IELTS Academic" })];
  it("uses the headline, else the question's first sentence", () => {
    expect(qaTitle(items[0])).toBe("GRE Verbal zorunlu mu?");
    expect(qaTitle({ q: "Kısa mı? Uzun açıklama burada." })).toBe("Kısa mı?");
    expect(qaTitle({ q: "x".repeat(90) }).length).toBe(68);
  });
  it("groups by topic, most recent topic first", () => {
    expect(qaGroups(items).map(g => [g.topic, g.items.map(x => x.id)])).toEqual([["Sınavlar", ["a", "c"]], ["Dil şartı", ["b"]]]);
    expect(qaTopics(items)).toEqual([["Sınavlar", 2], ["Dil şartı", 1]]);
  });
  it("filters by topic and every search word", () => {
    expect(qaFilter(items, "", "Dil şartı", norm).map(x => x.id)).toEqual(["b"]);
    expect(qaFilter(items, "ielts", "", norm).map(x => x.id)).toEqual(["c"]);
    expect(qaFilter(items, "gre verbal", "Sınavlar", norm).map(x => x.id)).toEqual(["a"]);
  });
});

describe("to-do page: first phase to open", () => {
  const it_ = (id: string, phase: string, kind: "task" | "info" = "task") => ({ id, phase, kind }) as unknown as Parameters<typeof firstOpenPhase>[0][number];
  const phases = [{ id: "exam" }, { id: "docs" }, { id: "visa" }];
  const items = [it_("a", "exam"), it_("i", "docs", "info"), it_("b", "docs"), it_("c", "visa")];
  it("skips finished phases and info-only work", () => {
    expect(firstOpenPhase(items, phases, {})).toBe("exam");
    expect(firstOpenPhase(items, phases, { a: true })).toBe("docs");
    expect(firstOpenPhase(items, phases, { a: true, b: true, c: true })).toBeUndefined();
  });
});

describe("search folding", () => {
  it("ignores accents and the dotless ı", () => {
    expect(fold("Münih")).toBe("munih");
    expect(fold("IŞIK Öğrenci")).toBe("isik ogrenci");
    const v = { program: { name: "Informatik", degree: "MSc" }, uni: { name: "LMU München", short: "LMU", city: "Münih", people: [] }, country: { name: "Almanya" } } as unknown as ProgramView;
    expect(matchesQuery(v, "munih lmu")).toBe(true);
    expect(matchesQuery(v, "berlin")).toBe(false);
  });
});

describe("dataset warnings", () => {
  it("warns when a program override drops the school's defaults", () => {
    const uni = {
      id: "x", country: "tr", name: "X", short: "X", city: "A", type: "state", languages: ["tr"], verifiedAt: "2026-11-01",
      requirements: { english: { ielts: 6.5, moiAccepted: true } },
      costs: { tuition: { kind: "free" }, semesterFee: { amount: 100, currency: "EUR", per: "semester" } },
      programs: [
        { id: "a", name: "A", degree: "MSc", levels: ["master"], fields: ["core"], languages: ["en"], requirements: { english: { toefl: 80 } }, costs: { tuition: { kind: "free" } } },
        { id: "b", name: "B", degree: "MSc", levels: ["master"], fields: ["core"], languages: ["en"] },
      ],
    };
    const country = { code: "tr", name: "Türkiye", flag: "TR", currency: "TRY", terms: {}, summary: "", verifiedAt: "2026-11-01" };
    const r = parseDataset({ countries: [{ file: "countries/tr.json", json: country }], universities: [{ file: "universities/tr/x.json", json: uni }], fields: { core: { n: "", d: "", note: "" } }, fx: { date: "2026-11-01", source: "", perEUR: { EUR: 1 } }, csr: [] });
    expect(r.errors).toEqual([]);
    expect(r.warnings).toHaveLength(2);
    expect(r.warnings[0]).toContain("semesterFee");
    expect(r.warnings[1]).toContain("ielts, moiAccepted");
  });
});

describe("userdata & backup", () => {
  it("merges two copies without either side wiping the other", () => {
    const older: Partial<UserData> = {
      profile: { ...EMPTY_PROFILE, gpa: 2.75, yds: 85, ects: { Matematik: 30, Programlama: 18 } },
      shortlist: ["odtu/bilgisayar-muhendisligi", "tum/informatics"],
      compare: ["odtu/bilgisayar-muhendisligi", "rwth/computer-science"],
      tracker: {
        "odtu/bilgisayar-muhendisligi": { status: "araştırılıyor", docs: { Transkript: true }, notes: "Hocaya e-posta atıldı", updated: "2026-11-01" },
        "tum/informatics": { status: "araştırılıyor", docs: {}, notes: "Eski not", updated: "2026-11-01" },
      },
      checklist: { "pasaport": true },
      updated: "2026-11-05T10:00:00.000Z",
    };
    const newer: Partial<UserData> = {
      profile: { ...EMPTY_PROFILE, gpa: 2.8, ielts: 7.0, ects: { Matematik: 36, İstatistik: 6 } },
      shortlist: ["rwth/computer-science", "tum/informatics"],
      compare: ["tum/informatics", "kit/computer-science", "saarland/computer-science"],
      tracker: {
        "odtu/bilgisayar-muhendisligi": { status: "hazırlanıyor", docs: { CV: true }, notes: "", updated: "2026-11-08" },
        "tum/informatics": { status: "başvuruldu", docs: { CV: true }, notes: "VPD yüklendi", updated: "2026-11-09" },
        "kit/computer-science": { status: "araştırılıyor", docs: {}, notes: "", updated: "2026-11-09" },
      },
      checklist: { "transkript": true },
      updated: "2026-11-09T12:00:00.000Z",
    };

    const m = mergeUser(older, newer);
    // newer gpa & ielts win, older yds is preserved, ects areas are unioned with newer winning on collision
    expect(m.profile).toEqual({
      ...EMPTY_PROFILE,
      gpa: 2.8,
      yds: 85,
      ielts: 7.0,
      ects: { Matematik: 36, Programlama: 18, İstatistik: 6 },
    });
    expect(m.shortlist).toEqual(["rwth/computer-science", "tum/informatics", "odtu/bilgisayar-muhendisligi"]);
    expect(m.compare).toEqual(["tum/informatics", "kit/computer-science", "saarland/computer-science", "odtu/bilgisayar-muhendisligi"]);
    expect(m.checklist).toEqual({ pasaport: true, transkript: true });
    // odtu: newer status wins, ticked docs are unioned, older non-empty note is preserved when newer left notes blank
    expect(m.tracker["odtu/bilgisayar-muhendisligi"]).toEqual({
      status: "hazırlanıyor",
      docs: { Transkript: true, CV: true },
      notes: "Hocaya e-posta atıldı",
      updated: "2026-11-08",
    });
    // tum: newer non-empty note wins
    expect(m.tracker["tum/informatics"].notes).toBe("VPD yüklendi");
    expect(m.tracker["kit/computer-science"].status).toBe("araştırılıyor");
    expect(m.updated).toBe("2026-11-09T12:00:00.000Z");
  });

  it("never lets an empty untouched browser overwrite legacy data that lacks an updated timestamp", () => {
    const legacy: Partial<UserData> = {
      profile: { ...EMPTY_PROFILE, gpa: 2.75 },
      shortlist: ["kit/computer-science"],
    };
    const m = mergeUser(EMPTY_USER, legacy);
    expect(m.profile.gpa).toBe(2.75);
    expect(m.shortlist).toEqual(["kit/computer-science"]);
    expect(hasUserData(EMPTY_USER)).toBe(false);
    expect(hasUserData(legacy)).toBe(true);
    expect(isNewer({ updated: "2026-11-10T00:00:00Z" }, legacy)).toBe(true);
    expect(userDiffer(EMPTY_USER, legacy)).toBe(true);
    expect(userDiffer(legacy, { ...legacy, updated: "2026-11-10T00:00:00Z" })).toBe(false);
    expect(pickUser({ ...legacy, shortlist: ["a"] } as UserData).shortlist).toEqual(["a"]);
  });

  it("validates backups with Zod, checks version, and computes diff counts before import", () => {
    expect(() => parseBackup("{bozuk")).toThrow("JSON");
    expect(() => parseBackup(JSON.stringify({ shortlist: [] }))).toThrow("Master Atlası yedeği değil");
    expect(() => parseBackup(JSON.stringify({ version: 99, profile: EMPTY_PROFILE }))).toThrow("sürüm");
    expect(() => parseBackup(JSON.stringify({ version: 2, profile: { ...EMPTY_PROFILE, ielts: 12 } }))).toThrow("profile.ielts");
    expect(() => parseBackup(JSON.stringify({ version: 2, profile: EMPTY_PROFILE, shortlist: [123] }))).toThrow("shortlist");

    const cur: Partial<UserData> & { notes: Note[] } = {
      profile: { ...EMPTY_PROFILE, gpa: 2.75 },
      shortlist: ["a/b"],
      compare: [],
      tracker: {},
      checklist: { p1: true },
      notes: [{ id: "n1", title: "T", body: "B", created: "2026-11-01T00:00:00Z", updated: "2026-11-01T00:00:00Z" }],
    };
    const backupText = JSON.stringify({
      version: 2,
      profile: { ...EMPTY_PROFILE, gpa: 2.75, ielts: 7.0, ects: { Matematik: 30 } },
      shortlist: ["a/b", "c/d"],
      compare: ["a/b"],
      tracker: { "c/d": { status: "araştırılıyor", docs: {}, notes: "not", updated: "2026-11-10" } },
      checklist: { p1: true, p2: true },
      notes: [
        { id: "n1", title: "T", body: "B", created: "2026-11-01T00:00:00Z", updated: "2026-11-01T00:00:00Z" },
        { id: "n2", title: "Yeni", body: "Metin", created: "2026-11-02T00:00:00Z", updated: "2026-11-02T00:00:00Z" },
        { id: "n3", title: "", body: "", created: "2026-11-02T00:00:00Z", updated: "2026-11-02T00:00:00Z", deleted: true },
      ],
    });
    const sum = summarizeBackup(backupText, cur);
    expect(sum.version).toBe(2);
    expect(sum.notes).toBe(2);
    expect(sum.profileChanges).toEqual(["IELTS", "AKTS"]);
    expect(sum.diff?.shortlist).toEqual({ current: 1, incoming: 2, after: 2, added: 1 });
    expect(sum.diff?.tracker).toEqual({ current: 0, incoming: 1, after: 1, added: 1 });
    expect(sum.diff?.checklist).toEqual({ current: 1, incoming: 2, after: 2, added: 1 });
    expect(sum.diff?.notes).toEqual({ current: 1, incoming: 2, after: 2, added: 1 });
  });
});

describe("profile extras", () => {
  const de = { gpaConversion: { method: "bavarian", nMax: 4, nMin: 1, status: "tahmin", note: "" } } as unknown as Country;
  it("an English-medium degree satisfies programs that accept it, and only those", () => {
    const yes = { english: { ielts: 6.5, moiAccepted: true } };
    expect(checkRequirements(yes, { ...EMPTY_PROFILE, moi: true }).overall).toBe("ok");
    expect(checkRequirements(yes, EMPTY_PROFILE).overall).toBe("unknown");
    expect(checkRequirements({ english: { ielts: 6.5, moiAccepted: false } }, { ...EMPTY_PROFILE, moi: true }).overall).toBe("unknown");
    const words = checkRequirements({ english: { note: "B2", moiAccepted: true } }, { ...EMPTY_PROFILE, moi: true });
    expect(words.overall).toBe("ok");
    expect(words.unchecked).toEqual([]);
  });
  it("says so when the only score in the profile is from a test the school refuses", () => {
    const r = checkRequirements({ english: { toefl: 80, yds: 67, notAccepted: ["ielts"] } }, { ...EMPTY_PROFILE, ielts: 8 });
    expect(r.overall).toBe("unknown");
    expect(r.items[0].detail).toBe("IELTS bu okulda kabul edilmiyor");
  });
  it("uses the VPD grade instead of the Bavarian estimate", () => {
    const req = { gpa: { deMax: 2.5, scale: 4 as const } };
    expect(checkRequirements(req, { ...EMPTY_PROFILE, gpa: 2.75, deGrade: 2.9 }, de).overall).toBe("fail");
    expect(checkRequirements(req, { ...EMPTY_PROFILE, deGrade: 2.3 }, de).overall).toBe("ok");
  });
  it("treats a stated 'no minimum grade' as nothing to check, not as missing data", () => {
    const r = checkRequirements({ gpa: { none: true, scale: 4 as const, note: "Asgari not yok" } }, EMPTY_PROFILE);
    expect(r.unchecked).toEqual([]);
    expect(r.overall).toBe("none");
  });
  it("adds up profile ECTS over the areas a requirement maps to", () => {
    const ects = { math: 30, theory: 12, programming: 20, ai: 6 };
    expect(ectsFor(["math"], ects)).toBe(30);
    expect(ectsFor(["cs"], ects)).toBe(38);
    expect(ectsFor(["math", "stats"], ects)).toBe(30);
    expect(ectsFor(["business"], ects)).toBeUndefined();
    const req = { ects: { areas: [{ area: "Matematik", min: 24, keys: ["math" as const] }, { area: "Bilgisayar bilimi", min: 60, keys: ["cs" as const] }] } };
    expect(checkRequirements(req, { ...EMPTY_PROFILE, ects }).items.map(i => i.status)).toEqual(["ok", "fail"]);
    expect(checkRequirements(req, EMPTY_PROFILE).overall).toBe("unknown");
  });
  it("checks YÖKDİL, PTE and Duolingo thresholds and GRE substitution for ALES", () => {
    expect(checkRequirements({ english: { yokdil: 80, pte: 65, duolingo: 120 } }, { ...EMPTY_PROFILE, pte: 68 }).overall).toBe("ok");
    expect(checkRequirements({ english: { yokdil: 80, pte: 65, duolingo: 120 } }, { ...EMPTY_PROFILE, duolingo: 115 }).overall).toBe("near");
    expect(checkRequirements({ english: { yokdil: 80 } }, { ...EMPTY_PROFILE, yokdil: 70 }).overall).toBe("fail");
    expect(checkRequirements({ ales: { min: 80, minGreQ: 156 } }, { ...EMPTY_PROFILE, greQ: 158 }).overall).toBe("ok");
    expect(checkRequirements({ ales: { min: 80, minGreQ: 156 } }, { ...EMPTY_PROFILE, ales: 72, greQ: 156 }).overall).toBe("ok");
  });
});

describe("user data mirror and backups", () => {
  it("lets only a copy the user changed later win", () => {
    expect(isNewer({ updated: "2026-11-10T10:00:00Z" }, { updated: "2026-11-09T10:00:00Z" })).toBe(true);
    expect(isNewer({}, { updated: "2026-11-09T10:00:00Z" })).toBe(false);
    expect(isNewer({}, null)).toBe(false);
  });
  it("keeps the newer profile fields through the mirror", () => {
    const u = pickUser({ profile: { gpaScale: 4, nonEU: true, ects: { math: 30 }, moi: true, deGrade: 2.3 }, shortlist: ["a/b"], compare: [], tracker: { "a/b": { status: "başvuruldu", docs: {}, notes: "x", updated: "2026-11-10", appliedAt: "2026-11-09" } }, checklist: {}, updated: "t" });
    expect(u.profile.moi).toBe(true);
    expect(u.profile.deGrade).toBe(2.3);
    expect(u.tracker["a/b"].appliedAt).toBe("2026-11-09");
    expect((u as unknown as { notes?: unknown }).notes).toBeUndefined();
  });
  it("merging a backup never drops what is there now", () => {
    const now = { profile: { gpaScale: 4 as const, nonEU: true, ects: {}, gpa: 2.75 }, shortlist: ["a/b"], compare: [], tracker: {}, checklist: { x: true }, updated: "2026-11-10T10:00:00Z" };
    const old = { profile: { gpaScale: 4 as const, nonEU: true, ects: {}, gpa: 2.5, ales: 80 }, shortlist: ["c/d"], compare: [], tracker: {}, checklist: { y: true }, updated: "2026-10-01T10:00:00Z" };
    const m = mergeUser(now, old);
    expect(m.shortlist).toEqual(["a/b", "c/d"]);
    expect(m.profile.gpa).toBe(2.75);
    expect(m.profile.ales).toBe(80);
    expect(m.checklist).toEqual({ y: true, x: true });
  });
  it("rejects files that are not backups and counts what a backup would add", () => {
    expect(() => summarizeBackup("not json")).toThrow("JSON");
    expect(() => summarizeBackup('{"notes":[]}')).toThrow("yedeği değil");
    expect(() => summarizeBackup('{"profile":{"gpaScale":4,"nonEU":true,"ects":{}},"shortlist":"x"}')).toThrow("shortlist");
    const text = JSON.stringify({ version: 2, profile: { gpaScale: 4, nonEU: true, ects: {}, ales: 85 }, shortlist: ["a/b", "c/d"], tracker: {}, checklist: {}, notes: [] });
    const s = summarizeBackup(text, { profile: { gpaScale: 4, nonEU: true, ects: {} }, shortlist: ["a/b"], compare: [], tracker: {}, checklist: {} });
    expect(s.diff!.shortlist).toMatchObject({ incoming: 2, added: 1 });
    expect(s.profileChanges).toEqual(["ALES"]);
  });
});

describe("hidden list, sort orders, reminders", () => {
  const T = parseD("2026-11-10");
  const d = (id: string, rank: string | undefined, overall: "ok" | "fail" | "unknown") =>
    ({ view: { key: `${id}/p`, uni: { id, short: id, country: "de", city: "X", rankings: rank ? { theWorld: { year: 2027, rank } } : {}, people: [], name: id }, program: { name: id, degree: "", fields: [], levels: [], languages: [] }, country: { name: "" }, intakes: [], requirements: {}, scholarships: [] }, next: null, cost: { eurPerYear: 0, free: true, tuitionFree: true, lines: [], hasRegionalFee: false }, check: { overall, items: [], unchecked: [] } }) as unknown as Parameters<typeof applyFilters>[0][number];
  const items = [d("a", "301–350", "fail"), d("b", "=45", "unknown"), d("c", undefined, "ok")];
  it("leaves hidden programs and schools out unless asked", () => {
    expect(isHidden({ key: "a/p", uni: { id: "a" } }, ["okul:a"])).toBe(true);
    expect(isHidden({ key: "a/p", uni: { id: "a" } }, ["a/p"])).toBe(true);
    expect(isHidden({ key: "a/p", uni: { id: "a" } }, ["b/p"])).toBe(false);
    const ctx = { shortlist: [], T, hidden: ["okul:a", "b/p"] };
    expect(applyFilters(items, DEFAULT_FILTERS, ctx).map(x => x.view.uni.id)).toEqual(["c"]);
    expect(applyFilters(items, { ...DEFAULT_FILTERS, hid: true }, ctx)).toHaveLength(3);
  });
  it("sorts by world rank (unranked last) and by eligibility", () => {
    const ids = (sort: "rank" | "elig") => applyFilters(items, { ...DEFAULT_FILTERS, sort }, { shortlist: [], T }).map(x => x.view.uni.id);
    expect(ids("rank")).toEqual(["b", "a", "c"]);
    expect(ids("elig")).toEqual(["c", "b", "a"]);
  });
  it("keeps the new filters in the URL", () => {
    const f = { ...DEFAULT_FILTERS, hid: true, sort: "elig" as const, free: true, maxIelts: 6.5, country: ["de", "at"] };
    expect(parseFilters(serializeFilters(f))).toEqual(f);
    expect(parseFilters(new URLSearchParams("sort=bogus")).sort).toBe("deadline");
  });
  it("adds reminders counted back from the last day", () => {
    const s = buildIcs([{ uid: "a", start: "2026-11-01", end: "2026-11-30", title: "X", alarmDays: [14] }], new Date("2026-10-24T00:00:00Z"));
    expect(s).toContain("BEGIN:VALARM");
    expect(s).toContain("TRIGGER;RELATED=END:-P15D");
    expect(buildIcs([{ uid: "a", start: "2026-11-01", title: "X" }])).not.toContain("VALARM");
  });
  it("filters German deMax programs under maxGpa using Bavarian conversion", () => {
    const deCountry = { name: "Almanya", gpaConversion: { method: "bavarian", nMax: 4, nMin: 1, status: "kesin", note: "" } };
    const mk = (id: string, deMax: number) =>
      ({ view: { key: `${id}/p`, uni: { id, short: id, country: "de", city: "X", rankings: {}, people: [], name: id }, program: { name: id, degree: "", fields: [], levels: [], languages: [] }, country: deCountry, intakes: [], requirements: { gpa: { deMax, scale: 4 } }, scholarships: [] }, next: null, cost: { eurPerYear: 0, free: true, tuitionFree: true, lines: [], hasRegionalFee: false }, check: { overall: "ok", items: [], unchecked: [] } }) as unknown as Parameters<typeof applyFilters>[0][number];
    const deItems = [mk("strict", 2.0), mk("lenient", 2.5)];
    // maxGpa = 2.75 converts to 2.25 in Bavarian -> strict (deMax 2.0) is filtered out, lenient (deMax 2.5) stays
    expect(applyFilters(deItems, { ...DEFAULT_FILTERS, maxGpa: 2.75 }, { shortlist: [], T }).map(x => x.view.uni.id)).toEqual(["lenient"]);
  });
  it("filters TOEFL on both scales and GRE required", () => {
    const mk = (id: string, requirements: object) =>
      ({ view: { key: `${id}/p`, uni: { id, short: id, country: "de", city: "X", rankings: {}, people: [], name: id }, program: { name: id, degree: "", fields: [], levels: [], languages: [] }, country: { name: "Almanya" }, intakes: [], requirements, scholarships: [] }, next: null, cost: { eurPerYear: 0, free: true, tuitionFree: true, lines: [], hasRegionalFee: false }, check: { overall: "ok", items: [], unchecked: [] } }) as unknown as Parameters<typeof applyFilters>[0][number];
    const xs = [
      mk("t80", { english: { toefl: 80 }, gre: { policy: "required" } }),
      mk("t95", { english: { toefl: 95 } }),
      mk("none", { english: { notAccepted: ["toefl"] } }),
      mk("blank", {}),
    ];
    const ids = (f: Partial<typeof DEFAULT_FILTERS>) => applyFilters(xs, { ...DEFAULT_FILTERS, sort: "uni", ...f }, { shortlist: [], T }).map(x => x.view.uni.id);
    // requirement at least the score; programs without a TOEFL threshold drop out
    expect(ids({ minToefl: 90 })).toEqual(["t95"]);
    expect(ids({ minToefl: 80 })).toEqual(["t80", "t95"]);
    // 80 sits in band 4, 95 in band 5
    expect(ids({ minToeflBand: 4 })).toEqual(["t80", "t95"]);
    expect(ids({ minToeflBand: 4.5 })).toEqual(["t95"]);
    // requirement at most the score: 80 keeps 80 and below, drops 95
    expect(ids({ maxToefl: 80 })).toEqual(["t80"]);
    expect(ids({ maxToefl: 79 })).toEqual([]);
    expect(ids({ maxToefl: 120 })).toEqual(["t80", "t95"]);
    expect(ids({ maxToeflBand: 4 })).toEqual(["t80"]);
    expect(ids({ maxToeflBand: 5 })).toEqual(["t80", "t95"]);
    // both bounds together form a range
    expect(ids({ minToefl: 80, maxToefl: 90 })).toEqual(["t80"]);
    expect(ids({ exam: ["gre"] })).toEqual(["t80"]);
    expect(ids({ exam: ["none"] })).toEqual(["blank", "none", "t95"]);
    const f = { ...DEFAULT_FILTERS, exam: ["gre"], minToefl: 88, minToeflBand: 4.5, maxToefl: 100, maxToeflBand: 5 };
    expect(parseFilters(serializeFilters(f))).toEqual(f);
  });
});

describe("unverified list", () => {
  const md = "# Başlık\n\n- Kullanım notu\n\n## 10 Kasım\n\n### Almanya\n\n- [ ] **Bonn kış tarihleri**\n  - Neden: `ilan yok`\n  - Nereden: bölüm sayfası\n- [x] **Kiel ücreti**\n  - 10 Kasım: 403 €\n\n## Genel\n\n- [ ] Güz tarihleri tahmin.\n";
  it("reads checkbox items with their section and sub-lines", () => {
    const items = parseUnverified(md);
    expect(items.map(i => [i.section, i.group, i.title, i.done, i.lines.length])).toEqual([
      ["10 Kasım", "Almanya", "Bonn kış tarihleri", false, 2],
      ["10 Kasım", "Almanya", "Kiel ücreti", true, 1],
      ["Genel", undefined, "Güz tarihleri tahmin.", false, 0],
    ]);
    expect(items[0].lines[0]).toBe("Neden: ilan yok");
  });
  it("filters open items by folded words", () => {
    const items = parseUnverified(md);
    expect(filterUnverified(items, "", false, fold)).toHaveLength(2);
    expect(filterUnverified(items, "ucret", true, fold).map(i => i.title)).toEqual(["Kiel ücreti"]);
    expect(filterUnverified(items, "ucret", false, fold)).toEqual([]);
  });
});

describe("notesPlugin disk sync, corrupt recovery and origin guards", () => {
  function mountTemp() {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), "mla-notes-test-"));
    const routes = new Map<string, (req: IncomingMessage, res: ServerResponse, next: () => void) => void>();
    const plugin = notesPlugin(dir);
    (plugin.configureServer as (s: unknown) => void)({
      middlewares: { use: (route: string, fn: (req: IncomingMessage, res: ServerResponse, next: () => void) => void) => routes.set(route, fn) },
    });
    const call = async (route: string, method: string, bodyObj?: unknown, headers: Record<string, string> = { "content-type": "application/json", host: "localhost:5173", origin: "http://localhost:5173" }) => {
      const raw = bodyObj === undefined ? "" : typeof bodyObj === "string" ? bodyObj : JSON.stringify(bodyObj);
      const req = Object.assign(Readable.from(raw ? [raw] : []), { method, url: "/", headers }) as unknown as IncomingMessage;
      return new Promise<{ code: number; json: Record<string, unknown> }>(resolve => {
        const res = {
          statusCode: 200,
          setHeader: () => {},
          end: (out: string) => resolve({ code: res.statusCode, json: JSON.parse(out) as Record<string, unknown> }),
        } as unknown as ServerResponse;
        routes.get(route)!(req, res, () => {});
      });
    };
    return { dir, call, cleanup: () => fs.rmSync(dir, { recursive: true, force: true }) };
  }

  it("rejects non-JSON content-type and cross-origin writes", async () => {
    const { call, cleanup } = mountTemp();
    try {
      const badType = await call("/__notes", "PUT", { notes: [] }, { "content-type": "text/plain", host: "localhost:5173" });
      expect(badType.code).toBe(403);
      const badOrigin = await call("/__notes", "PUT", { notes: [] }, { "content-type": "application/json", host: "localhost:5173", origin: "https://evil.example" });
      expect(badOrigin.code).toBe(403);
      const badFetchSite = await call("/__user", "PUT", { state: EMPTY_USER }, { "content-type": "application/json", host: "localhost:5173", "sec-fetch-site": "cross-site" });
      expect(badFetchSite.code).toBe(403);
    } finally {
      cleanup();
    }
  });

  it("moves corrupt notlar.json aside as .bozuk, reports it to the client, and continues from browser copy", async () => {
    const { dir, call, cleanup } = mountTemp();
    try {
      fs.writeFileSync(path.join(dir, "notlar.json"), "{bozuk-json", "utf8");
      const getRes = await call("/__notes", "GET");
      expect(getRes.code).toBe(200);
      expect(getRes.json.notes).toEqual([]);
      expect(String(getRes.json.corrupt ?? "")).toMatch(/^notlar\.json\.bozuk/);
      const files = fs.readdirSync(dir);
      expect(files.some(f => f.startsWith("notlar.json.bozuk"))).toBe(true);

      const n: Note = { id: "n1", title: "Deneme", body: "Metin", created: "2026-11-10T10:00:00Z", updated: "2026-11-10T10:00:00Z" };
      const putRes = await call("/__notes", "PUT", { notes: [n] });
      expect(putRes.code).toBe(200);
      expect((putRes.json.notes as Note[]).map(x => x.id)).toEqual(["n1"]);
      expect(String(putRes.json.corrupt ?? "")).toMatch(/^notlar\.json\.bozuk/);

      const afterHeal = await call("/__notes", "GET");
      expect(afterHeal.code).toBe(200);
      expect(afterHeal.json.corrupt).toBeUndefined();
      expect(fs.readFileSync(path.join(dir, "notlar.md"), "utf8")).toContain("## Deneme");
      expect(fs.readdirSync(dir).some(f => f.endsWith(".tmp"))).toBe(false);
    } finally {
      cleanup();
    }
  });

  it("quarantines malformed notlar.json structures where notes is not an array", async () => {
    const { dir, call, cleanup } = mountTemp();
    try {
      fs.writeFileSync(path.join(dir, "notlar.json"), JSON.stringify({ notes: "bad" }), "utf8");
      const getRes = await call("/__notes", "GET");
      expect(getRes.code).toBe(200);
      expect(getRes.json.notes).toEqual([]);
      expect(String(getRes.json.corrupt ?? "")).toMatch(/^notlar\.json\.bozuk/);
      expect(fs.readdirSync(dir).some(f => f.startsWith("notlar.json.bozuk"))).toBe(true);
    } finally {
      cleanup();
    }
  });

  it("handles note entries missing title/body without HTTP 500 and quarantines non-note entries", async () => {
    const { dir, call, cleanup } = mountTemp();
    try {
      fs.writeFileSync(
        path.join(dir, "notlar.json"),
        JSON.stringify({ version: 1, notes: [{ id: "bad-shape", updated: "2026-11-26T10:00:00.000Z" }] }),
        "utf8",
      );
      const putRes = await call("/__notes", "PUT", {
        notes: [{ id: "from-put", updated: "2026-11-26T10:05:00.000Z" }],
      });
      expect(putRes.code).toBe(200);
      expect((putRes.json.notes as Note[]).map(x => x.id).sort()).toEqual(["bad-shape", "from-put"]);
      expect(fs.readFileSync(path.join(dir, "notlar.md"), "utf8")).toContain("## Başlıksız not");

      fs.writeFileSync(
        path.join(dir, "notlar.json"),
        JSON.stringify({ version: 1, notes: [null, { foo: "bar" }, { id: "ok", title: "Ok", body: "Metin", created: "2026-11-26T10:00:00.000Z", updated: "2026-11-26T10:00:00.000Z" }] }),
        "utf8",
      );
      const getRes = await call("/__notes", "GET");
      expect(getRes.code).toBe(200);
      expect((getRes.json.notes as Note[]).map(x => x.id)).toEqual(["ok"]);
      expect(String(getRes.json.corrupt ?? "")).toMatch(/^notlar\.json\.bozuk/);
    } finally {
      cleanup();
    }
  });
});

describe("Stage 4: profile exam validity, German CEFR, tracker fields, checklist target dates, and calendar/ICS", () => {
  it("warns when an exam date is older than its validity period (2 yrs IELTS/TOEFL, 5 yrs ALES)", () => {
    const ref = new Date(2026, 10, 10);
    const fresh = checkRequirements(
      { english: { ielts: 6.5 }, ales: { min: 75 } },
      { ...EMPTY_PROFILE, ielts: 7.0, ales: 80, examDates: { ielts: "2025-06-01", ales: "2023-05-01" } },
      undefined,
      ref,
    );
    expect(fresh.overall).toBe("ok");

    const expired = checkRequirements(
      { english: { ielts: 6.5 }, ales: { min: 75 } },
      { ...EMPTY_PROFILE, ielts: 7.0, ales: 80, examDates: { ielts: "2024-01-01", ales: "2021-01-01" } },
      undefined,
      ref,
    );
    expect(expired.overall).toBe("near");
    expect(expired.items.find(i => i.key === "english")?.detail).toContain("süresi dolmuş");
    expect(expired.items.find(i => i.key === "ales")?.detail).toContain("süresi dolmuş");
  });

  it("checks German CEFR level against otherLanguage requirement when profile has germanLevel", () => {
    const req = { otherLanguage: "En az A2 Almanca belgesi gerekir." };
    const unknown = checkRequirements(req, EMPTY_PROFILE);
    expect(unknown.unchecked).toContain("En az A2 Almanca belgesi gerekir.");

    const ok = checkRequirements(req, { ...EMPTY_PROFILE, germanLevel: "B1" });
    expect(ok.unchecked).toEqual([]);
    expect(ok.overall).toBe("ok");

    const fail = checkRequirements(req, { ...EMPTY_PROFILE, germanLevel: "A1" });
    expect(fail.unchecked).toEqual([]);
    expect(fail.overall).toBe("fail");
  });

  it("preserves tracker paidFee, refLetters, resultAt and backward-compatible stable doc IDs", () => {
    expect(docId("Transkript")).toBe("doc:transcript");
    expect(docId("Referans mektubu 1")).toBe("doc:ref1");
    expect(isDocDone({ Transkript: true }, "Transkript")).toBe(true);
    expect(isDocDone({ "doc:transcript": true }, "Transkript")).toBe(true);

    const a: Partial<UserData> = {
      profile: { ...EMPTY_PROFILE, germanLevel: "A2", workMonths: 12, examDates: { ielts: "2025-10-01" } },
      tracker: {
        "tum/informatics": {
          status: "başvuruldu",
          docs: { "doc:transcript": true },
          notes: "Başvuruldu",
          updated: "2026-11-10",
          appliedAt: "2026-11-05",
          paidFee: "75 €",
          refLetters: "Prof. X (2 Kas), Doç. Y (4 Kas)",
          resultAt: "2027-01-15",
        },
      },
      updated: "2026-11-10T10:00:00Z",
    };
    const m = mergeUser(EMPTY_USER, a);
    expect(m.profile.germanLevel).toBe("A2");
    expect(m.profile.workMonths).toBe(12);
    expect(m.profile.examDates?.ielts).toBe("2025-10-01");
    expect(m.tracker["tum/informatics"].paidFee).toBe("75 €");
    expect(m.tracker["tum/informatics"].refLetters).toBe("Prof. X (2 Kas), Doç. Y (4 Kas)");
    expect(m.tracker["tum/informatics"].resultAt).toBe("2027-01-15");
  });

  it("computes checklist offset days and concrete target date from earliest shortlist deadline", () => {
    const item = { id: "c-vpd", scope: ["de"], phase: "hazirlik", kind: "task", title: "VPD", detail: "", when: "son başvurudan en az 8 hafta önce", links: [], pages: [] } as unknown as ChecklistItem;
    expect(whenOffsetDays(item)).toBe(56);
    const v = {
      key: "lmu/cs",
      country: { code: "de" },
      intakes: [{ term: "winter", cycle: "2027-28", offered: "yes", status: "kesin", rounds: [{ name: "normal", deadline: "2027-05-15", audience: "all" }] }],
    } as unknown as ProgramView;
    const target = itemTargetDate(item, ["de"], { shortlist: [v], profile: EMPTY_PROFILE, countries: [], fundings: [], T: new Date(2026, 10, 10) });
    // 56 days before 2027-05-15 is 2027-03-20
    expect(target?.date).toBe("2027-03-20");
  });

  it("filters EU-only rounds in buildCalendar for non-EU users and emits a separate deadline VEVENT in buildIcs", () => {
    const de = { code: "de", name: "Almanya", flag: "🇩🇪", currency: "EUR", terms: { winter: { name: "Kış", starts: "Eki" } }, summary: "", timeline: [], regionalFees: [], scholarships: [], sources: [], verifiedAt: "2026-11-01" } as unknown as Country;
    const v = {
      key: "x/y",
      uni: { id: "x", short: "X" },
      program: { id: "y", name: "Y", intakes: [] },
      country: de,
      intakes: [
        {
          term: "winter",
          cycle: "2027-28",
          offered: "yes",
          status: "kesin",
          rounds: [
            { name: "AB dışı", open: "2027-01-01", deadline: "2027-03-31", audience: "non-eu" },
            { name: "AB", open: "2027-01-01", deadline: "2027-07-15", audience: "eu" },
          ],
        },
      ],
    } as unknown as ProgramView;
    const nonEuEvents = buildCalendar([v], [de], [], true);
    expect(nonEuEvents).toHaveLength(1);
    expect(nonEuEvents[0].e).toBe("2027-03-31");

    const ics = buildIcs([{ uid: "w1", start: "2027-01-01", end: "2027-03-31", title: "X · Y başvurusu", alarmDays: [14, 3] }]);
    expect(ics).toContain("UID:w1-son@master-atlasi");
    expect(ics).toContain("SUMMARY:Son gün: X · Y başvurusu");
  });
});

describe("Soru-Cevap edits", () => {
  const base: QaEditable = { id: "a", q: "Soru bir?", topic: "Dil", asked: "2026-11-01", checked: "2026-11-02", short: "Kısa.", unverified: ["x"], sources: [{ label: "L", url: "https://e.org" }] };
  const other: QaEditable = { ...base, id: "b", q: "Soru iki?" };

  it("keeps only the fields that differ from the original", () => {
    const e = qaEditFromDraft(base, { title: "Soru bir?", q: "Soru bir?", topic: "Dil şartı", short: " Kısa. ", unverified: ["x"], sources: base.sources }, undefined, "t1");
    expect(e).toEqual({ updated: "t1", base: "2026-11-02", topic: "Dil şartı" });
    // the body saved earlier is kept when the draft leaves the body alone
    expect(qaEditFromDraft(base, { title: "", q: base.q, topic: base.topic, short: base.short, unverified: [], sources: base.sources }, "<p>eski</p>", "t2")).toMatchObject({ body: "<p>eski</p>", unverified: [] });
  });

  it("lays edits over entries, hides deleted ones and flags a revised original", () => {
    const edits = cleanQaEdits({ a: { updated: "t1", short: "Yeni.", body: "<p>b</p>", base: "2026-11-01" }, b: { updated: "t1", deleted: true }, junk: { short: "no time" } });
    expect(Object.keys(edits)).toEqual(["a", "b"]);
    const shown = applyQaEdits([base, other], edits);
    expect(shown.map(e => e.id)).toEqual(["a"]);
    expect(shown[0]).toMatchObject({ short: "Yeni.", bodyHtml: "<p>b</p>", editedAt: "t1", revised: true });
    expect(deletedQa([base, other], edits).map(e => e.id)).toEqual(["b"]);
    // a reset leaves an empty edit: the original shows unchanged
    expect(isQaEdited({ updated: "t2" })).toBe(false);
    expect(applyQaEdits([base], { a: { updated: "t2" } })[0]).toBe(base);
  });

  it("merges by answer, the later change winning, and survives the user-data mirror", () => {
    const m = mergeQaEdits({ a: { updated: "2", short: "x" }, b: { updated: "1" } }, { a: { updated: "1", deleted: true }, b: { updated: "1", deleted: true } });
    expect(m.a).toEqual({ updated: "2", short: "x" });
    expect(m.b.deleted).toBe(true);
    const u = mergeUser({ ...EMPTY_USER, qa: { a: { updated: "2026-11-14T10:00:00Z", deleted: true } }, updated: "2026-11-14T10:00:00Z" }, { ...EMPTY_USER, qa: { a: { updated: "2026-11-13T10:00:00Z", short: "eski" }, c: { updated: "2026-11-13T10:00:00Z", topic: "T" } }, updated: "2026-11-13T10:00:00Z" });
    expect(u.qa?.a.deleted).toBe(true);
    expect(u.qa?.c.topic).toBe("T");
    expect(pickUser({ ...EMPTY_USER, qa: { a: { updated: "t", title: "B" } } }).qa).toEqual({ a: { updated: "t", title: "B" } });
    expect(hasUserData({ ...EMPTY_USER, qa: { a: { updated: "t", deleted: true } } })).toBe(true);
    expect(() => parseBackup(JSON.stringify({ profile: { gpaScale: 4, nonEU: true, ects: {} }, qa: { a: { short: "zamansız" } } }))).toThrow("qa");
  });

  it("reads sources back from 'label | url' lines", () => {
    const text = sourceLines([{ label: "ETS | rapor", url: "https://ets.org" }, { label: "Y", url: "https://y.org" }]);
    expect(parseSourceLines(text + "\n\nhttps://z.org\n")).toEqual([{ label: "ETS | rapor", url: "https://ets.org" }, { label: "Y", url: "https://y.org" }, { label: "https://z.org", url: "https://z.org" }]);
  });
});

describe("toefl scales", () => {
  it("maps 0–120 totals to ETS bands", () => {
    expect(toeflBand(120)).toBe(6);
    expect(toeflBand(114)).toBe(6);
    expect(toeflBand(113)).toBe(5.5);
    expect(toeflBand(90)).toBe(4.5);
    expect(toeflBand(79)).toBe(4);
    expect(toeflBand(71)).toBe(3.5);
    expect(toeflBand(0)).toBe(1);
  });
  it("gives the range of a band", () => {
    expect(toeflBandRange(6)).toEqual([114, 120]);
    expect(toeflBandRange(4)).toEqual([72, 85]);
    expect(toeflBandRange(1)).toEqual([0, 11]);
  });
  it("checks a requirement on either scale", () => {
    expect(toeflAtLeast(90, 90, "old")).toBe(true);
    expect(toeflAtLeast(89, 90, "old")).toBe(false);
    expect(toeflAtLeast(72, 4, "new")).toBe(true);
    expect(toeflAtLeast(71, 4, "new")).toBe(false);
    expect(toeflAtMost(80, 80, "old")).toBe(true);
    expect(toeflAtMost(81, 80, "old")).toBe(false);
    expect(toeflAtMost(85, 4, "new")).toBe(true);
    expect(toeflAtMost(86, 4, "new")).toBe(false);
  });
});

describe("entrance exam rule", () => {
  it("sorts a program into one exam category", () => {
    expect(examKind({ ales: { min: 65, minGreQ: 149 } }, "tr")).toBe("alesOrGre");
    expect(examKind({ ales: { required: true, greAccepted: true } }, "tr")).toBe("alesOrGre");
    expect(examKind({ ales: { min: 55, greAccepted: false } }, "tr")).toBe("ales");
    // GRE not recorded: still listed as ALES only, the label says nothing about GRE
    expect(examKind({ ales: { min: 60 } }, "tr")).toBe("ales");
    expect(examKind({ ales: { notRequired: true } }, "tr")).toBe("none");
    expect(examKind({}, "tr")).toBe("unknown");
    // abroad a missing GRE record means "not required"
    expect(examKind({}, "de")).toBe("none");
    expect(examKind({ gre: { policy: "recommended" } }, "it")).toBe("none");
    expect(examKind({ gre: { policy: "required", minQuant: 162 } }, "de")).toBe("gre");
  });
  it("labels the rule for program rows", () => {
    expect(examLabel({ ales: { min: 65, minGreQ: 149 } }, "tr", 2.75)).toBe("ALES 65 / GRE Q 149");
    expect(examLabel({ ales: { min: 55, greAccepted: false } }, "tr", 2.75)).toBe("ALES 55 · GRE geçmez");
    expect(examLabel({ ales: { required: true, greAccepted: true } }, "tr", 2.75)).toBe("ALES (eşik ?) / GRE");
    expect(examLabel({ ales: { min: 60 } }, "tr", 2.75)).toBe("ALES 60");
    expect(examLabel({ ales: { min: { default: 80, tiers: [{ gpa: 2.75, ales: 80 }, { gpa: 2.6, ales: 85 }] } } }, "tr", 2.5)).toBe("ALES: GNO yetmiyor");
    expect(examLabel({ ales: { notRequired: true } }, "tr", 2.75)).toBe("ALES yok");
    expect(examLabel({}, "tr", 2.75)).toBe("Sınav: kayıt yok");
    expect(examLabel({}, "de", 2.75)).toBeNull();
  });
  it("filters by exam category and reads old links", () => {
    const T = new Date("2026-11-16T00:00:00Z");
    const mk = (id: string, country: string, requirements: object) =>
      ({ view: { key: `${id}/p`, uni: { id, short: id, country, city: "X", rankings: {}, people: [], name: id }, program: { name: id, degree: "", fields: [], levels: [], languages: [] }, country: { name: id }, intakes: [], requirements, scholarships: [] }, next: null, cost: { eurPerYear: 0, free: true, tuitionFree: true, lines: [], hasRegionalFee: false }, check: { overall: "ok", items: [], unchecked: [] } }) as unknown as Parameters<typeof applyFilters>[0][number];
    const xs = [
      mk("either", "tr", { ales: { min: 65, minGreQ: 149 } }),
      mk("alesonly", "tr", { ales: { min: 55, greAccepted: false } }),
      mk("free", "tr", { ales: { notRequired: true } }),
      mk("blank", "tr", {}),
      mk("de", "de", {}),
      mk("rwth", "de", { gre: { policy: "required" } }),
    ];
    const ids = (f: Partial<typeof DEFAULT_FILTERS>) => applyFilters(xs, { ...DEFAULT_FILTERS, sort: "uni", ...f }, { shortlist: [], T }).map(x => x.view.uni.id);
    expect(ids({ exam: ["alesOrGre"] })).toEqual(["either"]);
    expect(ids({ exam: ["none"] })).toEqual(["de", "free"]);
    expect(ids({ exam: ["unknown"] })).toEqual(["blank"]);
    expect(ids({ exam: ["alesOrGre", "ales"] })).toEqual(["alesonly", "either"]);
    // old URL flags still work
    expect(parseFilters(new URLSearchParams("noAles=1")).exam).toEqual(["none"]);
    expect(parseFilters(new URLSearchParams("greReq=1")).exam).toEqual(["gre"]);
    expect(parseFilters(new URLSearchParams("noGre=1")).exam).toEqual(["none", "alesOrGre", "ales", "unknown"]);
    expect(serializeFilters(parseFilters(new URLSearchParams("noAles=1"))).toString()).toBe("exam=none");
  });
  it("filters German programs by application route", () => {
    const T = new Date("2026-12-12T00:00:00Z");
    const mk = (id: string, country: string, mode?: string) =>
      ({ view: { key: `${id}/p`, uni: { id, short: id, country, city: "X", rankings: {}, people: [], name: id }, program: { name: id, degree: "", fields: [], levels: [], languages: [] }, country: { name: id }, intakes: [], requirements: mode ? { uniAssist: { mode, status: "kesin" } } : {}, scholarships: [] }, next: null, cost: { eurPerYear: 0, free: true, tuitionFree: true, lines: [], hasRegionalFee: false }, check: { overall: "ok", items: [], unchecked: [] } }) as unknown as Parameters<typeof applyFilters>[0][number];
    const xs = [mk("tum", "de", "vpd"), mk("kiel", "de", "full"), mk("kit", "de", "no"), mk("odtu", "tr")];
    const ids = (apply: string[]) => applyFilters(xs, { ...DEFAULT_FILTERS, sort: "uni", apply }, { shortlist: [], T }).map(x => x.view.uni.id);
    expect(ids([])).toHaveLength(4);
    expect(ids(["vpd"])).toEqual(["tum"]);
    expect(ids(["vpd", "full"])).toEqual(["kiel", "tum"]);
    expect(ids(["no"])).toEqual(["kit"]);
    const f = { ...DEFAULT_FILTERS, apply: ["vpd", "full"] };
    expect(serializeFilters(f).get("apply")).toBe("vpd,full");
    expect(parseFilters(serializeFilters(f))).toEqual(f);
  });
  it("checks an ALES rule without a known threshold", () => {
    const c = checkRequirements({ ales: { required: true, greAccepted: true } }, { ...EMPTY_PROFILE, ales: 80 });
    const item = c.items.find(i => i.key === "ales");
    expect(item?.status).toBe("unknown");
    expect(item?.need).toBe("ALES veya GRE (eşik bilinmiyor)");
  });
});

describe("splitNotePoints", () => {
  it("keeps single sentences intact and splits multi-condition paragraphs", () => {
    expect(splitNotePoints("")).toEqual([]);
    expect(splitNotePoints("Baharda da alım var.")).toEqual(["Baharda da alım var."]);
    expect(splitNotePoints("İlk koşul burada geçerlidir.\nİkinci koşul yeni satırda.")).toEqual([
      "İlk koşul burada geçerlidir.",
      "İkinci koşul yeni satırda.",
    ]);
  });

  it("protects abbreviations, CEFR prefixes, dates, and parentheticals", () => {
    expect(splitNotePoints("C1. IELTS en az 7.0 (her bölüm ≥ 6.0) ve M.Sc. gereklidir. Türkiye listede yok.")).toEqual([
      "C1. IELTS en az 7.0 (her bölüm ≥ 6.0) ve M.Sc. gereklidir.",
      "Türkiye listede yok.",
    ]);
    expect(splitNotePoints("T.C. vatandaşları için başvuru 15. Ekim tarihinde kapanır. Yeni yönetmelik § 5 Abs. 1 Nr. 2 uyarındadır.")).toEqual([
      "T.C. vatandaşları için başvuru 15. Ekim tarihinde kapanır.",
      "Yeni yönetmelik § 5 Abs. 1 Nr. 2 uyarındadır.",
    ]);
    expect(splitNotePoints("Uzmanlıklar: teorik bilgisayar, yazılım müh. ve güvenlik … Geç geliş (WS 2026/27): 31 Ekim son gündür.")).toEqual([
      "Uzmanlıklar: teorik bilgisayar, yazılım müh. ve güvenlik …",
      "Geç geliş (WS 2026/27): 31 Ekim son gündür.",
    ]);
  });

  it("splits long semicolon rule chains while keeping colon enumerations and lowercase continuations intact", () => {
    expect(
      splitNotePoints(
        "TOEFL 'Best Score' ve Home Edition kabul edilmiyor; ETS raporu istenmiyor, puan sisteme yazılıp sonuç belgesi yükleniyor; Türkiye'de sınav devlet üniversitesi binasında olmalı.",
      ),
    ).toEqual([
      "TOEFL 'Best Score' ve Home Edition kabul edilmiyor",
      "ETS raporu istenmiyor, puan sisteme yazılıp sonuç belgesi yükleniyor",
      "Türkiye'de sınav devlet üniversitesi binasında olmalı.",
    ]);
    expect(
      splitNotePoints(
        "Padova İngilizce sertifika listesi (B2 eşikleri): IELTS Academic veya General 6,0; TOEFL iBT 86; Cambridge 173; PTE Academic 65; Duolingo 115.",
      ),
    ).toEqual([
      "Padova İngilizce sertifika listesi (B2 eşikleri): IELTS Academic veya General 6,0; TOEFL iBT 86; Cambridge 173; PTE Academic 65; Duolingo 115.",
    ]);
    expect(
      splitNotePoints(
        "Verbal 143 = 16. yüzdelik, 142 = 14. yüzdelik dilimdir; yani en az 143 puan gerekir ve bu sınır yıldan yıla değişebilir.",
      ),
    ).toEqual([
      "Verbal 143 = 16. yüzdelik, 142 = 14. yüzdelik dilimdir; yani en az 143 puan gerekir ve bu sınır yıldan yıla değişebilir.",
    ]);
  });
});

describe("checkRequirements areaIndex & pickProgramSources", () => {
  it("attaches 0-based areaIndex to each ects check item", () => {
    const r = checkRequirements(
      {
        ects: {
          areas: [
            { area: "Sistemler", min: 20, keys: ["systems"] },
            { area: "Teori", min: 10, keys: ["theory"] },
          ],
        },
      },
      { ...EMPTY_PROFILE, ects: { systems: 24 } },
    );
    const ectsItems = r.items.filter(i => i.key === "ects");
    expect(ectsItems).toHaveLength(2);
    expect(ectsItems.map(i => i.areaIndex)).toEqual([0, 1]);
  });

  it("dedupes links and includes program.links in panel source buckets", () => {
    const dupUrl = "https://example.edu/admission";
    const view = {
      key: "uni/cs",
      program: {
        sources: [{ label: "Kabul şartları", url: dupUrl }],
        links: [
          { label: "Kabul şartları (link)", url: dupUrl },
          { label: "Son günler ve takvim", url: "https://example.edu/dates" },
        ],
      },
      uni: {
        sources: [{ label: "TU dönem katkı payı", url: "https://example.edu/fees" }],
        links: [{ label: "FU Berlin – Gebühren", url: "https://example.edu/gebuehren" }],
      },
      requirements: {
        uniAssist: { mode: "full", status: "kesin", source: "https://uni-assist.example/list" },
      },
    } as unknown as ProgramView;
    expect(dedupeLinks([{ label: "A", url: dupUrl }, { label: "B", url: dupUrl }])).toHaveLength(1);
    const picked = pickProgramSources(view);
    expect(picked.req.map(s => s.url)).toEqual([dupUrl, "https://uni-assist.example/list"]);
    expect(picked.date.map(s => s.url)).toEqual(["https://example.edu/dates"]);
    expect(picked.cost.map(s => s.url)).toEqual(["https://example.edu/fees", "https://example.edu/gebuehren"]);
    expect(picked.all.map(s => s.url)).toEqual([dupUrl, "https://example.edu/dates", "https://example.edu/gebuehren", "https://example.edu/fees"]);
  });
});

describe("filterLinkGroups", () => {
  const sample: LinkGroup[] = [
    {
      id: "ulkeler",
      label: "Ülkeler",
      items: [
        { value: "ulke:tr", label: "Türkiye", keywords: "tr ülke" },
        { value: "ulke:de", label: "Almanya", keywords: "de ülke" },
      ],
    },
    {
      id: "uni:lmu",
      label: "LMU",
      items: [
        { value: "okul:lmu", label: "LMU", tag: "Okulun geneli", keywords: "Ludwig-Maximilians-Universität München okul" },
        { value: "lmu/ds", label: "Data Science", keywords: "Ludwig-Maximilians-Universität München program" },
        { value: "hoca:lmu/bischl", label: "Prof. Dr. Bernd Bischl", tag: "Hoca", keywords: "München hoca" },
      ],
    },
  ];

  it("returns all groups unchanged for blank queries", () => {
    expect(filterLinkGroups(sample, "   ", norm)).toBe(sample);
  });

  it("matches accent-insensitively across group labels, item labels, tags, and keywords", () => {
    expect(filterLinkGroups(sample, "turkiye", norm).map(g => g.items.map(i => i.value))).toEqual([["ulke:tr"]]);
    expect(filterLinkGroups(sample, "munchen data", norm).map(g => g.items.map(i => i.value))).toEqual([["lmu/ds"]]);
    expect(filterLinkGroups(sample, "lmu hoca", norm).map(g => g.items.map(i => i.value))).toEqual([["hoca:lmu/bischl"]]);
    expect(filterLinkGroups(sample, "ulkeler", norm).map(g => g.items.map(i => i.value))).toEqual([["ulke:tr", "ulke:de"]]);
    expect(filterLinkGroups(sample, "olmayan-kayit", norm)).toEqual([]);
  });
});

describe("manual note drag-and-drop ordering", () => {
  const mk = (id: string, title: string, updated: string, extra: Partial<Note> = {}): Note => ({
    id,
    title,
    body: "",
    created: updated,
    updated,
    ...extra,
  });

  it("reorders notes within the same pin group without altering content updated timestamps", () => {
    const base: Note[] = [
      mk("a", "A", "2026-11-10T10:00:00.000Z"),
      mk("b", "B", "2026-11-09T10:00:00.000Z"),
      mk("c", "C", "2026-11-08T10:00:00.000Z"),
      mk("p", "Pinned", "2026-11-01T10:00:00.000Z", { pinned: true }),
    ];
    const moved = reorderNotesList(base, "c", "a", "before", "updated", "2026-11-28T19:00:00.000Z");
    expect(visibleNotes(moved, "", norm, { sort: "manual" }).map(n => n.id)).toEqual(["p", "c", "a", "b"]);
    // updated timestamps are untouched, so switching back to "updated" preserves original edit order
    expect(visibleNotes(moved, "", norm, { sort: "updated" }).map(n => n.id)).toEqual(["p", "a", "b", "c"]);
    expect(moved.find(n => n.id === "c")?.updated).toBe("2026-11-08T10:00:00.000Z");
    // cross-pin-group drag is ignored
    expect(reorderNotesList(moved, "c", "p", "before", "manual", "2026-11-28T19:01:00.000Z")).toBe(moved);
    // newly created note without order appears at top of its group in manual sort
    const withNew = [...moved, mk("d", "Yeni", "2026-11-28T19:02:00.000Z")];
    expect(visibleNotes(withNew, "", norm, { sort: "manual" }).map(n => n.id)).toEqual(["p", "d", "c", "a", "b"]);
  });

  it("merges content edits and manual reorders independently without losing either", () => {
    const edited = mk("a", "Yeni Başlık", "2026-11-28T19:05:00.000Z", { order: 2000, orderUpdated: "2026-11-28T19:00:00.000Z" });
    const reordered = mk("a", "Eski Başlık", "2026-11-10T10:00:00.000Z", { order: 0, orderUpdated: "2026-11-28T19:06:00.000Z" });
    expect(notesDiffer([edited], [reordered])).toBe(true);
    const merged = mergeNotes([edited], [reordered]);
    expect(merged[0].title).toBe("Yeni Başlık");
    expect(merged[0].updated).toBe("2026-11-28T19:05:00.000Z");
    expect(merged[0].order).toBe(0);
    expect(merged[0].orderUpdated).toBe("2026-11-28T19:06:00.000Z");
  });
});

describe("continueNumberedList (Shift+Enter auto-increment)", () => {
  it("increments numbered items with or without space, parenthesis, and indentation", () => {
    expect(continueNumberedList("1. İlk madde", 12, 12)).toEqual({ body: "1. İlk madde\n2. ", cursor: 16 });
    expect(continueNumberedList("1.istanbulda yüksek", 19, 19)).toEqual({ body: "1.istanbulda yüksek\n2. ", cursor: 23 });
    expect(continueNumberedList("  4) Dördüncü", 13, 13)).toEqual({ body: "  4) Dördüncü\n  5) ", cursor: 19 });
    expect(continueNumberedList("9. Dokuz", 8, 8)).toEqual({ body: "9. Dokuz\n10. ", cursor: 13 });
  });

  it("handles multi-line items, single blank line spacing, and mid-line cursor/selection", () => {
    const multi = "1. Birinci satır\nikinci satır";
    expect(continueNumberedList(multi, multi.length, multi.length)).toEqual({
      body: `${multi}\n2. `,
      cursor: multi.length + 4,
    });
    const spaced = "2. İkinci soru\n";
    expect(continueNumberedList(spaced, spaced.length, spaced.length)).toEqual({
      body: "2. İkinci soru\n\n3. ",
      cursor: spaced.length + 4,
    });
    expect(continueNumberedList("1. Bir eski iki", 7, 12)).toEqual({
      body: "1. Bir \n2. iki",
      cursor: 11,
    });
  });

  it("ignores plain prose, decimal numbers (like GPA 2.0), headings, bullets, and distant sections", () => {
    expect(continueNumberedList("Düz metin notu", 14, 14)).toBeNull();
    expect(continueNumberedList("2.0 ve iyi ortalama istiyor", 27, 27)).toBeNull();
    expect(continueNumberedList("1. Bir\n# Yeni başlık\nMetin", 26, 26)).toBeNull();
    expect(continueNumberedList("1. Bir\n- Madde", 14, 14)).toBeNull();
    expect(continueNumberedList("1. Bir\n\n\nYeni bölüm", 19, 19)).toBeNull();
  });
});

function hexLuminance(hex: string): number {
  const clean = hex.replace("#", "");
  const [r, g, b] = [0, 2, 4].map(i => {
    const c = parseInt(clean.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrastRatio(fg: string, bg: string): number {
  const l1 = hexLuminance(fg);
  const l2 = hexLuminance(bg);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

describe("themes", () => {
  it("provides 2 classic themes plus 10 new themes (5 light, 5 dark)", () => {
    expect(THEMES).toHaveLength(12);
    expect(new Set(THEME_IDS).size).toBe(12);
    expect(new Set(THEMES.map(t => t.name)).size).toBe(12);
    expect(THEMES.filter(t => t.classic).map(t => t.id)).toEqual(["light", "dark"]);
    const added = THEMES.filter(t => !t.classic);
    expect(added).toHaveLength(10);
    expect(added.filter(t => t.scheme === "light")).toHaveLength(5);
    expect(added.filter(t => t.scheme === "dark")).toHaveLength(5);
  });

  it("resolves saved preferences and preserves backward compatibility", () => {
    expect(isThemeId("light")).toBe(true);
    expect(isThemeId("dark")).toBe(true);
    expect(isThemeId("parchment")).toBe(true);
    expect(isThemeId("unknown")).toBe(false);
    expect(parseThemeChoice("dark")).toBe("dark");
    expect(parseThemeChoice("midnight")).toBe("midnight");
    expect(parseThemeChoice(null)).toBe("system");
    expect(parseThemeChoice("bogus")).toBe("system");
    expect(resolveTheme("system", false).id).toBe("light");
    expect(resolveTheme("system", true).id).toBe("dark");
    expect(resolveTheme("espresso", false).id).toBe("espresso");
    expect(getTheme("plum").scheme).toBe("dark");
  });

  it("keeps base.css, index.html pre-paint script, and WCAG contrast >= 4.5:1 in sync", () => {
    const rootDir = path.resolve(import.meta.dirname, "../..");
    const baseCss = fs.readFileSync(path.join(rootDir, "src/styles/base.css"), "utf8");
    const indexHtml = fs.readFileSync(path.join(rootDir, "index.html"), "utf8");

    expect(baseCss).toContain(":root:not([data-theme]){");
    for (const t of THEMES) {
      expect(indexHtml).toContain(`${t.id}: "${t.themeColor}"`);
      if (t.id !== "light") {
        expect(baseCss).toContain(`:root[data-theme="${t.id}"]{`);
      }
    }

    const extractVars = (selector: string): Record<string, string> => {
      const start = baseCss.indexOf(selector);
      expect(start).toBeGreaterThanOrEqual(0);
      const bodyStart = baseCss.indexOf("{", start);
      const bodyEnd = baseCss.indexOf("}", bodyStart);
      const block = baseCss.slice(bodyStart + 1, bodyEnd);
      const vars: Record<string, string> = {};
      for (const m of block.matchAll(/(--[a-z0-9-]+)\s*:\s*(#[0-9a-fA-F]{6})\b/g)) {
        vars[m[1]] = m[2];
      }
      return vars;
    };

    const textPairs: [string, string][] = [
      ["--ink", "--bg"], ["--ink", "--paper"], ["--ink", "--rail"], ["--ink", "--sunk"], ["--ink", "--sunk-2"],
      ["--ink-2", "--paper"], ["--ink-2", "--rail"], ["--ink-2", "--sunk"],
      ["--muted", "--paper"], ["--muted", "--rail"], ["--muted", "--sunk"],
      ["--accent", "--paper"], ["--accent", "--rail"], ["--accent", "--sunk"], ["--accent", "--accent-soft"], ["--accent-ink", "--accent"],
      ["--copper", "--paper"], ["--copper", "--copper-soft"],
      ["--ok", "--paper"], ["--ok", "--ok-soft"],
      ["--warn", "--paper"], ["--warn", "--warn-soft"], ["--warn", "--sunk"],
      ["--bad", "--paper"], ["--bad", "--bad-soft"],
    ];

    for (const t of THEMES) {
      const vars = extractVars(t.id === "light" ? ":root{" : `:root[data-theme="${t.id}"]{`);
      for (const [fg, bg] of textPairs) {
        expect(vars[fg], `${t.id} missing ${fg}`).toBeTruthy();
        expect(vars[bg], `${t.id} missing ${bg}`).toBeTruthy();
        expect(contrastRatio(vars[fg], vars[bg]), `${t.id}: ${fg} on ${bg}`).toBeGreaterThanOrEqual(4.5);
      }
      // --star is graphical (star icon & shortlist rail); new themes also clear 4.5:1, classic clears 3:1 UI contrast
      const minStar = t.classic ? 3.0 : 4.5;
      expect(contrastRatio(vars["--star"], vars["--paper"]), `${t.id}: --star on --paper`).toBeGreaterThanOrEqual(minStar);
      expect(contrastRatio(vars["--star"], vars["--sunk"]), `${t.id}: --star on --sunk`).toBeGreaterThanOrEqual(minStar);
    }
  });
});

describe("missed deadlines filter", () => {
  const T = parseD("2026-12-01");
  const fx: Fx = { date: "2026-10-23", source: "", perEUR: { EUR: 1 } };
  const country = { code: "de", name: "Almanya", flag: "DE", currency: "EUR", terms: { summer: { name: "Yaz", starts: "Nis" }, winter: { name: "Kış", starts: "Eki" } }, summary: "", facts: [], regionalFees: [], scholarships: [], timeline: [], sources: [], verifiedAt: "2026-11-01" } as unknown as Country;
  const mkView = (id: string, intakes: Intake[]) => ({
    key: `${id}/cs`,
    uni: { id, short: id, name: id, country: "de", city: "X", type: "state", topTier: false, languages: ["en"], rankings: {}, intakes: [], scholarships: [], people: [], links: [], sources: [], verifiedAt: "2026-11-01", programs: [] },
    program: { id: "cs", name: id, degree: "M.Sc.", levels: ["master-thesis"], fields: ["core"], languages: ["en"], scholarships: [], links: [], sources: [], unverified: [] },
    country,
    intakes,
    requirements: {},
    costs: { tuition: { kind: "free" } },
    scholarships: [],
    nationalScholarships: [],
  }) as unknown as ProgramView;

  const viewsList = [
    mkView("closed", [
      { term: "summer", cycle: "2027", offered: "yes", status: "kesin", rounds: [{ name: "normal", deadline: "2026-11-15", audience: "all" }, { name: "AEA", deadline: "2027-01-15", audience: "eu" }] },
    ]),
    mkView("closedRecent", [
      { term: "summer", cycle: "2027", offered: "yes", status: "kesin", rounds: [{ name: "1. tur", deadline: "2026-10-15", audience: "all" }, { name: "2. tur", deadline: "2026-11-25", audience: "all" }] },
    ]),
    mkView("partial", [
      { term: "summer", cycle: "2027", offered: "yes", status: "kesin", rounds: [{ name: "normal", deadline: "2026-11-30", audience: "all" }] },
      { term: "winter", cycle: "2027-28", offered: "yes", status: "tahmin", rounds: [{ name: "normal", deadline: "2027-05-31", audience: "all" }] },
    ]),
    mkView("openPastOnly", [
      { term: "winter", cycle: "2027-28", offered: "yes", status: "tahmin", rounds: [{ name: "normal", open: "2026-10-01", audience: "all" }] },
    ]),
    mkView("upcomingOnly", [
      { term: "winter", cycle: "2027-28", offered: "yes", status: "kesin", rounds: [{ name: "normal", deadline: "2027-03-15", audience: "all" }] },
    ]),
    mkView("noDates", []),
  ];
  const derived = derive(viewsList, { profile: { ...EMPTY_PROFILE, nonEU: true }, fx, T });

  it("filters closed vs any missed deadlines and sorts appropriately", () => {
    const run = (patch: Partial<typeof DEFAULT_FILTERS>) => applyFilters(derived, { ...DEFAULT_FILTERS, ...patch }, { shortlist: [], T }).map(d => d.view.uni.id);
    expect(run({ missed: "closed" })).toEqual(["closedRecent", "closed"]);
    expect(run({ missed: "any" })).toEqual(["partial", "closedRecent", "closed"]);
    expect(run({ missed: "any", due: 200 })).toEqual(["partial"]);
    expect(run({})).toEqual(["upcomingOnly", "partial", "closedRecent", "closed", "noDates", "openPastOnly"]);
  });

  it("round-trips missed filter through URL params", () => {
    expect(serializeFilters({ ...DEFAULT_FILTERS, missed: "closed" }).toString()).toBe("missed=closed");
    expect(parseFilters(new URLSearchParams("missed=any")).missed).toBe("any");
    expect(parseFilters(new URLSearchParams("missed=bogus")).missed).toBe("");
  });

  it("formats pastSummary with daysAgo, term name, extra count, and multi-round title", () => {
    const closedRecent = derived.find(d => d.view.uni.id === "closedRecent")!;
    const sum = pastSummary(closedRecent, T)!;
    expect(sum).toMatchObject({ date: "2026-11-25", term: "Yaz", daysAgo: 6, extra: 1, status: "kesin" });
    expect(sum.title).toContain("Yaz 2027 (2. tur): 25 Kasım 2026");
    expect(sum.title).toContain("Yaz 2027 (1. tur): 15 Ekim 2026");
    expect(pastSummary(derived.find(d => d.view.uni.id === "noDates")!, T)).toBeNull();
  });
});
