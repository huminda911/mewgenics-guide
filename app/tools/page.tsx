import Link from "next/link";
import { Suspense } from "react";
import { Wrench, Dna, Search, Shield, Skull } from "lucide-react";
import { Breadcrumb } from "@/components/layout/breadcrumb";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { generatePageMetadata } from "@/lib/seo";

export const metadata = generatePageMetadata({
  title: "交互工具套件",
  description: "Mewgenics 繁育计算器、缺陷查询、套装模拟器、Boss 弱点检索全套工具。",
  keywords: ["Mewgenics 繁育计算器", "Boss 弱点", "套装模拟"],
  path: "/tools",
});

const tools = [
  {
    href: "/tools/breeding-calculator",
    icon: Dna,
    title: "繁育计算器",
    desc: "模拟后代属性、突变与疾病遗传概率",
  },
  {
    href: "/tools/defect-lookup",
    icon: Search,
    title: "缺陷疾病查询器",
    desc: "正负效果、遗传率、推荐流派",
  },
  {
    href: "/tools/build-simulator",
    icon: Shield,
    title: "套装流派模拟器",
    desc: "Item Proxy、套装激活与配装评分",
  },
  {
    href: "/tools/boss-finder",
    icon: Skull,
    title: "Boss 弱点检索",
    desc: "弱点属性、逃课打法、专属掉落",
  },
];

export default function ToolsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <Breadcrumb items={[{ label: "交互工具" }]} />
      <div className="mb-8 flex items-center gap-3">
        <Wrench className="h-8 w-8 text-accent" />
        <div>
          <h1 className="text-3xl font-bold">交互工具套件</h1>
          <p className="text-muted-foreground">纯前端计算，无需登录</p>
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {tools.map((t) => (
          <Link key={t.href} href={t.href}>
            <Card className="h-full hover:border-accent/50">
              <CardHeader>
                <t.icon className="mb-2 h-8 w-8 text-accent" />
                <CardTitle>{t.title}</CardTitle>
                <CardDescription>{t.desc}</CardDescription>
              </CardHeader>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
