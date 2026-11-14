// npm run audit-data — non-failing data completeness audit (prints grouped warnings, exits 0).
import path from "node:path";
import { fileURLToPath } from "node:url";
import { parseDataset, type Dataset } from "../src/data/dataset";
import { daysBetween, parseD, today } from "../src/lib/dates";
import { buildViews, nextDeadline } from "../src/lib/programs";
import { readDataFiles } from "./read-data";

export interface AuditGroup {
  id: string;
  title: string;
  items: string[];
}

export function auditDataset(dataset: Dataset, T: Date = today()): AuditGroup[] {
  const views = buildViews(dataset);
  const groups: AuditGroup[] = [];
  const push = (id: string, title: string, items: string[]) => {
    if (items.length) groups.push({ id, title, items });
  };

  // 1. Programs with no upcoming date or no intakes at all
  const noIntake = views.filter(v => !v.intakes.length).map(v => `${v.key} (${v.uni.short} · ${v.program.name})`);
  push("no-intakes", "Hiç dönem (intake) kaydı olmayan programlar", noIntake);

  const noUpcoming = views
    .filter(v => v.intakes.length > 0 && !nextDeadline(v.intakes, T, true))
    .map(v => `${v.key} (${v.uni.short} · ${v.program.name})`);
  push("no-upcoming", "Yaklaşan başvuru tarihi olmayan programlar", noUpcoming);

  // 2. Upcoming dates still marked as "tahmin"
  const guessSoon = views
    .map(v => ({ v, n: nextDeadline(v.intakes, T, true) }))
    .filter(x => x.n && x.n.intake.status === "tahmin" && daysBetween(T, parseD(x.n.date)) <= 60)
    .map(x => `${x.v.key}: ${x.n!.kind === "deadline" ? "son gün" : "açılış"} ${x.n!.date} (${daysBetween(T, parseD(x.n!.date))} gün kaldı)`);
  push("guess-soon", "60 gün içinde olup hâlâ 'tahmin' olan tarihler", guessSoon);

  // 3. Missing semesterFee on abroad schools
  const noSemFee = dataset.universities
    .filter(u => u.country !== "tr" && !u.costs?.semesterFee && u.programs.some(p => !p.costs?.semesterFee))
    .map(u => `${u.country}/${u.id} (${u.short})`);
  push("no-semester-fee", "Dönem katkı payı (semesterFee) eksik yurt dışı okulları", noSemFee);

  // 4. English-taught programs without any numeric English threshold
  const noNumEng = views
    .filter(v => {
      if (!v.program.languages.includes("en")) return false;
      const e = v.requirements.english;
      return !e || (e.ielts == null && e.toefl == null && e.yds == null && e.yokdil == null && e.pte == null && e.duolingo == null);
    })
    .map(v => `${v.key}${v.requirements.english?.note ? ` — not: "${v.requirements.english.note.slice(0, 70)}"` : " — dil alanı boş"}`);
  push("no-numeric-english", "Sayısal İngilizce eşiği olmayan İngilizce programlar", noNumEng);

  // 5. Missing portal on abroad programs
  const noPortal = views
    .filter(v => v.country.code !== "tr" && !v.requirements.portal)
    .map(v => `${v.key} (${v.uni.short} · ${v.program.name})`);
  push("no-portal", "Başvuru yolu (portal) boş yurt dışı programlar", noPortal);

  // 6. Abroad programs without subject-area ECTS requirements
  const noEctsAreas = views
    .filter(v => v.country.code !== "tr" && !(v.requirements.ects?.areas.length))
    .map(v => `${v.key} (${v.uni.short} · ${v.program.name})`);
  push("no-ects-areas", "Alan bazlı ECTS şartı olmayan yurt dışı programlar", noEctsAreas);

  // 7. Missing THE World rank (and no note explaining exclusion)
  const noTheWorld = dataset.universities
    .filter(u => !u.rankings.theWorld && !u.rankings.note)
    .map(u => `${u.country}/${u.id} (${u.short})`);
  push("no-the-world", "THE dünya sırası (theWorld) ve açıklama notu olmayan okullar", noTheWorld);

  // 8. Erasmus Mundus unknown scholarships or guessed calls
  const em = dataset.fundings.find(f => f.id === "erasmus-mundus");
  if (em) {
    const emItems = em.programs.flatMap(p => {
      const reasons: string[] = [];
      if (p.scholarships === "unknown") reasons.push("burs durumu 'unknown'");
      if (p.calls.some(c => c.status === "tahmin")) reasons.push("çağrı tarihi 'tahmin'");
      if (!p.calls.length) reasons.push("çağrı tarihi yok");
      return reasons.length ? [`${p.id} (${p.short}): ${reasons.join(", ")}`] : [];
    });
    push("erasmus-mundus", "Erasmus Mundus belirsiz burs veya tahmin çağrılar", emItems);
  }

  // 9. Missing livingPerMonth on universities
  const noLiving = dataset.universities
    .filter(u => !u.costs?.livingPerMonth && u.programs.every(p => !p.costs?.livingPerMonth))
    .map(u => `${u.country}/${u.id} (${u.short} · ${u.city})`);
  push("no-living-cost", "Şehir yaşam gideri (livingPerMonth) eksik okullar", noLiving);

  // 10. Combined Master + PhD records in Turkish universities
  const combinedTr = views
    .filter(v => v.country.code === "tr" && v.program.levels.includes("master-thesis") && v.program.levels.includes("phd"))
    .map(v => `${v.key} (${v.program.degree})`);
  push("combined-tr-levels", "Birleşik 'Tezli YL · Doktora' kaydı olan TR programları", combinedTr);

  // 11. Stale verification dates (> 40 days old, approaching 90-day limit)
  const staleItems: string[] = [];
  const checkAge = (label: string, dateStr: string) => {
    const age = daysBetween(parseD(dateStr), T);
    if (age >= 40) staleItems.push(`${label}: ${dateStr} (${age} gün önce doğrulandı)`);
  };
  checkAge("fx.json", dataset.fx.date);
  for (const c of dataset.countries) checkAge(`countries/${c.code}.json`, c.verifiedAt);
  for (const u of dataset.universities) checkAge(`universities/${u.country}/${u.id}.json`, u.verifiedAt);
  for (const f of dataset.fundings) checkAge(`scholarships/${f.id}.json`, f.verifiedAt);
  for (const r of dataset.professors) checkAge(`professors/${r.uni}.json`, r.verifiedAt);
  push("stale-records", "Doğrulama tarihi 40 günü aşmış kayıtlar (90 günde eskir)", staleItems);

  // 12. Universities without researched professors yet
  const profUnis = new Set(dataset.professors.filter(r => r.professors.length > 0).map(r => r.uni));
  const noProfs = dataset.universities.filter(u => !profUnis.has(u.id)).map(u => `${u.country}/${u.id} (${u.short})`);
  push("no-professors", "Hoca araştırması henüz eklenmemiş okullar", noProfs);

  return groups;
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url));
if (isMain) {
  const raw = readDataFiles(path.resolve(import.meta.dirname, "../data"));
  const { dataset, errors } = parseDataset(raw);
  if (errors.length) {
    console.error(`! Şema hatası var (${errors.length}); önce 'npm run check' çalıştır.`);
  }
  const groups = auditDataset(dataset);
  const total = groups.reduce((a, g) => a + g.items.length, 0);
  console.log(`Veri tamlık taraması (audit-data): ${groups.length} başlıkta toplam ${total} uyarı\n`);
  for (const g of groups) {
    console.log(`=== ${g.title} (${g.items.length}) ===`);
    for (const item of g.items) console.log(`  - ${item}`);
    console.log("");
  }
}
