import { NextResponse } from "next/server";
import { buildSearchIndex } from "@/lib/search-index";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get("q")?.toLowerCase() ?? "";

  const docs = buildSearchIndex();
  const results = q
    ? docs.filter(
        (d) =>
          d.title.toLowerCase().includes(q) ||
          d.subtitle?.toLowerCase().includes(q) ||
          d.tags?.some((t) => t.toLowerCase().includes(q))
      ).slice(0, 20)
    : docs.slice(0, 20);

  return NextResponse.json({ results });
}
