"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Cat } from "lucide-react";
import { useState } from "react";
import { NAV_ITEMS, SITE_NAME } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import type { SearchDocument } from "@/lib/types";
import { GlobalSearch } from "@/components/search/global-search";

interface MobileNavProps {
  documents: SearchDocument[];
}

export function MobileNav({ documents }: MobileNavProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <Button
        variant="ghost"
        size="icon"
        className="ml-auto md:hidden"
        onClick={() => setMobileOpen(!mobileOpen)}
        aria-label="切换菜单"
      >
        {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </Button>

      {mobileOpen && (
        <div className="absolute left-0 right-0 top-16 border-t border-border bg-background px-4 py-4 md:hidden">
          <GlobalSearch className="mb-4" documents={documents} />
          <nav className="grid grid-cols-2 gap-2">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "rounded-lg border border-border px-3 py-2 text-sm",
                  pathname.startsWith(item.href) && "border-primary text-primary"
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </>
  );
}

export function DesktopNav() {
  const pathname = usePathname();

  return (
    <nav className="hidden items-center gap-1 lg:flex">
      {NAV_ITEMS.slice(0, 6).map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className={cn(
            "rounded-md px-2.5 py-1.5 text-sm transition-colors hover:text-primary",
            pathname.startsWith(item.href) ? "text-primary" : "text-muted-foreground"
          )}
        >
          {item.label}
        </Link>
      ))}
      <Link
        href="/tools"
        className={cn(
          "rounded-md px-2.5 py-1.5 text-sm font-medium transition-colors",
          pathname.startsWith("/tools") ? "text-accent" : "text-muted-foreground hover:text-accent"
        )}
      >
        工具
      </Link>
    </nav>
  );
}

export function SiteLogo() {
  return (
    <Link href="/" className="flex shrink-0 items-center gap-2 font-bold text-primary">
      <Cat className="h-6 w-6" />
      <span className="hidden sm:inline">{SITE_NAME}</span>
      <span className="sm:hidden">攻略站</span>
    </Link>
  );
}
