"use client";

import { useMemo, useState } from "react";
import Fuse from "fuse.js";
import Link from "next/link";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { SearchDocument } from "@/lib/types";

const TYPE_LABELS: Record<string, string> = {
  article: "攻略",
  class: "职业",
  boss: "Boss",
  item: "道具",
  defect: "缺陷",
};

interface GlobalSearchProps {
  className?: string;
  documents?: SearchDocument[];
}

// Static index passed from server via layout wrapper
let cachedDocs: SearchDocument[] | null = null;

export function setSearchDocuments(docs: SearchDocument[]) {
  cachedDocs = docs;
}

export function GlobalSearch({ className, documents }: GlobalSearchProps) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);

  const docs = documents ?? cachedDocs ?? [];

  const fuse = useMemo(
    () =>
      new Fuse(docs, {
        keys: ["title", "subtitle", "tags", "keywords"],
        threshold: 0.4,
        includeScore: true,
      }),
    [docs]
  );

  const results = query.length >= 1 ? fuse.search(query).slice(0, 8) : [];

  return (
    <div className={cn("relative", className)}>
      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="搜索攻略、职业、Boss、道具..."
          className="pl-9"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onBlur={() => setTimeout(() => setOpen(false), 200)}
        />
      </div>
      {open && results.length > 0 && (
        <div className="absolute top-full z-50 mt-1 w-full rounded-lg border border-border bg-popover shadow-lg">
          {results.map(({ item }) => (
            <Link
              key={item.id}
              href={item.url}
              className="flex items-center justify-between px-4 py-2.5 text-sm hover:bg-accent"
              onClick={() => setOpen(false)}
            >
              <div>
                <p className="font-medium">{item.title}</p>
                {item.subtitle && (
                  <p className="text-xs text-muted-foreground">{item.subtitle}</p>
                )}
              </div>
              <Badge variant="outline" className="text-xs">
                {TYPE_LABELS[item.type] ?? item.type}
              </Badge>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
