// How an applicant with a Turkish degree reaches a German program: through uni-assist or directly.
import type { Requirements, UniAssist, UniAssistMode } from "../schema";

export const UA_LABEL: Record<UniAssistMode, string> = {
  vpd: "uni-assist VPD, sonra okulun portalı",
  full: "uni-assist üzerinden başvuru",
  no: "Doğrudan okula (uni-assist yok)",
};
export const UA_SHORT: Record<UniAssistMode, string> = { vpd: "uni-assist VPD", full: "uni-assist", no: "Doğrudan" };
/** Order of the application-route filter. */
export const UA_MODES: UniAssistMode[] = ["vpd", "full", "no"];

export const UNI_ASSIST_URL = "https://my.uni-assist.de/login";

export interface ApplyLink {
  label: string;
  url: string;
  /** the page only explains the application; it is not the application system */
  info: boolean;
}

/** Where to apply: uni-assist first when it is involved, then the school, then any extra portal. Empty when no address is on record. */
export function applyLinks(req: Pick<Requirements, "uniAssist" | "portalUrl" | "portalUrlKind" | "portalMore"> | undefined): ApplyLink[] {
  if (!req) return [];
  const mode = req.uniAssist?.mode;
  const viaUniAssist = mode === "vpd" || mode === "full";
  const out: ApplyLink[] = [];
  if (viaUniAssist) out.push({ label: mode === "vpd" ? "uni-assist (VPD)" : "Başvuru portalı: uni-assist", url: UNI_ASSIST_URL, info: false });
  if (req.portalUrl) {
    const info = req.portalUrlKind !== "portal";
    out.push({ label: info ? "Başvuru bilgileri" : viaUniAssist ? "Okulun portalı" : "Başvuru portalı", url: req.portalUrl, info });
  }
  for (const m of req.portalMore ?? []) out.push({ ...m, info: false });
  return out;
}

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
