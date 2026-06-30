import Link from "next/link";
import { Suspense } from "react";
import { Breadcrumb } from "@/components/layout/breadcrumb";
import { DefectsDatabase } from "@/components/content/defects-database";
import { generatePageMetadata } from "@/lib/seo";

export const metadata = generatePageMetadata({
  title: "缺陷与疾病图鉴",
  description: "Mewgenics 遗传病、先天缺陷完整对照表，含负面效果与专属战斗增益。",
  keywords: ["Mewgenics 遗传病", "缺陷机制", "疾病优缺点"],
  path: "/defects",
});

export default function DefectsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <Breadcrumb items={[{ label: "缺陷疾病" }]} />
      <h1 className="mb-2 text-3xl font-bold">缺陷与疾病图鉴</h1>
      <p className="mb-4 text-muted-foreground">
        每种缺陷的负面效果、隐藏战斗增益与遗传概率。
      </p>
      <Link href="/tools/defect-lookup" className="mb-8 inline-block text-sm text-primary hover:underline">
        → 打开缺陷查询器
      </Link>
      <Suspense fallback={<p>加载中...</p>}>
        <DefectsDatabase />
      </Suspense>
    </div>
  );
}
