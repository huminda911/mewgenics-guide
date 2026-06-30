/**
 * Batch import Markdown articles + JSON seed data into PostgreSQL.
 *
 * Usage:
 *   DATABASE_URL=postgresql://... npm run import
 *
 * Without DATABASE_URL, validates content and prints summary only.
 */
import fs from "fs";
import path from "path";
import matter from "gray-matter";

const ROOT = path.join(process.cwd());
const CONTENT_DIR = path.join(ROOT, "content");
const SEED_DIR = path.join(ROOT, "data/seed");

const MODULES = ["beginner", "breeding", "walkthrough", "tips", "secrets", "changelog"];

interface ImportStats {
  articles: number;
  classes: number;
  bosses: number;
  items: number;
  sets: number;
  defects: number;
  errors: string[];
}

function loadJson<T>(filename: string): T {
  const filePath = path.join(SEED_DIR, filename);
  return JSON.parse(fs.readFileSync(filePath, "utf-8")) as T;
}

function scanArticles(): { module: string; slug: string; data: Record<string, unknown>; content: string }[] {
  const results: { module: string; slug: string; data: Record<string, unknown>; content: string }[] = [];

  for (const module of MODULES) {
    const dir = path.join(CONTENT_DIR, module);
    if (!fs.existsSync(dir)) continue;
    for (const file of fs.readdirSync(dir).filter((f) => f.endsWith(".md"))) {
      const raw = fs.readFileSync(path.join(dir, file), "utf-8");
      const { data, content } = matter(raw);
      const slug = (data.slug as string) ?? file.replace(/\.md$/, "");

      if (!data.title) {
        results.push({
          module,
          slug,
          data: { ...data, _error: "missing title" },
          content,
        });
        continue;
      }

      if (!data.module) {
        data.module = module;
      }

      results.push({ module, slug, data: data as Record<string, unknown>, content });
    }
  }

  return results;
}

async function importToDatabase(stats: ImportStats) {
  const { getDb } = await import("../lib/db/index");
  const { classes, bosses, items, itemSets, defects, articles } = await import("../lib/db/schema");

  const db = getDb();

  const classesData = loadJson<Record<string, unknown>[]>("classes.json");
  const bossesData = loadJson<Record<string, unknown>[]>("bosses.json");
  const itemsData = loadJson<Record<string, unknown>[]>("items.json");
  const setsData = loadJson<Record<string, unknown>[]>("sets.json");
  const defectsData = loadJson<Record<string, unknown>[]>("defects.json");
  const articlesData = scanArticles();

  for (const c of classesData) {
    await db.insert(classes).values({
      slug: c.slug as string,
      nameZh: c.nameZh as string,
      nameEn: c.nameEn as string,
      type: c.type as string,
      unlockCondition: c.unlockCondition as string,
      tierRating: c.tierRating as string,
      description: c.description as string,
      data: c,
    }).onConflictDoNothing();
  }
  stats.classes = classesData.length;

  for (const b of bossesData) {
    await db.insert(bosses).values({
      slug: b.slug as string,
      nameZh: b.nameZh as string,
      nameEn: b.nameEn as string,
      area: b.area as string,
      act: b.act as number,
      isHidden: b.isHidden ? 1 : 0,
      data: b,
    }).onConflictDoNothing();
  }
  stats.bosses = bossesData.length;

  for (const i of itemsData) {
    await db.insert(items).values({
      slug: i.slug as string,
      nameZh: i.nameZh as string,
      nameEn: i.nameEn as string,
      type: i.type as string,
      rarity: i.rarity as string,
      setSlug: (i.setSlug as string) ?? null,
      description: i.description as string,
      data: i,
    }).onConflictDoNothing();
  }
  stats.items = itemsData.length;

  for (const s of setsData) {
    await db.insert(itemSets).values({
      slug: s.slug as string,
      nameZh: s.nameZh as string,
      nameEn: s.nameEn as string,
      piecesRequired: s.piecesRequired as number,
      data: s,
    }).onConflictDoNothing();
  }
  stats.sets = setsData.length;

  for (const d of defectsData) {
    await db.insert(defects).values({
      slug: d.slug as string,
      nameZh: d.nameZh as string,
      nameEn: d.nameEn as string,
      type: d.type as string,
      inheritChance: d.inheritChance as number,
      description: d.description as string,
      data: d,
    }).onConflictDoNothing();
  }
  stats.defects = defectsData.length;

  for (const a of articlesData) {
    if (a.data._error) {
      stats.errors.push(`${a.module}/${a.slug}: ${a.data._error}`);
      continue;
    }
    await db.insert(articles).values({
      slug: a.slug,
      module: a.module,
      title: a.data.title as string,
      description: (a.data.description as string) ?? null,
      keywords: a.data.keywords ?? null,
      tags: a.data.tags ?? null,
      relatedClasses: a.data.relatedClasses ?? null,
      relatedBosses: a.data.relatedBosses ?? null,
      publishedAt: (a.data.publishedAt as string) ?? null,
      updatedAt: (a.data.updatedAt as string) ?? null,
      content: a.content,
    }).onConflictDoNothing();
  }
  stats.articles = articlesData.length;
}

async function main() {
  const stats: ImportStats = {
    articles: 0,
    classes: 0,
    bosses: 0,
    items: 0,
    sets: 0,
    defects: 0,
    errors: [],
  };

  const articles = scanArticles();
  stats.articles = articles.length;

  for (const a of articles) {
    if (a.data._error) stats.errors.push(`${a.module}/${a.slug}: ${a.data._error}`);
  }

  stats.classes = loadJson("classes.json").length;
  stats.bosses = loadJson("bosses.json").length;
  stats.items = loadJson("items.json").length;
  stats.sets = loadJson("sets.json").length;
  stats.defects = loadJson("defects.json").length;

  console.log("=== Mewgenics Content Import ===");
  console.log(`Articles: ${stats.articles}`);
  console.log(`Classes:  ${stats.classes}`);
  console.log(`Bosses:   ${stats.bosses}`);
  console.log(`Items:    ${stats.items}`);
  console.log(`Sets:     ${stats.sets}`);
  console.log(`Defects:  ${stats.defects}`);

  if (stats.errors.length > 0) {
    console.log("\nWarnings:");
    stats.errors.forEach((e) => console.log(`  - ${e}`));
  }

  if (process.env.DATABASE_URL) {
    console.log("\nImporting to PostgreSQL...");
    await importToDatabase(stats);
    console.log("Done.");
  } else {
    console.log("\nDATABASE_URL not set — validation only, no DB write.");
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
