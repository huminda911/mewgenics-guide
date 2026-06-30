import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { Article } from "@/lib/types";
import { MODULE_LABELS } from "@/lib/constants";
import { Clock } from "lucide-react";

interface ArticleListProps {
  articles: Article[];
  basePath: string;
}

export function ArticleList({ articles, basePath }: ArticleListProps) {
  if (articles.length === 0) {
    return (
      <p className="text-muted-foreground">暂无文章，请将 Markdown 文件放入 content 目录。</p>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {articles.map((article) => (
        <Link key={article.slug} href={`${basePath}/${article.slug}`}>
          <Card className="h-full transition-colors hover:border-primary/50">
            <CardHeader>
              <div className="flex flex-wrap gap-1">
                {article.tags?.slice(0, 3).map((tag) => (
                  <Badge key={tag} variant="secondary" className="text-xs">
                    {tag}
                  </Badge>
                ))}
              </div>
              <CardTitle className="text-lg leading-snug">{article.title}</CardTitle>
              {article.description && (
                <CardDescription className="line-clamp-2">{article.description}</CardDescription>
              )}
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Clock className="h-3 w-3" />
                <span>{article.readingTime ?? 3} 分钟阅读</span>
                {article.publishedAt && (
                  <span>· {article.publishedAt.slice(0, 10)}</span>
                )}
              </div>
            </CardContent>
          </Card>
        </Link>
      ))}
    </div>
  );
}

export function ModuleHeader({ module, title, description }: { module: string; title: string; description: string }) {
  return (
    <div className="mb-8">
      <Badge variant="outline" className="mb-2">
        {MODULE_LABELS[module] ?? module}
      </Badge>
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{title}</h1>
      <p className="mt-2 max-w-2xl text-muted-foreground">{description}</p>
    </div>
  );
}
