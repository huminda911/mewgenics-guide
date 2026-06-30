import { createModuleDetailPage, generateArticleMetadata } from "@/lib/module-pages";
import { getArticleSlugs } from "@/lib/content";

const { Page } = createModuleDetailPage("tips");

export async function generateStaticParams() {
  return getArticleSlugs("tips").map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return generateArticleMetadata("tips", slug);
}

export default Page;
