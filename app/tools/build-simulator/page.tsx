import { Breadcrumb } from "@/components/layout/breadcrumb";
import { BuildSimulatorTool } from "@/components/tools/build-simulator-tool";
import { generatePageMetadata } from "@/lib/seo";

export const metadata = generatePageMetadata({
  title: "套装流派模拟器",
  description: "模拟职业配装、套装激活、Item Proxy 效果与综合评分。",
  keywords: ["Mewgenics 套装", "Item Proxy", "流派构筑"],
  path: "/tools/build-simulator",
});

export default function BuildSimulatorPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      <Breadcrumb
        items={[
          { label: "交互工具", href: "/tools" },
          { label: "套装模拟器" },
        ]}
      />
      <h1 className="mb-6 text-3xl font-bold">套装流派模拟器</h1>
      <BuildSimulatorTool />
    </div>
  );
}
