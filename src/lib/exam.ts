// Graduate entrance exam rule of a program (ALES / GRE), reduced to one category for filtering and labels.
import type { Requirements } from "../schema";
import { minAles } from "./eligibility";

/**
 * none      = no entrance exam (Turkish non-thesis programs; abroad, GRE not required)
 * alesOrGre = ALES or GRE, either one is enough
 * ales      = ALES required; GRE not accepted for a Turkish graduate, or not recorded
 * gre       = GRE required (abroad)
 * unknown   = Turkish program without an exam record
 */
export type ExamKind = "none" | "alesOrGre" | "ales" | "gre" | "unknown";
export const EXAM_KINDS: ExamKind[] = ["none", "alesOrGre", "ales", "gre", "unknown"];
export const EXAM_LABEL: Record<ExamKind, string> = {
  none: "Sınav yok",
  alesOrGre: "ALES veya GRE",
  ales: "Yalnızca ALES",
  gre: "GRE zorunlu",
  unknown: "Bilinmiyor",
};

/** `country` is the school's country code. Abroad, a missing GRE record counts as "not required". */
export function examKind(req: Requirements, country: string): ExamKind {
  if (req.gre?.policy === "required") return "gre";
  const a = req.ales;
  if (a?.notRequired) return "none";
  if (a && (a.min != null || a.required)) return a.minGreQ != null || a.greAccepted === true ? "alesOrGre" : "ales";
  return country === "tr" ? "unknown" : "none";
}

/** Short text for program rows, e.g. "ALES 65 / GRE Q 149", "ALES 55 · GRE geçmez". Null when there is nothing to say. */
export function examLabel(req: Requirements, country: string, gpa: number | undefined): string | null {
  const a = req.ales;
  const kind = examKind(req, country);
  if (kind === "unknown") return "Sınav: kayıt yok";
  if (!a || kind === "gre") return null;
  if (a.notRequired) return "ALES yok";
  let ales = "ALES";
  if (a.min != null) {
    const m = minAles(a.min, gpa);
    if (m == null) return "ALES: GNO yetmiyor";
    ales = `ALES ${m}`;
  } else if (a.required) ales = "ALES (eşik ?)";
  else return null;
  if (a.minGreQ != null) return `${ales} / GRE Q ${a.minGreQ}`;
  if (a.greAccepted === true) return `${ales} / GRE`;
  if (a.greAccepted === false) return `${ales} · GRE geçmez`;
  return ales;
}
