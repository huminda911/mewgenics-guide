import type { ContentModule } from "@/lib/types";
import { getArticlesByModule, getArticleSlugs } from "@/lib/content";
import { ArticleList, ModuleHeader } from "@/components/content/article-list";
import { Breadcrumb } from "@/components/layout/breadcrumb";
import { generatePageMetadata } from "@/lib/seo";
import { MODULE_LABELS } from "@/lib/constants";

const MODULE_META: Record<
  ContentModule,
  { title: string; description: string; keywords: string[] }
> = {
  beginner: {
    title: "新手入门指南",
    description: "Mewgenics 开局选猫、核心循环、食物获取、轮回规则等新手必读攻略。",
    keywords: ["Mewgenics 新手", "开局攻略", "喵基因攻略"],
  },
  breeding: {
    title: "繁育遗传全攻略",
    description: "近亲繁育、突变机制、家具五维、遗传病与缺陷完整中文指南。",
    keywords: ["Mewgenics 繁育", "遗传机制", "突变概率"],
  },
  walkthrough: {
    title: "关卡流程与 Boss 攻略",
    description: "Act1-3 主线、隐藏区域、全 Boss 机制与逃课打法。",
    keywords: ["Mewgenics Boss", "Act 攻略", "悸动领域"],
  },
  tips: {
    title: "进阶流派与硬核技巧",
    description: "成型 BD、多职业融合、D6 洗牌、缺陷特化等进阶内容。",
    keywords: ["Mewgenics 流派", "BD 构筑", "硬核攻略"],
  },
  secrets: {
    title: "隐藏区域与彩蛋大全",
    description: "隐藏 NPC、开发者彩蛋、秘密房间完整收集指南。",
    keywords: ["Mewgenics 彩蛋", "隐藏内容"],
  },
  changelog: {
    title: "版本更新记录",
    description: "平衡改动、新增内容、Bug 修复中文汇总。",
    keywords: ["Mewgenics 更新", "Patch Notes"],
  },
};

export function createModuleListPage(module: ContentModule) {
  const meta = MODULE_META[module];

  return {
    metadata: generatePageMetadata({
      title: meta.title,
      description: meta.description,
      keywords: meta.keywords,
      path: `/${module}`,
    }),
    Page: function ModuleListPage() {
      const articles = getArticlesByModule(module);
      return (
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
          <Breadcrumb items={[{ label: MODULE_LABELS[module] ?? module }]} />
          <ModuleHeader module={module} title={meta.title} description={meta.description} />
          <ArticleList articles={articles} basePath={`/${module}`} />
        </div>
      );
    },
    generateStaticParams: () => getArticleSlugs(module).map((slug) => ({ slug })),
  };
}

export function createModuleDetailPage(module: ContentModule) {
  return {
    Page: async function ModuleDetailPage({
      params,
    }: {
      params: Promise<{ slug: string }>;
    }) {
      return ModuleDetail({ params, module });
    },
  };
}

async function ModuleDetail({
  params,
  module,
}: {
  params: Promise<{ slug: string }>;
  module: ContentModule;
}) {
  const { slug } = await params;
  const { getArticleBySlug } = await import("@/lib/content");
  const article = getArticleBySlug(module, slug);
  if (!article) {
    const { notFound } = await import("next/navigation");
    notFound();
  }

  const { MarkdownContent } = await import("@/components/content/markdown-content");
  const { RelatedLinks } = await import("@/components/content/related-links");
  const { GiscusComments } = await import("@/components/content/giscus-comments");
  const { Breadcrumb, moduleBreadcrumb } = await import("@/components/layout/breadcrumb");
  const { Badge } = await import("@/components/ui/badge");
  const { generateArticleJsonLd } = await import("@/lib/seo");
  const { GITHUB_ISSUE_URL } = await import("@/lib/constants");

  const jsonLd = generateArticleJsonLd({
    title: article.title,
    description: article.description ?? article.title,
    path: `/${module}/${slug}`,
    publishedAt: article.publishedAt,
    updatedAt: article.updatedAt,
  });

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Breadcrumb items={moduleBreadcrumb(module, article.title)} />
      <div className="mb-6 flex flex-wrap gap-2">
        {article.tags?.map((tag) => (
          <Badge key={tag} variant="secondary">{tag}</Badge>
        ))}
      </div>
      <h1 className="mb-4 text-3xl font-bold">{article.title}</h1>
      {article.description && (
        <p className="mb-8 text-muted-foreground">{article.description}</p>
      )}
      <MarkdownContent content={article.content} />
      <RelatedLinks article={article} />
      <div className="mt-6 text-center">
        <a
          href={GITHUB_ISSUE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm text-muted-foreground hover:text-primary"
        >
          发现内容错误？提交纠错 →
        </a>
      </div>
      <GiscusComments term={`${module}/${slug}`} />
    </div>
  );
}

export async function generateArticleMetadata(module: ContentModule, slug: string) {
  const { getArticleBySlug } = await import("@/lib/content");
  const article = getArticleBySlug(module, slug);
  if (!article) return {};
  return generatePageMetadata({
    title: article.title,
    description: article.description ?? article.title,
    keywords: article.keywords ?? article.tags,
    path: `/${module}/${slug}`,
    type: "article",
    publishedAt: article.publishedAt,
    updatedAt: article.updatedAt,
  });
}
