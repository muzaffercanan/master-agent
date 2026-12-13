// Questions the user asked in chat, answered after research. Each day's batch lives in its own
// file and is listed in QA below, newest batch first.
import type { ReactNode } from "react";
import { QA_2026_10_30 } from "./2026-10-30";
import { QA_2026_11_02 } from "./2026-11-02";
import { QA_2026_11_03 } from "./2026-11-03";
import { QA_2026_11_04 } from "./2026-11-04";
import { QA_2026_11_05 } from "./2026-11-05";
import { QA_2026_11_11 } from "./2026-11-11";
import { QA_2026_11_12 } from "./2026-11-12";
import { QA_2026_11_16 } from "./2026-11-16";
import { QA_2026_11_17 } from "./2026-11-17";
import { QA_2026_11_18 } from "./2026-11-18";
import { QA_2026_11_19 } from "./2026-11-19";
import { QA_2026_12_14 } from "./2026-12-14";

export interface QaSource {
  label: string;
  url: string;
}

export interface QaEntry {
  /** URL slug, unique across all batches */
  id: string;
  /** short headline for the list and the page title (≤ ~45 chars); the full question stays in q */
  title?: string;
  /** the question as the user asked it */
  q: string;
  /** short topic label shown in the list */
  topic: string;
  /** YYYY-MM-DD the question was asked */
  asked: string;
  /** YYYY-MM-DD the sources were last read */
  checked: string;
  /** one- or two-sentence answer, shown in the list and above the details */
  short: string;
  body: () => ReactNode;
  /** things that could not be confirmed from an official source */
  unverified: string[];
  sources: QaSource[];
}

export const QA: QaEntry[] = [...QA_2026_12_14, ...QA_2026_11_19, ...QA_2026_11_18, ...QA_2026_11_17, ...QA_2026_11_16, ...QA_2026_11_12, ...QA_2026_11_11, ...QA_2026_11_05, ...QA_2026_11_04, ...QA_2026_11_03, ...QA_2026_11_02, ...QA_2026_10_30];
