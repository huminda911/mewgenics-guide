import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";
import { MODULE_LABELS } from "@/lib/constants";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

export function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <nav aria-label="面包屑" className="mb-6 flex flex-wrap items-center gap-1 text-sm text-muted-foreground">
      <Link href="/" className="flex items-center hover:text-primary">
        <Home className="h-4 w-4" />
      </Link>
      {items.map((item, i) => (
        <span key={i} className="flex items-center gap-1">
          <ChevronRight className="h-4 w-4 shrink-0" />
          {item.href ? (
            <Link href={item.href} className="hover:text-primary">
              {item.label}
            </Link>
          ) : (
            <span className="text-foreground">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}

export function moduleBreadcrumb(module: string, title?: string) {
  const label = MODULE_LABELS[module] ?? module;
  const base = `/${module}`;
  const items: BreadcrumbItem[] = [{ label, href: base }];
  if (title) items.push({ label: title });
  return items;
}
