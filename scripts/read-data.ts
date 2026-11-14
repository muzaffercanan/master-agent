// Reads every JSON file under data/ from disk into the shape parseDataset expects.
// Shared by scripts/check.ts, scripts/audit.ts and the data tests.
import fs from "node:fs";
import path from "node:path";
import type { RawDataset } from "../src/data/dataset";

export function readDataFiles(dataDir: string): RawDataset {
  const json = (rel: string) => JSON.parse(fs.readFileSync(path.join(dataDir, rel), "utf8"));
  const list = (dir: string) =>
    fs.existsSync(path.join(dataDir, dir)) ? fs.readdirSync(path.join(dataDir, dir)).filter(f => f.endsWith(".json")).map(f => `${dir}/${f}`) : [];
  const files = (paths: string[]) => paths.map(file => ({ file, json: json(file) }));
  const profDir = path.join(dataDir, "professors");
  const professors = fs.existsSync(profDir)
    ? files(fs.readdirSync(profDir).flatMap(c => list(`professors/${c}`)))
    : [];
  return {
    countries: files(list("countries")),
    universities: files(fs.readdirSync(path.join(dataDir, "universities")).flatMap(c => list(`universities/${c}`))),
    fundings: files(list("scholarships")),
    rankings: files(list("rankings")),
    professors,
    checklist: json("checklist.json"),
    fields: json("fields.json"),
    fx: json("fx.json"),
    csr: json("tr/csrankings.json"),
  };
}
