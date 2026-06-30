import { getItems, getSetBySlug, getSets } from "@/lib/data";
import type { GameClass, GameItem } from "@/lib/types";

export interface BuildInput {
  classSlug: string;
  selectedItemSlugs: string[];
  hasItemProxy: boolean;
}

export interface SetActivation {
  setSlug: string;
  setName: string;
  equipped: number;
  required: number;
  effectiveRequired: number;
  active: boolean;
  activeTier: number;
  effects: string[];
}

export interface BuildResult {
  setActivations: SetActivation[];
  itemEffects: string[];
  summary: string;
  score: number;
  recommendations: string[];
}

export function simulateBuild(
  gameClass: GameClass | undefined,
  input: BuildInput
): BuildResult {
  const items = input.selectedItemSlugs
    .map((slug) => getItems().find((i) => i.slug === slug))
    .filter((i): i is GameItem => !!i);

  const setCounts = new Map<string, number>();
  for (const item of items) {
    if (item.setSlug) {
      setCounts.set(item.setSlug, (setCounts.get(item.setSlug) ?? 0) + 1);
    }
  }

  const proxyReduction = input.hasItemProxy ? 1 : 0;
  const setActivations: SetActivation[] = [];

  for (const [setSlug, count] of setCounts) {
    const set = getSetBySlug(setSlug);
    if (!set) continue;
    const effectiveRequired = Math.max(1, set.piecesRequired - proxyReduction);
    const activeTier = count >= effectiveRequired ? set.piecesRequired : count;
    const effects: string[] = [];
    for (let i = 1; i <= activeTier; i++) {
      const effect = set.pieceEffects[i];
      if (effect) effects.push(`${i}件: ${effect}`);
    }
    setActivations.push({
      setSlug,
      setName: set.nameZh,
      equipped: count,
      required: set.piecesRequired,
      effectiveRequired,
      active: count >= effectiveRequired,
      activeTier,
      effects,
    });
  }

  const itemEffects = items.flatMap((i) => i.effects);
  let score = 50;
  score += setActivations.filter((s) => s.active).length * 15;
  score += items.filter((i) => i.rarity === "legendary").length * 10;
  if (gameClass) {
    const classItems = items.filter((i) =>
      gameClass.recommendedBuilds.some((b) =>
        b.toLowerCase().includes(i.type)
      )
    );
    score += classItems.length * 5;
  }

  const recommendations: string[] = [];
  if (input.hasItemProxy && setActivations.some((s) => !s.active && s.equipped > 0)) {
    recommendations.push("Item Proxy 已生效，差 1 件即可激活的套装优先补齐。");
  }
  for (const s of setActivations) {
    if (!s.active) {
      recommendations.push(`${s.setName} 还需 ${s.effectiveRequired - s.equipped} 件激活。`);
    }
  }
  if (items.length === 0) {
    recommendations.push("请至少选择一件装备进行模拟。");
  }

  const activeSets = setActivations.filter((s) => s.active).length;
  const summary =
    activeSets > 0
      ? `已激活 ${activeSets} 套套装，综合评分 ${score}/100。`
      : `暂无完整套装激活，综合评分 ${score}/100。`;

  return { setActivations, itemEffects, summary, score: Math.min(100, score), recommendations };
}

export function getItemsForBuild(): GameItem[] {
  return getItems().filter((i) => ["weapon", "armor", "trinket"].includes(i.type));
}

export function getAllSets() {
  return getSets();
}
