import Link from "next/link";
import { Breadcrumb } from "@/components/layout/breadcrumb";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { getClasses } from "@/lib/data";
import { generatePageMetadata } from "@/lib/seo";

export const metadata = generatePageMetadata({
  title: "13 职业完整图鉴",
  description: "Mewgenics 全 13 职业解锁条件、技能、梯度排行与配装推荐。",
  keywords: ["Mewgenics 职业图鉴", "全职业解锁", "最强开荒职业"],
  path: "/classes",
});

export default function ClassesPage() {
  const classes = getClasses();
  const starters = classes.filter((c) => c.type === "starter");
  const unlockable = classes.filter((c) => c.type === "unlockable");

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <Breadcrumb items={[{ label: "职业图鉴" }]} />
      <h1 className="mb-2 text-3xl font-bold">13 职业完整图鉴</h1>
      <p className="mb-8 text-muted-foreground">
        含解锁条件、技能池、T 级评分与推荐流派。100% 覆盖率。
      </p>

      <Tabs defaultValue="all">
        <TabsList>
          <TabsTrigger value="all">全部 ({classes.length})</TabsTrigger>
          <TabsTrigger value="starter">初始 ({starters.length})</TabsTrigger>
          <TabsTrigger value="unlock">解锁 ({unlockable.length})</TabsTrigger>
          <TabsTrigger value="tier">梯度排行</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="mt-6">
          <ClassGrid classes={classes} />
        </TabsContent>
        <TabsContent value="starter" className="mt-6">
          <ClassGrid classes={starters} />
        </TabsContent>
        <TabsContent value="unlock" className="mt-6">
          <ClassGrid classes={unlockable} />
        </TabsContent>
        <TabsContent value="tier" className="mt-6">
          <TierRanking classes={classes} />
        </TabsContent>
      </Tabs>
    </div>
  );
}

function ClassGrid({ classes }: { classes: ReturnType<typeof getClasses> }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {classes.map((cls) => (
        <Link key={cls.slug} href={`/classes/${cls.slug}`}>
          <Card className="h-full hover:border-primary/50">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>{cls.nameZh}</CardTitle>
                <Badge variant={cls.tierRating.startsWith("T0") ? "default" : "secondary"}>
                  {cls.tierRating}
                </Badge>
              </div>
              <CardDescription>{cls.nameEn}</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="line-clamp-2 text-sm text-muted-foreground">{cls.description}</p>
              <Badge variant="outline" className="mt-2 text-xs">
                {cls.type === "starter" ? "初始" : "解锁"}
              </Badge>
            </CardContent>
          </Card>
        </Link>
      ))}
    </div>
  );
}

function TierRanking({ classes }: { classes: ReturnType<typeof getClasses> }) {
  const tiers = ["T0", "T0.5", "T1", "T2"];
  return (
    <div className="space-y-6">
      {tiers.map((tier) => {
        const grouped = classes.filter((c) => c.tierRating === tier);
        if (grouped.length === 0) return null;
        return (
          <div key={tier}>
            <h3 className="mb-3 text-lg font-semibold text-primary">{tier}</h3>
            <div className="flex flex-wrap gap-2">
              {grouped.map((c) => (
                <Link key={c.slug} href={`/classes/${c.slug}`}>
                  <Badge variant="outline" className="px-3 py-1.5 text-sm hover:border-primary">
                    {c.nameZh}
                  </Badge>
                </Link>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
