import { createModuleDetailPage, generateArticleMetadata } from "@/lib/module-pages";
import { getArticleSlugs } from "@/lib/content";

const { Page } = createModuleDetailPage("changelog");

export async function generateStaticParams() {
  return getArticleSlugs("changelog").map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return generateArticleMetadata("changelog", slug);
}

export default Page;
