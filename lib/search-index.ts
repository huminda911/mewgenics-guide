import { getAllArticles } from "./content";
import {
  getBosses,
  getClasses,
  getDefects,
  getItems,
} from "./data";
import type { SearchDocument } from "./types";

export function buildSearchIndex(): SearchDocument[] {
  const docs: SearchDocument[] = [];

  for (const article of getAllArticles()) {
    docs.push({
      id: `article-${article.module}-${article.slug}`,
      type: "article",
      title: article.title,
      subtitle: article.description,
      url: `/${article.module}/${article.slug}`,
      tags: article.tags,
      keywords: article.keywords,
    });
  }

  for (const cls of getClasses()) {
    docs.push({
      id: `class-${cls.slug}`,
      type: "class",
      title: cls.nameZh,
      subtitle: cls.nameEn,
      url: `/classes/${cls.slug}`,
      tags: [cls.type, cls.tierRating],
      keywords: [cls.nameEn, cls.nameZh],
    });
  }

  for (const boss of getBosses()) {
    docs.push({
      id: `boss-${boss.slug}`,
      type: "boss",
      title: boss.nameZh,
      subtitle: boss.area,
      url: `/tools/boss-finder?boss=${boss.slug}`,
      tags: [`Act${boss.act}`, boss.area],
      keywords: [boss.nameEn, ...boss.weaknesses],
    });
  }

  for (const item of getItems()) {
    docs.push({
      id: `item-${item.slug}`,
      type: "item",
      title: item.nameZh,
      subtitle: item.type,
      url: `/items?search=${encodeURIComponent(item.nameZh)}`,
      tags: [item.type, item.rarity],
      keywords: [item.nameEn],
    });
  }

  for (const defect of getDefects()) {
    docs.push({
      id: `defect-${defect.slug}`,
      type: "defect",
      title: defect.nameZh,
      subtitle: defect.type,
      url: `/tools/defect-lookup?defect=${defect.slug}`,
      tags: [defect.type],
      keywords: [defect.nameEn],
    });
  }

  return docs;
}
