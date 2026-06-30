import { Suspense } from "react";
import { Breadcrumb } from "@/components/layout/breadcrumb";
import { ItemsDatabase } from "@/components/content/items-database";
import { generatePageMetadata } from "@/lib/seo";

export const metadata = generatePageMetadata({
  title: "道具装备数据库",
  description: "Mewgenics 武器、套装、饰品、消耗品完整数据库，支持类型与稀有度筛选。",
  keywords: ["Mewgenics 道具", "套装效果", "传说掉落"],
  path: "/items",
});

export default function ItemsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <Breadcrumb items={[{ label: "道具装备" }]} />
      <h1 className="mb-2 text-3xl font-bold">道具装备数据库</h1>
      <p className="mb-8 text-muted-foreground">
        武器、护甲、饰品、消耗品与繁育道具。支持多维筛选。
      </p>
      <Suspense fallback={<p>加载中...</p>}>
        <ItemsDatabase />
      </Suspense>
    </div>
  );
}
