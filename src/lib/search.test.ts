import { describe, expect, it } from "vitest";
import { buildIndex, groupHits, highlight, htmlText, queryWords, search, snippet, textOf, withSnippets, type SearchDoc } from "./search";
import { datasetDocs } from "./searchdocs";
import { data, professorViews, views } from "../state/data";

const doc = (over: Partial<SearchDoc>): SearchDoc => ({ id: "x", kind: "program", title: "", to: "/", body: "", ...over });

describe("textOf", () => {
  it("keeps human text and numbers, drops links, ids and enum codes", () => {
    const t = textOf({ id: "tu-wien", name: "TU Wien", status: "kesin", ects: 120, links: [{ label: "Program sayfası", url: "https://x.at" }], note: "https://y.at", deep: { a: ["Münih", true] } });
    expect(t).toBe("TU Wien · 120 · Program sayfası · Münih");
  });
  it("skips the keys it is told to", () => {
    expect(textOf({ name: "A", programs: [{ name: "B" }] }, new Set(["programs"]))).toBe("A");
  });
});

describe("htmlText", () => {
  it("drops tags, separates blocks and decodes entities", () => {
    expect(htmlText("<h3>Ücret</h3><p>1.500&nbsp;€ &amp; <b>harç</b></p><ul><li>a</li><li>b</li></ul>")).toBe("Ücret 1.500 € & harç a b");
    expect(htmlText("x&#8364;y &#x2192; &bogus;")).toBe("x€y → &bogus;");
  });
});

describe("queryWords", () => {
  it("folds, splits and keeps quoted phrases together", () => {
    expect(queryWords('Münih "bloke hesap" IELTS ielts')).toEqual(["munih", "bloke hesap", "ielts"]);
  });
});

describe("search", () => {
  const idx = buildIndex([
    doc({ id: "a", title: "Data Science", sub: "Mannheim", body: "GRE Quant 162 zorunlu. Seçim yalnızca GRE'ye göre." }),
    doc({ id: "b", kind: "qa", title: "Bloke hesap ne kadar?", body: "Almanya'da 2026 için aylık 992 € bloke hesap gerekiyor." }),
    doc({ id: "c", kind: "note", title: "Notum", body: "Mannheim'a mail at, data science GRE sor." }),
  ]);
  it("needs every word somewhere in the document", () => {
    expect(search(idx, "gre mannheim").map(h => h.doc.id).sort()).toEqual(["a", "c"]);
    expect(search(idx, "gre bloke")).toEqual([]);
    expect(search(idx, "   ")).toEqual([]);
  });
  it("ranks title hits above body hits", () => {
    expect(search(idx, "data science").map(h => h.doc.id)).toEqual(["a", "c"]);
  });
  it("is accent-insensitive in both directions", () => {
    expect(search(idx, "secim").map(h => h.doc.id)).toEqual(["a"]);
    expect(search(idx, "ALMANYA").map(h => h.doc.id)).toEqual(["b"]);
  });
  it("matches the Turkish, local and English names of a place", () => {
    const cities = buildIndex([doc({ id: "m", title: "Informatics", sub: "TUM · München" }), doc({ id: "v", body: "Vienna" })]);
    expect(search(cities, "münih").map(h => h.doc.id)).toEqual(["m"]);
    expect(search(cities, "viyana").map(h => h.doc.id)).toEqual(["v"]);
    expect(highlight("Studium in München", queryWords("munih")).find(s => s.hit)?.t).toBe("München");
  });
  it("groups by kind, best group first", () => {
    const g = groupHits(search(idx, "bloke"));
    expect(g.map(x => x.kind)).toEqual(["qa"]);
  });
  it("ranks open-question entries below the records they are about", () => {
    const two = buildIndex([doc({ id: "u", kind: "unverified", title: "IELTS eşiği" }), doc({ id: "p", kind: "program", title: "IELTS eşiği" })]);
    expect(search(two, "ielts").map(h => h.doc.id)).toEqual(["p", "u"]);
  });
});

describe("snippet", () => {
  it("marks the matched words in the original spelling", () => {
    const [d] = buildIndex([doc({ body: "Başvuru için İngilizce yeterlik: IELTS 6.5, TOEFL iBT 90. Öğrenim ücreti yok." })]);
    const s = snippet(d, queryWords("ingilizce ucreti"));
    expect(s.filter(x => x.hit).map(x => x.t)).toEqual(["İngilizce", "ücreti"]);
    expect(s.map(x => x.t).join("")).toBe(d.body);
  });
  it("cuts a long body around the match with ellipses", () => {
    const body = `${"önce ".repeat(80)}hedef kelime${" sonra".repeat(80)}`;
    const [d] = buildIndex([doc({ body })]);
    const s = snippet(d, ["hedef"]);
    expect(s[0].t).toBe("…");
    expect(s[s.length - 1].t).toBe("…");
    expect(s.find(x => x.hit)?.t).toBe("hedef");
    expect(s.map(x => x.t).join("").length).toBeLessThan(260);
  });
  it("is empty when only the title matched", () => {
    const hits = withSnippets(search(buildIndex([doc({ title: "Bologna", body: "İtalya" })]), "bologna"), "bologna");
    expect(hits[0].snippet).toEqual([]);
    expect(hits[0].inHead).toBe(true);
  });
});

describe("datasetDocs", () => {
  const docs = datasetDocs(data, views, professorViews);
  const idx = buildIndex(docs);
  it("gives every document a unique id and an app route", () => {
    expect(new Set(docs.map(d => d.id)).size).toBe(docs.length);
    expect(docs.every(d => d.to.startsWith("/"))).toBe(true);
  });
  it("covers every kind of record in data/", () => {
    const kinds = new Set(docs.map(d => d.kind));
    for (const k of ["program", "prof", "uni", "country", "funding", "todo", "ranking", "field"]) expect(kinds.has(k as never)).toBe(true);
    expect(docs.filter(d => d.kind === "program").length).toBe(views.length);
  });
  it("finds text that sits deep inside a record, not just names", () => {
    // Mannheim Data Science: non-EU applicants need GRE (CLAUDE.md 6.2)
    const hits = search(idx, "mannheim gre");
    expect(hits.some(h => h.doc.kind === "program" && h.doc.to.includes("mannheim"))).toBe(true);
  });
  it("puts the blocked-account page first for 'bloke hesap'", () => {
    expect(search(idx, "bloke hesap")[0].doc.to).toBe("/burslar/bloke-hesap");
  });
});
