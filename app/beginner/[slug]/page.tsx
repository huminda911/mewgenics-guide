import { createModuleDetailPage, generateArticleMetadata } from "@/lib/module-pages";
import { getArticleSlugs } from "@/lib/content";

const { Page } = createModuleDetailPage("beginner");

export async function generateStaticParams() {
  return getArticleSlugs("beginner").map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return generateArticleMetadata("beginner", slug);
}

export default Page;
