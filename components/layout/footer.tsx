import Link from "next/link";
import { GITHUB_ISSUE_URL, SITE_NAME } from "@/lib/constants";
import { Separator } from "@/components/ui/separator";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-border bg-card/50">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-semibold text-primary">{SITE_NAME}</p>
            <p className="mt-2 text-sm text-muted-foreground">
              国内首个系统化 Mewgenics 中文攻略站。繁育遗传、职业图鉴、Boss 打法与交互工具。
            </p>
          </div>
          <div>
            <p className="font-medium">内容模块</p>
            <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
              <li><Link href="/beginner" className="hover:text-primary">新手入门</Link></li>
              <li><Link href="/breeding" className="hover:text-primary">繁育遗传</Link></li>
              <li><Link href="/classes" className="hover:text-primary">职业图鉴</Link></li>
              <li><Link href="/walkthrough" className="hover:text-primary">关卡 Boss</Link></li>
            </ul>
          </div>
          <div>
            <p className="font-medium">工具与追踪</p>
            <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
              <li><Link href="/tools/breeding-calculator" className="hover:text-primary">繁育计算器</Link></li>
              <li><Link href="/tools/build-simulator" className="hover:text-primary">套装模拟器</Link></li>
              <li><Link href="/tools/boss-finder" className="hover:text-primary">Boss 弱点检索</Link></li>
              <li><Link href="/progress" className="hover:text-primary">进度追踪</Link></li>
            </ul>
          </div>
          <div>
            <p className="font-medium">反馈</p>
            <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
              <li>
                <a href={GITHUB_ISSUE_URL} target="_blank" rel="noopener noreferrer" className="hover:text-primary">
                  内容纠错
                </a>
              </li>
              <li><Link href="/changelog" className="hover:text-primary">版本更新</Link></li>
            </ul>
          </div>
        </div>
        <Separator className="my-6" />
        <p className="text-center text-xs text-muted-foreground">
          非官方玩家自制攻略站 · 与 Edmund McMillen / Tyler Glaiel 及发行商无关联 · 不使用游戏原画素材
        </p>
        <p className="mt-2 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} {SITE_NAME}
        </p>
      </div>
    </footer>
  );
}
