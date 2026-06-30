export const SITE_NAME = "Mewgenics 攻略站";
export const SITE_DESCRIPTION =
  "国内首个系统化 Mewgenics 中文攻略站 — 繁育遗传、13 职业图鉴、全 Boss 打法、道具数据库与交互工具。";
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://mewgenics-guide.vercel.app";

export const NAV_ITEMS = [
  { href: "/beginner", label: "新手入门" },
  { href: "/breeding", label: "繁育遗传" },
  { href: "/classes", label: "职业图鉴" },
  { href: "/walkthrough", label: "关卡 Boss" },
  { href: "/items", label: "道具装备" },
  { href: "/tips", label: "进阶流派" },
  { href: "/defects", label: "缺陷疾病" },
  { href: "/secrets", label: "隐藏彩蛋" },
  { href: "/changelog", label: "版本更新" },
  { href: "/tools", label: "交互工具" },
  { href: "/progress", label: "进度追踪" },
] as const;

export const MODULE_LABELS: Record<string, string> = {
  beginner: "新手入门",
  breeding: "繁育遗传",
  walkthrough: "关卡流程",
  tips: "进阶流派",
  secrets: "隐藏彩蛋",
  changelog: "版本更新",
};

export const HOT_KEYWORDS = [
  "Mewgenics 攻略",
  "喵基因攻略",
  "繁育计算器",
  "全职业解锁",
  "悸动领域",
  "遗传病机制",
  "最强开荒职业",
  "轮回保留规则",
];

export const GITHUB_ISSUE_URL =
  "https://github.com/your-org/mewgenics-guide/issues/new?template=content-error.md";
