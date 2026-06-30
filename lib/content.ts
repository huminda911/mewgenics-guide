import fs from "fs";
import path from "path";
import matter from "gray-matter";
import type { Article, ArticleFrontmatter, ContentModule } from "./types";

const CONTENT_DIR = path.join(process.cwd(), "content");

const MODULE_DIRS: ContentModule[] = [
  "beginner",
  "breeding",
  "walkthrough",
  "tips",
  "secrets",
  "changelog",
];

function estimateReadingTime(content: string): number {
  const words = content.replace(/[^\u4e00-\u9fa5a-zA-Z0-9\s]/g, " ").split(/\s+/).filter(Boolean);
  return Math.max(1, Math.ceil(words.length / 200));
}

export function getArticleSlugs(module: ContentModule): string[] {
  const dir = path.join(CONTENT_DIR, module);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".md"))
    .map((f) => f.replace(/\.md$/, ""));
}

export function getArticleBySlug(module: ContentModule, slug: string): Article | null {
  const filePath = path.join(CONTENT_DIR, module, `${slug}.md`);
  if (!fs.existsSync(filePath)) return null;

  const raw = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(raw);
  const fm = data as ArticleFrontmatter;

  return {
    ...fm,
    slug: fm.slug ?? slug,
    module,
    content,
    readingTime: estimateReadingTime(content),
  };
}

export function getArticlesByModule(module: ContentModule): Article[] {
  return getArticleSlugs(module)
    .map((slug) => getArticleBySlug(module, slug))
    .filter((a): a is Article => a !== null)
    .sort(
      (a, b) =>
        new Date(b.publishedAt ?? 0).getTime() - new Date(a.publishedAt ?? 0).getTime()
    );
}

export function getAllArticles(): Article[] {
  return MODULE_DIRS.flatMap((module) => getArticlesByModule(module));
}

export function getModuleStaticParams(module: ContentModule) {
  return getArticleSlugs(module).map((slug) => ({ slug }));
}

export function getAllModuleStaticParams() {
  return MODULE_DIRS.flatMap((module) =>
    getArticleSlugs(module).map((slug) => ({ module, slug }))
  );
}
