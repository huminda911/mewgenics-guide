import { createModuleDetailPage, generateArticleMetadata } from "@/lib/module-pages";
import { getArticleSlugs } from "@/lib/content";

const { Page } = createModuleDetailPage("walkthrough");

export async function generateStaticParams() {
  return getArticleSlugs("walkthrough").map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return generateArticleMetadata("walkthrough", slug);
}

export default Page;
