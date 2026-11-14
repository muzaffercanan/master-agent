import path from "node:path";
import { describe, expect, it } from "vitest";
import { readDataFiles } from "../../scripts/read-data";
import { parseDataset } from "../data/dataset";
import {
  applyProfFilters,
  buildProfessorViews,
  DEFAULT_PROF_FILTERS,
  matchesProfProgram,
  matchesProfQuery,
  parseProfFilters,
  serializeProfFilters,
} from "./professors";

const ROOT = path.resolve(__dirname, "../..");

function makeFixtureDataset() {
  const real = readDataFiles(path.join(ROOT, "data"));
  const universities = real.universities.filter(
    u => u.file === "universities/tr/ozu.json" || u.file === "universities/de/tum.json",
  );
  return parseDataset({
    ...real,
    universities,
    rankings: [],
    professors: [
      {
        file: "professors/tr/ozu.json",
        json: {
          uni: "ozu",
          verifiedAt: "2026-11-14",
          professors: [
            {
              id: "emre-sefer",
              name: "Emre Sefer",
              title: "Doç. Dr.",
              department: "Yapay Zeka ve Veri Mühendisliği",
              lab: "Bio & FinML Lab",
              email: "emre.sefer@example.edu.tr",
              fields: ["ai", "data"],
              topics: ["fin-ml", "ml-dl"],
              keywords: ["FinBERT", "ETF", "ViT"],
              summary: "Finansal zaman serileri ve çok kipli ETF fiyat tahmini üzerine çalışır.",
              highlights: [{ period: "2015–2024", title: "Öne çıkan", detail: "Graf ve finansal tahmin modelleri." }],
              recentWork: ["ETF tahmini için ViT + FinBERT mimarileri"],
              mailHook: "Bitirme projesindeki ViT + FinBERT sonuçlarından referansla yazılabilir.",
              programs: ["yapay-zeka"],
              links: [{ label: "Resmi sayfa", url: "https://example.edu.tr/emre" }],
              sources: [{ label: "Google Scholar", url: "https://scholar.google.com" }],
              unverified: [],
              status: "kesin",
              verifiedAt: "2026-11-14",
            },
          ],
        },
      },
      {
        file: "professors/de/tum.json",
        json: {
          uni: "tum",
          verifiedAt: "2026-11-14",
          professors: [
            {
              id: "ada-example",
              name: "Ada Example",
              title: "Prof. Dr.",
              department: "Informatics",
              fields: ["ai", "data"],
              topics: ["llm-nlp", "multimodal"],
              keywords: ["LLM", "Multimodal"],
              summary: "Büyük dil modelleri ve çok kipli gösterim öğrenimi üzerine çalışır.",
              highlights: [{ period: "2022", title: "ACL Best Paper", detail: "Çok dilli akıl yürütme." }],
              recentWork: ["Multimodal agent değerlendirme kıstasları"],
              mailHook: "Çok ajanlı LLM orkestrasyonu deneyimi vurgulanabilir.",
              programs: [],
              links: [{ label: "Chair", url: "https://example.de/ada" }],
              sources: [{ label: "DBLP", url: "https://dblp.org" }],
              unverified: [],
              status: "kesin",
              verifiedAt: "2026-11-14",
            },
          ],
        },
      },
    ],
  });
}

describe("professors URL filters and view builder", () => {
  it("parses and round-trips ProfFilters through URLSearchParams", () => {
    const f = {
      ...DEFAULT_PROF_FILTERS,
      scope: "abroad" as const,
      country: ["de", "it"],
      city: [],
      uni: [],
      field: [],
      topic: ["fin-ml" as const, "llm-nlp" as const],
      prog: "",
      top: false,
      rank: 250,
      hasEmail: true,
      hid: false,
      q: "finbert etf",
      sort: "name" as const,
    };
    const qs = serializeProfFilters(f);
    expect(parseProfFilters(qs)).toEqual(f);
  });

  it("links explicit programs or falls back to overlapping fields", () => {
    const parsed = makeFixtureDataset();
    expect(parsed.errors).toEqual([]);
    const pviews = buildProfessorViews(parsed.dataset);
    expect(pviews).toHaveLength(2);
    const emre = pviews.find(v => v.prof.id === "emre-sefer")!;
    const ada = pviews.find(v => v.prof.id === "ada-example")!;
    expect(emre.linkedPrograms.map(p => p.id)).toEqual(["yapay-zeka"]);
    expect(ada.linkedPrograms.some(p => p.fields.some(f => ada.prof.fields.includes(f)))).toBe(true);
    expect(matchesProfProgram(emre, "ozu/yapay-zeka")).toBe(true);
    expect(matchesProfProgram(emre, "ozu/veri-bilimi")).toBe(false);
  });

  it("filters by scope, topic, rank, email, hidden school, and search tokens", () => {
    const parsed = makeFixtureDataset();
    expect(parsed.errors).toEqual([]);
    const pviews = buildProfessorViews(parsed.dataset);

    expect(applyProfFilters(pviews, { ...DEFAULT_PROF_FILTERS, scope: "tr" }).map(v => v.key)).toEqual(["ozu/emre-sefer"]);
    expect(applyProfFilters(pviews, { ...DEFAULT_PROF_FILTERS, topic: ["fin-ml"] }).map(v => v.key)).toEqual(["ozu/emre-sefer"]);
    expect(applyProfFilters(pviews, { ...DEFAULT_PROF_FILTERS, rank: 100 }).map(v => v.key)).toEqual(["tum/ada-example"]);
    expect(applyProfFilters(pviews, { ...DEFAULT_PROF_FILTERS, hasEmail: true }).map(v => v.key)).toEqual(["ozu/emre-sefer"]);
    expect(applyProfFilters(pviews, DEFAULT_PROF_FILTERS, { hidden: ["okul:tum"] }).map(v => v.key)).toEqual(["ozu/emre-sefer"]);
    expect(applyProfFilters(pviews, { ...DEFAULT_PROF_FILTERS, hid: true }, { hidden: ["okul:tum"] })).toHaveLength(2);
    expect(matchesProfQuery(pviews[0], "İSTANBUL finbert")).toBe(true);
    expect(matchesProfQuery(pviews[1], "ACL münih")).toBe(true);
    expect(matchesProfQuery(pviews[0], "ACL münih")).toBe(false);
  });
});
