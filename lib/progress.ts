"use client";

const STORAGE_KEY = "mewgenics-progress-v1";

export interface ProgressState {
  unlockedClasses: string[];
  clearedAreas: string[];
  defeatedBosses: string[];
}

export const DEFAULT_PROGRESS: ProgressState = {
  unlockedClasses: [],
  clearedAreas: [],
  defeatedBosses: [],
};

export const PROGRESS_TOTALS = {
  classes: 14,
  areas: 12,
  bosses: 5,
};

export function loadProgress(): ProgressState {
  if (typeof window === "undefined") return DEFAULT_PROGRESS;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    return { ...DEFAULT_PROGRESS, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function saveProgress(state: ProgressState): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function calculateCompletion(state: ProgressState): {
  percent: number;
  classes: number;
  areas: number;
  bosses: number;
} {
  const total =
    PROGRESS_TOTALS.classes + PROGRESS_TOTALS.areas + PROGRESS_TOTALS.bosses;
  const done =
    state.unlockedClasses.length +
    state.clearedAreas.length +
    state.defeatedBosses.length;
  return {
    percent: Math.round((done / total) * 100),
    classes: Math.round((state.unlockedClasses.length / PROGRESS_TOTALS.classes) * 100),
    areas: Math.round((state.clearedAreas.length / PROGRESS_TOTALS.areas) * 100),
    bosses: Math.round((state.defeatedBosses.length / PROGRESS_TOTALS.bosses) * 100),
  };
}

export const ALL_CLASSES = [
  "fighter", "hunter", "mage", "tank", "collarless",
  "cleric", "thief", "butcher", "druid", "psychic",
  "necromancer", "tinkerer", "monk", "bard",
];

export const ALL_AREAS = [
  "起始区域", "地下通道", "教堂 Sanctuary", "Hive Depths",
  "Execution Grounds", "Factory Core", "Meat District",
  "Verdant Hollow", "Throbbing Domain", "Workshop",
  "Graveyard Depths", "Act3 Throne",
];

export const ALL_BOSSES = [
  "brood-queen", "guillotina", "iron-golem", "throbbing-heart", "final-cataclysm",
];
