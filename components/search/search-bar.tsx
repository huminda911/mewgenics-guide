import { buildSearchIndex } from "@/lib/search-index";
import { GlobalSearch } from "./global-search";

interface SearchBarProps {
  className?: string;
}

export function SearchBar({ className }: SearchBarProps) {
  const documents = buildSearchIndex();
  return <GlobalSearch className={className} documents={documents} />;
}
