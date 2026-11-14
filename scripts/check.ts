// npm run check — validates every file in data/ against the schema and cross-references.
import path from "node:path";
import { parseDataset } from "../src/data/dataset";
import { readDataFiles } from "./read-data";

let raw;
try {
  raw = readDataFiles(path.resolve(import.meta.dirname, "../data"));
} catch (e) {
  console.error("✗ JSON okunamadı: " + (e as Error).message);
  process.exit(1);
}

const { dataset, errors, warnings } = parseDataset(raw);
if (errors.length) {
  console.error(`✗ Veri doğrulaması başarısız (${errors.length} hata):`);
  for (const e of errors) console.error("  - " + e);
  process.exit(1);
}
if (warnings.length) {
  console.warn(`! ${warnings.length} uyarı (hata değil; bilerek yapıldıysa yok say):`);
  for (const w of warnings) console.warn("  - " + w);
}
const progs = dataset.universities.reduce((a, u) => a + u.programs.length, 0);
const profs = dataset.professors.reduce((a, r) => a + r.professors.length, 0);
const byCountry = dataset.countries.map(c => `${c.code}: ${dataset.universities.filter(u => u.country === c.code).length} okul`).join(", ");
console.log(`✓ Veri geçerli — ${dataset.universities.length} üniversite, ${progs} program (${byCountry}), ${profs} hoca (${dataset.professors.length} okul), ${dataset.fundings.length} burs, ${dataset.rankings.map(t => `${t.country} sıralaması: ${t.entries.length} kurum × ${t.sources.length} liste`).join(", ")}, yapılacaklar: ${dataset.checklist?.items.length ?? 0} madde`);
