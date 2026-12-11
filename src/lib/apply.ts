// How an applicant with a Turkish degree reaches a German program: through uni-assist or directly.
import type { UniAssist, UniAssistMode } from "../schema";

export const UA_LABEL: Record<UniAssistMode, string> = {
  vpd: "uni-assist VPD, sonra okulun portalı",
  full: "uni-assist üzerinden başvuru",
  no: "Doğrudan okula (uni-assist yok)",
};
export const UA_SHORT: Record<UniAssistMode, string> = { vpd: "uni-assist VPD", full: "uni-assist", no: "Doğrudan" };
/** Order of the application-route filter. */
export const UA_MODES: UniAssistMode[] = ["vpd", "full", "no"];

export interface UaSummary {
  /** "+" every program needs uni-assist, "−" none does, "±" it depends on the program, "?" no data */
  sign: "+" | "−" | "±" | "?";
  /** distinct procedures, in program order */
  modes: UniAssistMode[];
  /** some value is an estimate rather than an official statement */
  tahmin: boolean;
}

/** Summary over the programs of one school (each entry is a program's resolved uniAssist value). */
export function uniAssistSummary(items: (UniAssist | undefined)[]): UaSummary {
  const known = items.filter((x): x is UniAssist => !!x);
  const modes = [...new Set(known.map(x => x.mode))];
  const tahmin = known.some(x => x.status === "tahmin");
  if (!known.length) return { sign: "?", modes, tahmin };
  const needs = known.map(x => x.mode !== "no");
  const sign = needs.every(Boolean) && known.length === items.length ? "+" : !needs.some(Boolean) && known.length === items.length ? "−" : "±";
  return { sign, modes, tahmin };
}

/** Sign for a school known only from uni-assist's member list: a member may still exempt master's programs. */
export function memberSign(m: UniAssistMode | undefined): "+?" | "−" | "?" {
  return m == null ? "?" : m === "no" ? "−" : "+?";
}
