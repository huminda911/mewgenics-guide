import { Suspense } from "react";
import { Breadcrumb } from "@/components/layout/breadcrumb";
import { DefectLookupTool } from "@/components/tools/defect-lookup-tool";
import { generatePageMetadata } from "@/lib/seo";

export const metadata = generatePageMetadata({
  title: "缺陷疾病查询器",
  description: "查询 Mewgenics 遗传病与先天缺陷的正负效果、遗传概率与适配流派。",
  keywords: ["Mewgenics 遗传病", "缺陷查询", "疾病优缺点"],
  path: "/tools/defect-lookup",
});

export default function DefectLookupPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      <Breadcrumb
        items={[
          { label: "交互工具", href: "/tools" },
          { label: "缺陷查询器" },
        ]}
      />
      <h1 className="mb-6 text-3xl font-bold">缺陷疾病查询器</h1>
      <Suspense fallback={<p>加载中...</p>}>
        <DefectLookupTool />
      </Suspense>
    </div>
  );
}
