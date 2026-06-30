import Link from "next/link";
import {
  BookOpen,
  Dna,
  Swords,
  Map,
  Package,
  Sparkles,
  Wrench,
  TrendingUp,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { HOT_KEYWORDS, SITE_DESCRIPTION, SITE_NAME } from "@/lib/constants";
import { generatePageMetadata, generateWebSiteJsonLd } from "@/lib/seo";
import { getArticlesByModule } from "@/lib/content";

export const metadata = generatePageMetadata({
  title: SITE_NAME,
  description: SITE_DESCRIPTION,
  keywords: HOT_KEYWORDS,
  path: "/",
});

const modules = [
  {
    href: "/beginner",
    icon: BookOpen,
    title: "新手入门",
    desc: "开局选猫、核心循环、轮回规则",
    color: "text-green-400",
  },
  {
    href: "/breeding",
    icon: Dna,
    title: "繁育遗传",
    desc: "近亲惩罚、突变机制、家具搭配",
    color: "text-emerald-400",
  },
  {
    href: "/classes",
    icon: Swords,
    title: "13 职业图鉴",
    desc: "解锁条件、技能、梯度排行",
    color: "text-blue-400",
  },
  {
    href: "/walkthrough",
    icon: Map,
    title: "关卡 Boss",
    desc: "Act1-3 流程、隐藏区域攻略",
    color: "text-orange-400",
  },
  {
    href: "/items",
    icon: Package,
    title: "道具装备",
    desc: "武器、套装、饰品数据库",
    color: "text-yellow-400",
  },
  {
    href: "/tips",
    icon: TrendingUp,
    title: "进阶流派",
    desc: "成型 BD、D6 洗牌、缺陷特化",
    color: "text-purple-400",
  },
];

const tools = [
  { href: "/tools/breeding-calculator", title: "繁育计算器" },
  { href: "/tools/defect-lookup", title: "缺陷查询器" },
  { href: "/tools/build-simulator", title: "套装模拟器" },
  { href: "/tools/boss-finder", title: "Boss 弱点检索" },
];

export default function HomePage() {
  const latestBeginner = getArticlesByModule("beginner").slice(0, 2);
  const jsonLd = generateWebSiteJsonLd();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <section className="mb-16 text-center">
          <Badge variant="outline" className="mb-4">
            非官方玩家自制攻略站
          </Badge>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            <span className="text-primary">Mewgenics</span> 中文攻略站
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            {SITE_DESCRIPTION}
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button asChild size="lg">
              <Link href="/beginner">新手入门</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/tools/breeding-calculator">
                <Wrench className="mr-2 h-4 w-4" />
                繁育计算器
              </Link>
            </Button>
          </div>
        </section>

        <section className="mb-16">
          <h2 className="mb-6 text-2xl font-semibold">内容模块</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {modules.map((m) => (
              <Link key={m.href} href={m.href}>
                <Card className="h-full transition-colors hover:border-primary/50">
                  <CardHeader>
                    <m.icon className={`mb-2 h-8 w-8 ${m.color}`} />
                    <CardTitle>{m.title}</CardTitle>
                    <CardDescription>{m.desc}</CardDescription>
                  </CardHeader>
                </Card>
              </Link>
            ))}
          </div>
        </section>

        <section className="mb-16">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-2xl font-semibold">交互工具</h2>
            <Link href="/tools" className="text-sm text-primary hover:underline">
              查看全部 →
            </Link>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {tools.map((t) => (
              <Link key={t.href} href={t.href}>
                <Card className="transition-colors hover:border-accent/50">
                  <CardContent className="flex items-center gap-2 p-4">
                    <Sparkles className="h-5 w-5 text-accent" />
                    <span className="font-medium">{t.title}</span>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </section>

        <section className="mb-16">
          <h2 className="mb-4 text-2xl font-semibold">热门搜索</h2>
          <div className="flex flex-wrap gap-2">
            {HOT_KEYWORDS.map((kw) => (
              <Badge key={kw} variant="secondary" className="cursor-default">
                {kw}
              </Badge>
            ))}
          </div>
        </section>

        {latestBeginner.length > 0 && (
          <section>
            <h2 className="mb-4 text-2xl font-semibold">最新攻略</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {latestBeginner.map((a) => (
                <Link key={a.slug} href={`/beginner/${a.slug}`}>
                  <Card className="hover:border-primary/50">
                    <CardHeader>
                      <CardTitle className="text-lg">{a.title}</CardTitle>
                      <CardDescription>{a.description}</CardDescription>
                    </CardHeader>
                  </Card>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  );
}
