import { createModuleDetailPage, generateArticleMetadata } from "@/lib/module-pages";
import { getArticleSlugs } from "@/lib/content";

const { Page } = createModuleDetailPage("secrets");

export async function generateStaticParams() {
  return getArticleSlugs("secrets").map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return generateArticleMetadata("secrets", slug);
}

export default Page;
