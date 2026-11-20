// Search documents for the records in data/: programs, professors, schools, countries, scholarships,
// to-do steps, ranking rows and fields. Text written in TSX (Q&A answers, country guides) and the
// user's own notes are added by the search page, which can render them.
import type { Dataset } from "../data/dataset";
import type { ProgramView } from "./programs";
import { programHref } from "./programs";
import type { ProfessorView } from "./professors";
import { sectionOf } from "./checklist";
import { textOf, type SearchDoc } from "./search";
import { LANG_LABEL, LEVEL_LABEL, PROF_TOPIC_LABEL, TERM_LABEL, countryName } from "./text";

const join = (...xs: (string | undefined | false)[]) => xs.filter(Boolean).join(" · ");

export function datasetDocs(ds: Dataset, views: ProgramView[], profs: ProfessorView[]): SearchDoc[] {
  const field = (k: string) => ds.fields[k]?.n ?? "";
  const docs: SearchDoc[] = [];

  for (const v of views) {
    const p = v.program;
    const terms = [...new Set(v.intakes.filter(i => i.offered !== "no").map(i => TERM_LABEL[i.term]))].join(", ");
    docs.push({
      id: `program:${v.key}`,
      kind: "program",
      title: p.name,
      sub: join(v.funded ? v.funded.funding.name : v.uni.name, p.degree, v.funded ? v.funded.program.partners : v.uni.city),
      tag: v.funded ? v.funded.program.short : v.uni.short,
      country: v.country.code,
      to: programHref(v),
      body: join(
        p.fields.map(field).join(", "),
        p.languages.map(l => LANG_LABEL[l] ?? l).join(", "),
        p.levels.map(l => LEVEL_LABEL[l] ?? l).join(", "),
        terms && `Dönem: ${terms}`,
        textOf(v.funded ? v.funded.program : { ...p, name: undefined, degree: undefined }),
        // the school's defaults the program inherits
        !v.funded && !p.intakes && textOf(v.uni.intakes),
        !v.funded && !p.requirements && textOf(v.uni.requirements),
        !v.funded && !p.costs && textOf(v.uni.costs),
      ),
    });
  }

  for (const v of profs) {
    const p = v.prof;
    docs.push({
      id: `prof:${v.key}`,
      kind: "prof",
      title: `${p.title} ${p.name}`,
      sub: join(p.department, p.lab),
      tag: v.uni.short,
      country: v.country.code,
      to: `/hoca/${v.key}`,
      body: join(p.topics.map(t => PROF_TOPIC_LABEL[t] ?? t).join(", "), p.fields.map(field).join(", "), textOf({ ...p, name: undefined, title: undefined, department: undefined, lab: undefined })),
    });
  }

  for (const u of ds.universities) {
    docs.push({
      id: `uni:${u.id}`,
      kind: "uni",
      title: u.name,
      sub: join(u.city, u.region, `${u.programs.length} program`),
      tag: u.short,
      country: u.country,
      to: `/okul/${u.id}`,
      body: join(u.programs.map(p => p.name).join(", "), textOf(u, new Set(["programs", "name"]))),
    });
  }

  for (const c of ds.countries) {
    docs.push({
      id: `country:${c.code}`,
      kind: "country",
      title: c.name,
      sub: "Ülke bilgisi, dönemler, geçim kanıtı, sınav takvimi",
      country: c.code,
      to: `/ulke/${c.code}`,
      body: textOf(c, new Set(["name"])),
    });
  }

  for (const f of ds.fundings) {
    docs.push({
      id: `funding:${f.id}`,
      kind: "funding",
      title: f.name,
      sub: f.provider,
      tag: f.hostCountries.length > 3 ? `${f.hostCountries.length} ülke` : f.hostCountries.map(countryName).join(", "),
      to: `/burs/${f.id}`,
      body: join(f.programs.length > 0 && `Programlar: ${f.programs.map(p => p.short).join(", ")}`, textOf(f, new Set(["programs", "name", "provider"]))),
    });
    // joint masters (Erasmus Mundus) come in as program views above, with their own page as the link
  }
  docs.push({
    id: "funding:bloke-hesap",
    kind: "funding",
    title: "Bloke hesap ve geçim kanıtı",
    sub: "Vize için gösterilecek para, ülke ülke; yerine geçen burslar",
    tag: "Burslar",
    to: "/burslar/bloke-hesap",
    body: join(
      ...ds.countries.filter(c => c.proofOfFunds).map(c => `${c.name}: ${textOf(c.proofOfFunds)}`),
      `Bloke hesabın yerine geçen burslar: ${ds.fundings.filter(f => f.blockedAccount === "replaces").map(f => f.name).join(", ")}`,
    ),
  });

  const list = ds.checklist;
  if (list) {
    const phase = new Map(list.phases.map(p => [p.id, p.name]));
    for (const i of list.items) {
      const sec = sectionOf(i);
      docs.push({
        id: `todo:${i.id}`,
        kind: "todo",
        title: i.title,
        sub: join(phase.get(i.phase), i.when, i.condition),
        tag: sec === "common" ? "Ortak" : (list.tracks.find(t => t.id === sec)?.name ?? countryName(sec)),
        to: `/yapilacaklar?u=${sec}`,
        body: textOf({ detail: i.detail, links: i.links, pages: i.pages.map(p => p.label) }),
      });
    }
  }

  for (const t of ds.rankings) {
    const src = new Map(t.sources.map(s => [s.id, s.short]));
    for (const e of t.entries) {
      docs.push({
        id: `ranking:${t.country}:${e.id}`,
        kind: "ranking",
        title: e.name,
        sub: join(e.city, Object.entries(e.ranks).slice(0, 4).map(([k, r]) => `${src.get(k) ?? k} ${r}`).join(", ")),
        tag: e.short,
        country: t.country,
        to: `/rankingler?q=${encodeURIComponent(e.short)}`,
        body: join(Object.entries(e.ranks).map(([k, r]) => `${src.get(k) ?? k} ${r}`).join(", "), e.note),
      });
    }
  }

  for (const [k, f] of Object.entries(ds.fields)) {
    docs.push({
      id: `field:${k}`,
      kind: "field",
      title: f.n,
      sub: f.d,
      tag: "alan",
      to: `/programlar?field=${k}`,
      body: f.note,
    });
  }

  return docs;
}
