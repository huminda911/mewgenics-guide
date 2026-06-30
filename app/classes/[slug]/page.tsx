import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumb } from "@/components/layout/breadcrumb";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getClassBySlug, getClasses } from "@/lib/data";
import { generatePageMetadata } from "@/lib/seo";

export async function generateStaticParams() {
  return getClasses().map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const cls = getClassBySlug(slug);
  if (!cls) return {};
  return generatePageMetadata({
    title: `${cls.nameZh} (${cls.nameEn}) 职业攻略`,
    description: cls.description,
    keywords: [cls.nameZh, cls.nameEn, "职业解锁", cls.tierRating],
    path: `/classes/${slug}`,
  });
}

export default async function ClassDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cls = getClassBySlug(slug);
  if (!cls) notFound();

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
      <Breadcrumb
        items={[
          { label: "职业图鉴", href: "/classes" },
          { label: cls.nameZh },
        ]}
      />
      <div className="mb-6 flex flex-wrap items-center gap-2">
        <h1 className="text-3xl font-bold">{cls.nameZh}</h1>
        <Badge>{cls.tierRating}</Badge>
        <Badge variant="outline">{cls.type === "starter" ? "初始" : "解锁"}</Badge>
      </div>
      <p className="mb-2 text-muted-foreground">{cls.nameEn}</p>
      <p className="mb-8">{cls.description}</p>

      <div className="space-y-6">
        <Card>
          <CardHeader><CardTitle className="text-base">解锁条件</CardTitle></CardHeader>
          <CardContent className="text-sm">{cls.unlockCondition}</CardContent>
        </Card>

        {cls.skills.length > 0 && (
          <Card>
            <CardHeader><CardTitle className="text-base">技能池</CardTitle></CardHeader>
            <CardContent className="space-y-3">
              {cls.skills.map((s) => (
                <div key={s.name} className="rounded-lg border border-border p-3">
                  <div className="flex items-center gap-2">
                    <span className="font-medium">{s.name}</span>
                    <Badge variant="outline" className="text-xs">{s.type}</Badge>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">{s.description}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        )}

        <div className="grid gap-4 sm:grid-cols-2">
          <Card>
            <CardHeader><CardTitle className="text-base text-primary">优势</CardTitle></CardHeader>
            <CardContent>
              <ul className="list-inside list-disc text-sm">
                {cls.strengths.map((s) => <li key={s}>{s}</li>)}
              </ul>
            </CardContent>
          </Card>
          <Card>
            <CardHeader><CardTitle className="text-base text-destructive">短板</CardTitle></CardHeader>
            <CardContent>
              <ul className="list-inside list-disc text-sm">
                {cls.weaknesses.map((s) => <li key={s}>{s}</li>)}
              </ul>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader><CardTitle className="text-base">推荐流派</CardTitle></CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            {cls.recommendedBuilds.map((b) => (
              <Badge key={b} variant="secondary">{b}</Badge>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle className="text-base">融合规则</CardTitle></CardHeader>
          <CardContent className="text-sm">{cls.fusionRules}</CardContent>
        </Card>

        <div className="flex flex-wrap gap-3">
          <Link href="/tools/build-simulator" className="text-sm text-primary hover:underline">
            → 套装模拟器
          </Link>
          <Link href="/tools/boss-finder" className="text-sm text-primary hover:underline">
            → Boss 弱点检索
          </Link>
        </div>
      </div>
    </div>
  );
}
