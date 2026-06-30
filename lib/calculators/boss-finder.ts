import { getBossBySlug, getBosses } from "@/lib/data";
import type { Boss } from "@/lib/types";

export interface BossLookupResult {
  boss: Boss;
  weaknessSummary: string;
  classRecommendations: { slug: string; name: string; reason: string }[];
  cheeseSummary: string;
  dropSummary: string;
}

export function lookupBoss(slug: string): BossLookupResult | null {
  const boss = getBossBySlug(slug);
  if (!boss) return null;

  const classNames: Record<string, string> = {
    fighter: "战士",
    hunter: "猎人",
    mage: "法师",
    tank: "坦克",
    cleric: "牧师",
    butcher: "屠夫",
    psychic: "灵媒",
    necromancer: "死灵法师",
    tinkerer: "工匠",
  };

  return {
    boss,
    weaknessSummary: boss.weaknesses.join("、") || "暂无数据",
    classRecommendations: boss.recommendedClasses.map((slug) => ({
      slug,
      name: classNames[slug] ?? slug,
      reason: `针对 ${boss.nameZh} 机制适配`,
    })),
    cheeseSummary: boss.cheeseStrategies.join("；"),
    dropSummary: boss.drops.join("、"),
  };
}

export { getBosses };
