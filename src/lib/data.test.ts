// Checks that run against the real files in data/ and src/content/, so a broken reference or an
// impossible value fails `npm test` instead of showing up on screen.
import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { parseDataset } from "../data/dataset";
import { DateStr, Requirements, Scholarship } from "../schema";
import { buildViews } from "./programs";
import { readDataFiles } from "../../scripts/read-data";
import { auditDataset } from "../../scripts/audit-data";

const ROOT = path.resolve(__dirname, "../..");
const { dataset, errors, warnings } = parseDataset(readDataFiles(path.join(ROOT, "data")));
const views = buildViews(dataset);

describe("data files", () => {
  it("parse without errors or override warnings", () => {
    expect(errors).toEqual([]);
    expect(warnings).toEqual([]);
  });
  it("every German program states its uni-assist route and every ECTS area is mapped", () => {
    for (const v of views) {
      if (v.country.code === "de") expect(v.requirements.uniAssist, v.key).toBeTruthy();
      for (const a of v.requirements.ects?.areas ?? []) expect(a.keys?.length, `${v.key}: ${a.area}`).toBeGreaterThan(0);
    }
  });
  it("Soru-Cevap and guide links point at records that exist", () => {
    const dir = path.join(ROOT, "src/content/qa");
    const keys = new Set(views.map(v => v.key));
    const unis = new Set(dataset.universities.map(u => u.id));
    const missing: string[] = [];
    for (const f of fs.readdirSync(dir).filter(f => /^\d{4}-\d{2}-\d{2}\.tsx$/.test(f))) {
      const src = fs.readFileSync(path.join(dir, f), "utf8");
      for (const m of src.matchAll(/<P k="([^"]+)"/g)) if (!keys.has(m[1])) missing.push(`${f}: program ${m[1]}`);
      for (const m of src.matchAll(/<U id="([^"]+)"/g)) if (!unis.has(m[1])) missing.push(`${f}: okul ${m[1]}`);
    }
    for (const gf of ["GermanyGuide.tsx", "TurkeyGuide.tsx"]) {
      const src = fs.readFileSync(path.join(ROOT, "src/content", gf), "utf8");
      for (const m of src.matchAll(/\bp\(\s*"([^"]+)"\s*,\s*"([^"]+)"/g)) {
        const k = `${m[1]}/${m[2]}`;
        if (!keys.has(k)) missing.push(`${gf}: program ${k}`);
      }
      for (const m of src.matchAll(/to="\/program\/([^"?#]+)"/g)) if (!keys.has(m[1])) missing.push(`${gf}: program ${m[1]}`);
      for (const m of src.matchAll(/to="\/okul\/([^"?#]+)"/g)) if (!unis.has(m[1])) missing.push(`${gf}: okul ${m[1]}`);
    }
    expect(missing).toEqual([]);
  });
});

describe("schema guards", () => {
  it("rejects dates that are not on the calendar", () => {
    expect(DateStr.safeParse("2027-02-28").success).toBe(true);
    expect(DateStr.safeParse("2027-02-30").success).toBe(false);
    expect(DateStr.safeParse("2027-13-01").success).toBe(false);
  });
  it("rejects scores outside their scale and a GPA floor above the scale", () => {
    expect(Requirements.safeParse({ english: { ielts: 9.5 } }).success).toBe(false);
    expect(Requirements.safeParse({ english: { toefl: 121 } }).success).toBe(false);
    expect(Requirements.safeParse({ english: { yokdil: 105 } }).success).toBe(false);
    expect(Requirements.safeParse({ english: { pte: 95 } }).success).toBe(false);
    expect(Requirements.safeParse({ english: { duolingo: 170 } }).success).toBe(false);
    expect(Requirements.safeParse({ gre: { policy: "required", minQuant: 175 } }).success).toBe(false);
    expect(Requirements.safeParse({ gre: { policy: "required", minWriting: 6.5 } }).success).toBe(false);
    expect(Requirements.safeParse({ gpa: { min: 4.5, scale: 4 } }).success).toBe(false);
    expect(Requirements.safeParse({ gpa: { min: 75, scale: 100 }, english: { ielts: 6.5, yokdil: 80, pte: 65, duolingo: 120, notAccepted: ["yds", "pte"] } }).success).toBe(true);
  });
  it("wants a scholarship's status written out", () => {
    const s = { name: "X", provider: "Y", coverage: "Z" };
    expect(Scholarship.safeParse(s).success).toBe(false);
    expect(Scholarship.safeParse({ ...s, status: "tahmin" }).success).toBe(true);
  });
  it("flags a school file saved under the wrong path, a repeated term, a term the country lacks, country filename mismatches without index shift, and missing currencies on regional fees or scholarships", () => {
    const uni = {
      id: "x", country: "tr", name: "X", short: "X", city: "A", type: "state", languages: ["tr"], verifiedAt: "2026-11-01",
      intakes: [
        { term: "fall", cycle: "2027-28", offered: "yes", status: "tahmin" },
        { term: "fall", cycle: "2027-28", offered: "yes", status: "tahmin" },
        { term: "winter", cycle: "2027-28", offered: "yes", status: "tahmin" },
      ],
      scholarships: [{ name: "Burs", provider: "X", coverage: "Tam", amount: { amount: 500, currency: "CHF", per: "month" }, status: "tahmin" }],
      programs: [{ id: "a", name: "A", degree: "MSc", levels: ["master"], fields: ["core"], languages: ["en"] }],
    };
    const country = {
      code: "tr", name: "Türkiye", flag: "TR", currency: "TRY", terms: { fall: { name: "Güz", starts: "Eylül" } }, summary: "", verifiedAt: "2026-11-01",
      regionalFees: [{ region: "X", fee: { amount: 1000, currency: "USD", per: "semester" }, appliesTo: "non-eu", status: "kesin" }],
    };
    const r = parseDataset({
      countries: [{ file: "countries/broken.json", json: {} }, { file: "countries/wrong.json", json: country }],
      universities: [{ file: "universities/de/x.json", json: uni }],
      fields: { core: { n: "", d: "", note: "" } },
      fx: { date: "2026-11-01", source: "", perEUR: { EUR: 1 } },
      csr: [],
    });
    expect(r.errors.some(e => e.includes("countries/wrong.json: dosya adı ülke koduyla (tr) aynı olmalı"))).toBe(true);
    expect(r.errors.some(e => e.includes("dosya yolu universities/tr/x.json olmalı"))).toBe(true);
    expect(r.errors.some(e => e.includes("iki kez yazılmış"))).toBe(true);
    expect(r.errors.some(e => e.includes('"winter" dönemi'))).toBe(true);
    expect(r.errors.some(e => e.includes("fx.json'da USD kuru yok"))).toBe(true);
    expect(r.errors.some(e => e.includes("fx.json'da CHF kuru yok"))).toBe(true);
  });
  it("links every researched professor to valid fields, programs, and non-redirect URLs", () => {
    for (const roster of dataset.professors) {
      const uni = dataset.universities.find(u => u.id === roster.uni);
      expect(uni).toBeDefined();
      const progIds = new Set(uni!.programs.map(p => p.id));
      for (const prof of roster.professors) {
        for (const f of prof.fields) expect(dataset.fields).toHaveProperty(f);
        for (const pid of prof.programs) expect(progIds.has(pid)).toBe(true);
        for (const l of [...prof.links, ...prof.sources]) {
          expect(l.url).not.toContain("grounding-api-redirect");
        }
      }
    }
  });

  it("runs non-failing data completeness audit cleanly", () => {
    const groups = auditDataset(dataset, new Date(2026, 10, 10));
    expect(groups.find(g => g.id === "no-portal")).toBeUndefined();
    expect(groups.find(g => g.id === "no-the-world")).toBeUndefined();
    expect(groups.find(g => g.id === "no-intakes")).toBeUndefined();
  });
});
