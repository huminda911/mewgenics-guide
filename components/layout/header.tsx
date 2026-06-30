import { buildSearchIndex } from "@/lib/search-index";
import { SearchBar } from "@/components/search/search-bar";
import { DesktopNav, MobileNav, SiteLogo } from "@/components/layout/header-client";

export function Header() {
  const documents = buildSearchIndex();

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="relative mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 sm:px-6">
        <SiteLogo />

        <div className="hidden flex-1 md:block">
          <SearchBar className="max-w-md" />
        </div>

        <MobileNav documents={documents} />
        <DesktopNav />
      </div>
    </header>
  );
}
