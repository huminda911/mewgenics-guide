import { Suspense } from "react";
import { Breadcrumb } from "@/components/layout/breadcrumb";
import { BossFinderTool } from "@/components/tools/boss-finder-tool";
import { generatePageMetadata } from "@/lib/seo";

export const metadata = generatePageMetadata({
  title: "Boss 弱点检索",
  description: "查询 Mewgenics 全 Boss 弱点、推荐职业、逃课打法与专属掉落。",
  keywords: ["Mewgenics Boss", "Guillotina 逃课", "Boss 弱点"],
  path: "/tools/boss-finder",
});

export default function BossFinderPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      <Breadcrumb
        items={[
          { label: "交互工具", href: "/tools" },
          { label: "Boss 弱点检索" },
        ]}
      />
      <h1 className="mb-6 text-3xl font-bold">Boss 弱点检索</h1>
      <Suspense fallback={<p>加载中...</p>}>
        <BossFinderTool />
      </Suspense>
    </div>
  );
}
