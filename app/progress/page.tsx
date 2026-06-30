import { Breadcrumb } from "@/components/layout/breadcrumb";
import { ProgressTrackerTool } from "@/components/tools/progress-tracker-tool";
import { generatePageMetadata } from "@/lib/seo";

export const metadata = generatePageMetadata({
  title: "个人进度追踪",
  description: "标记已解锁职业、通关区域与击败 Boss，本地保存收集完成度。",
  keywords: ["Mewgenics 进度", "收集追踪"],
  path: "/progress",
});

export default function ProgressPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      <Breadcrumb items={[{ label: "进度追踪" }]} />
      <h1 className="mb-6 text-3xl font-bold">个人进度追踪</h1>
      <ProgressTrackerTool />
    </div>
  );
}
