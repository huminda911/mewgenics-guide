export type ContentModule =
  | "beginner"
  | "breeding"
  | "walkthrough"
  | "tips"
  | "secrets"
  | "changelog";

export interface ArticleFrontmatter {
  title: string;
  slug: string;
  module: ContentModule;
  description?: string;
  tags?: string[];
  keywords?: string[];
  publishedAt?: string;
  updatedAt?: string;
  relatedClasses?: string[];
  relatedBosses?: string[];
  relatedItems?: string[];
  tier?: string;
}

export interface Article extends ArticleFrontmatter {
  content: string;
  readingTime?: number;
}

export interface GameClass {
  slug: string;
  nameZh: string;
  nameEn: string;
  type: "starter" | "unlockable";
  unlockCondition: string;
  unlockNpc?: string;
  unlockArea?: string;
  tierRating: string;
  description: string;
  statModifiers: Record<string, number>;
  skills: { name: string; type: "active" | "passive"; description: string }[];
  strengths: string[];
  weaknesses: string[];
  recommendedBuilds: string[];
  counterBosses: string[];
  weakToBosses: string[];
  fusionRules: string;
}

export interface Boss {
  slug: string;
  nameZh: string;
  nameEn: string;
  area: string;
  act: number;
  isHidden?: boolean;
  weaknesses: string[];
  recommendedClasses: string[];
  cheeseStrategies: string[];
  phases: { name: string; description: string }[];
  drops: string[];
  hp?: number;
}

export interface ItemSet {
  slug: string;
  nameZh: string;
  nameEn: string;
  piecesRequired: number;
  pieceEffects: Record<number, string>;
  hiddenSynergy?: string;
}

export interface GameItem {
  slug: string;
  nameZh: string;
  nameEn: string;
  type: "weapon" | "armor" | "trinket" | "consumable" | "breeding";
  rarity: "common" | "uncommon" | "rare" | "legendary";
  setSlug?: string;
  description: string;
  effects: string[];
  dropLocation?: string;
  bossDrop?: string;
}

export interface Defect {
  slug: string;
  nameZh: string;
  nameEn: string;
  type: "genetic" | "congenital" | "disease";
  negativeEffects: string[];
  positiveEffects: string[];
  inheritChance: number;
  recommendedBuilds: string[];
  description: string;
}

export interface SearchDocument {
  id: string;
  type: "article" | "class" | "boss" | "item" | "defect";
  title: string;
  subtitle?: string;
  url: string;
  tags?: string[];
  keywords?: string[];
}
