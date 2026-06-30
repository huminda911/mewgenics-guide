import { Breadcrumb } from "@/components/layout/breadcrumb";
import { BreedingCalculatorTool } from "@/components/tools/breeding-calculator-tool";
import { generatePageMetadata } from "@/lib/seo";

export const metadata = generatePageMetadata({
  title: "Mewgenics 繁育计算器",
  description: "输入父母属性与房间五维，计算后代属性区间、突变概率与疾病遗传率。",
  keywords: ["Mewgenics 繁育计算器", "突变概率", "近亲繁育"],
  path: "/tools/breeding-calculator",
});

export default function BreedingCalculatorPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      <Breadcrumb
        items={[
          { label: "交互工具", href: "/tools" },
          { label: "繁育计算器" },
        ]}
      />
      <h1 className="mb-6 text-3xl font-bold">繁育计算器</h1>
      <BreedingCalculatorTool />
    </div>
  );
}
