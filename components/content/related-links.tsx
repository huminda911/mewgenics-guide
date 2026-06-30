import Link from "next/link";
import { getClassBySlug, getBossBySlug } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Article } from "@/lib/types";

interface RelatedLinksProps {
  article: Article;
}

export function RelatedLinks({ article }: RelatedLinksProps) {
  const relatedClasses = (article.relatedClasses ?? [])
    .map((slug) => getClassBySlug(slug))
    .filter(Boolean);
  const relatedBosses = (article.relatedBosses ?? [])
    .map((slug) => getBossBySlug(slug))
    .filter(Boolean);

  if (relatedClasses.length === 0 && relatedBosses.length === 0) return null;

  return (
    <Card className="mt-8">
      <CardHeader>
        <CardTitle className="text-lg">相关推荐</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-wrap gap-2">
        {relatedClasses.map((cls) => cls && (
          <Link
            key={cls.slug}
            href={`/classes/${cls.slug}`}
            className="rounded-md border border-border px-3 py-1.5 text-sm hover:border-primary hover:text-primary"
          >
            {cls.nameZh} ({cls.tierRating})
          </Link>
        ))}
        {relatedBosses.map((boss) => boss && (
          <Link
            key={boss.slug}
            href={`/tools/boss-finder?boss=${boss.slug}`}
            className="rounded-md border border-border px-3 py-1.5 text-sm hover:border-accent hover:text-accent"
          >
            {boss.nameZh} 打法
          </Link>
        ))}
      </CardContent>
    </Card>
  );
}
