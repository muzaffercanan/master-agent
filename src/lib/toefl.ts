// TOEFL iBT score scales. Since January 2026 ETS reports a banded 1–6 total (0.5 steps, CEFR-aligned)
// next to the original 0–120 total. Mapping: ETS, "A banded score scale for the TOEFL iBT test", April 2026, Table 6.

/** Lowest 0–120 total that maps to each band. */
export const TOEFL_BANDS: readonly { band: number; min: number; cefr: string }[] = [
  { band: 6, min: 114, cefr: "C2" },
  { band: 5.5, min: 107, cefr: "C1" },
  { band: 5, min: 95, cefr: "C1" },
  { band: 4.5, min: 86, cefr: "B2" },
  { band: 4, min: 72, cefr: "B2" },
  { band: 3.5, min: 58, cefr: "B1" },
  { band: 3, min: 44, cefr: "B1" },
  { band: 2.5, min: 34, cefr: "A2" },
  { band: 2, min: 24, cefr: "A2" },
  { band: 1.5, min: 12, cefr: "A1" },
  { band: 1, min: 0, cefr: "A1" },
];

/** Band (1–6) that a 0–120 total falls into. */
export function toeflBand(total: number): number {
  return (TOEFL_BANDS.find(b => total >= b.min) ?? TOEFL_BANDS[TOEFL_BANDS.length - 1]).band;
}

/** 0–120 range covered by a band, e.g. 4 → [72, 85]. Bands between steps round down to the nearest step. */
export function toeflBandRange(band: number): [number, number] {
  const i = TOEFL_BANDS.findIndex(b => band >= b.band);
  const row = TOEFL_BANDS[i < 0 ? TOEFL_BANDS.length - 1 : i];
  const upper = i <= 0 ? 120 : TOEFL_BANDS[i - 1].min - 1;
  return [row.min, upper];
}

/**
 * Is a school's 0–120 requirement at least the given score (on either scale)?
 * On the band scale the requirement is first placed in the band that contains it
 * (the way ETS suggests translating an old cut score).
 */
export function toeflAtLeast(required: number, score: number, scale: "old" | "new"): boolean {
  return scale === "old" ? required >= score : toeflBand(required) >= score;
}

/** Is a school's 0–120 requirement at most the given score (on either scale)? Same band placement as toeflAtLeast. */
export function toeflAtMost(required: number, score: number, scale: "old" | "new"): boolean {
  return scale === "old" ? required <= score : toeflBand(required) <= score;
}
