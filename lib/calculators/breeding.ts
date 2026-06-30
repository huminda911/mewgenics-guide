import formulas from "@/data/breeding-formulas.json";

export interface CatStats {
  str: number;
  dex: number;
  con: number;
  int: number;
  wis: number;
  cha: number;
}

export interface RoomStats {
  comfort: number;
  stimulation: number;
  health: number;
  mutation: number;
  appeal: number;
}

export interface BreedingInput {
  parentA: CatStats;
  parentB: CatStats;
  room: RoomStats;
  inbreedingGeneration: 0 | 1 | 2 | 3;
}

export interface StatRange {
  min: number;
  max: number;
  expected: number;
}

export interface BreedingResult {
  offspring: Record<keyof CatStats, StatRange>;
  mutationChance: number;
  benignMutationChance: number;
  malignantMutationChance: number;
  diseaseInheritChance: number;
  inbreedingPenalty: {
    statPenalty: number;
    defectBonus: number;
  };
  warnings: string[];
}

const STAT_KEYS: (keyof CatStats)[] = ["str", "dex", "con", "int", "wis", "cha"];

function clampStat(value: number): number {
  return Math.max(1, Math.min(7, Math.round(value * 10) / 10));
}

export function calculateBreeding(input: BreedingInput): BreedingResult {
  const { parentA, parentB, room, inbreedingGeneration } = input;
  const tier =
    formulas.inbreedingTiers.find((t) => t.generation === inbreedingGeneration) ?? {
      statPenalty: 0,
      defectChanceBonus: 0,
      mutationBonus: 0,
    };

  const roomBonus =
    (room.comfort + room.stimulation + room.health + room.mutation + room.appeal) *
    formulas.statInheritance.roomWeight *
    0.02;

  const offspring = {} as Record<keyof CatStats, StatRange>;

  for (const key of STAT_KEYS) {
    const avg = (parentA[key] + parentB[key]) / 2;
    const variance = formulas.statInheritance.baseVariance;
    const adjusted = avg * (1 - tier.statPenalty) + roomBonus;
    offspring[key] = {
      min: clampStat(adjusted * (1 - variance)),
      max: clampStat(adjusted * (1 + variance)),
      expected: clampStat(adjusted),
    };
  }

  const mutationChance = Math.min(
    0.95,
    formulas.mutation.baseChance +
      room.stimulation * formulas.mutation.stimulationMultiplier +
      room.mutation * formulas.mutation.mutationRoomMultiplier +
      tier.mutationBonus
  );

  const diseaseInheritChance = Math.max(
    0,
    formulas.diseaseInheritance.baseChance -
      room.health * formulas.diseaseInheritance.healthRoomReduction +
      tier.defectChanceBonus
  );

  const warnings: string[] = [];
  if (inbreedingGeneration >= 2) {
    warnings.push("近亲代数较高，强烈建议引入 OUT 猫刷新基因池。");
  }
  if (room.health < 3) {
    warnings.push("健康度偏低，疾病传播与遗传风险上升。");
  }
  if (mutationChance > 0.4) {
    warnings.push("突变率较高，请准备接受恶性突变或准备突变血清。");
  }

  return {
    offspring,
    mutationChance,
    benignMutationChance: mutationChance * formulas.mutation.benignChance,
    malignantMutationChance: mutationChance * formulas.mutation.malignantChance,
    diseaseInheritChance,
    inbreedingPenalty: {
      statPenalty: tier.statPenalty,
      defectBonus: tier.defectChanceBonus,
    },
    warnings,
  };
}

export const STAT_LABELS: Record<keyof CatStats, string> = {
  str: "力量",
  dex: "敏捷",
  con: "体质",
  int: "智力",
  wis: "感知",
  cha: "魅力",
};

export const DEFAULT_CAT_STATS: CatStats = {
  str: 4,
  dex: 4,
  con: 4,
  int: 4,
  wis: 4,
  cha: 4,
};

export const DEFAULT_ROOM: RoomStats = {
  comfort: 5,
  stimulation: 3,
  health: 5,
  mutation: 2,
  appeal: 4,
};
