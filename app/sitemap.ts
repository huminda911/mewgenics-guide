import { MetadataRoute } from "next";
import { getAllArticles } from "@/lib/content";
import { getClasses, getBosses } from "@/lib/data";
import { SITE_URL } from "@/lib/constants";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/beginner",
    "/breeding",
    "/classes",
    "/walkthrough",
    "/items",
    "/tips",
    "/defects",
    "/secrets",
    "/changelog",
    "/tools",
    "/tools/breeding-calculator",
    "/tools/defect-lookup",
    "/tools/build-simulator",
    "/tools/boss-finder",
    "/progress",
  ];

  const entries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "daily" : "weekly",
    priority: route === "" ? 1 : 0.8,
  }));

  for (const article of getAllArticles()) {
    entries.push({
      url: `${SITE_URL}/${article.module}/${article.slug}`,
      lastModified: article.updatedAt ? new Date(article.updatedAt) : new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    });
  }

  for (const cls of getClasses()) {
    entries.push({
      url: `${SITE_URL}/classes/${cls.slug}`,
      changeFrequency: "monthly",
      priority: 0.75,
    });
  }

  return entries;
}
