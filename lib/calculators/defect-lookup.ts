import { getDefectBySlug, getDefects } from "@/lib/data";
import type { Defect } from "@/lib/types";

export interface DefectLookupResult {
  defect: Defect;
  netAssessment: "positive" | "mixed" | "negative";
  inheritPercent: string;
}

export function lookupDefect(slug: string): DefectLookupResult | null {
  const defect = getDefectBySlug(slug);
  if (!defect) return null;

  const pos = defect.positiveEffects.length;
  const neg = defect.negativeEffects.length;
  let netAssessment: "positive" | "mixed" | "negative" = "mixed";
  if (pos > neg) netAssessment = "positive";
  else if (neg > pos && pos === 0) netAssessment = "negative";

  return {
    defect,
    netAssessment,
    inheritPercent: `${Math.round(defect.inheritChance * 100)}%`,
  };
}

export { getDefects };
