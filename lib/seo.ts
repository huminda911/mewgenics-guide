import { SITE_NAME, SITE_URL } from "./constants";

export interface PageMeta {
  title: string;
  description: string;
  keywords?: string[];
  path?: string;
  type?: "website" | "article";
  publishedAt?: string;
  updatedAt?: string;
}

export function generatePageMetadata({
  title,
  description,
  keywords = [],
  path = "",
  type = "website",
  publishedAt,
  updatedAt,
}: PageMeta) {
  const fullTitle = title === SITE_NAME ? title : `${title} | ${SITE_NAME}`;
  const url = `${SITE_URL}${path}`;

  return {
    title: fullTitle,
    description,
    keywords: keywords.join(", "),
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: SITE_NAME,
      locale: "zh_CN",
      type,
      ...(publishedAt && { publishedTime: publishedAt }),
      ...(updatedAt && { modifiedTime: updatedAt }),
    },
    alternates: { canonical: url },
    twitter: {
      card: "summary_large_image" as const,
      title: fullTitle,
      description,
    },
  };
}

export function generateArticleJsonLd(meta: PageMeta & { path: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: meta.title,
    description: meta.description,
    url: `${SITE_URL}${meta.path}`,
    datePublished: meta.publishedAt,
    dateModified: meta.updatedAt ?? meta.publishedAt,
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
    },
    inLanguage: "zh-CN",
  };
}

export function generateWebSiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
    description:
      "Mewgenics 中文系统化攻略站，涵盖繁育、职业、Boss、道具与交互工具。",
    inLanguage: "zh-CN",
    potentialAction: {
      "@type": "SearchAction",
      target: `${SITE_URL}/tools?search={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };
}
