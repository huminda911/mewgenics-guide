import classes from "@/data/seed/classes.json";
import bosses from "@/data/seed/bosses.json";
import items from "@/data/seed/items.json";
import sets from "@/data/seed/sets.json";
import defects from "@/data/seed/defects.json";
import type { Boss, Defect, GameClass, GameItem, ItemSet } from "./types";

export function getClasses(): GameClass[] {
  return classes as GameClass[];
}

export function getClassBySlug(slug: string): GameClass | undefined {
  return getClasses().find((c) => c.slug === slug);
}

export function getBosses(): Boss[] {
  return bosses as Boss[];
}

export function getBossBySlug(slug: string): Boss | undefined {
  return getBosses().find((b) => b.slug === slug);
}

export function getItems(): GameItem[] {
  return items as GameItem[];
}

export function getItemBySlug(slug: string): GameItem | undefined {
  return getItems().find((i) => i.slug === slug);
}

export function getSets(): ItemSet[] {
  return sets as ItemSet[];
}

export function getSetBySlug(slug: string): ItemSet | undefined {
  return getSets().find((s) => s.slug === slug);
}

export function getDefects(): Defect[] {
  return defects as Defect[];
}

export function getDefectBySlug(slug: string): Defect | undefined {
  return getDefects().find((d) => d.slug === slug);
}

export function filterItems(filters: {
  type?: string;
  rarity?: string;
  setSlug?: string;
  search?: string;
}): GameItem[] {
  let result = getItems();
  if (filters.type) result = result.filter((i) => i.type === filters.type);
  if (filters.rarity) result = result.filter((i) => i.rarity === filters.rarity);
  if (filters.setSlug) result = result.filter((i) => i.setSlug === filters.setSlug);
  if (filters.search) {
    const q = filters.search.toLowerCase();
    result = result.filter(
      (i) =>
        i.nameZh.toLowerCase().includes(q) ||
        i.nameEn.toLowerCase().includes(q) ||
        i.description.toLowerCase().includes(q)
    );
  }
  return result;
}

export function filterDefects(filters: { type?: string; search?: string }): Defect[] {
  let result = getDefects();
  if (filters.type) result = result.filter((d) => d.type === filters.type);
  if (filters.search) {
    const q = filters.search.toLowerCase();
    result = result.filter(
      (d) =>
        d.nameZh.toLowerCase().includes(q) ||
        d.nameEn.toLowerCase().includes(q) ||
        d.description.toLowerCase().includes(q)
    );
  }
  return result;
}
