"use client";

import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { lookupBoss, getBosses } from "@/lib/calculators/boss-finder";

export function BossFinderTool() {
  const searchParams = useSearchParams();
  const bosses = getBosses();
  const initial = searchParams.get("boss") ?? "";
  const [slug, setSlug] = useState(initial || bosses[0]?.slug || "");
  const result = useMemo(() => lookupBoss(slug), [slug]);

  return (
    <div className="space-y-6">
      <Select value={slug} onValueChange={setSlug}>
        <SelectTrigger className="w-72">
          <SelectValue placeholder="选择 Boss" />
        </SelectTrigger>
        <SelectContent>
          {bosses.map((b) => (
            <SelectItem key={b.slug} value={b.slug}>
              {b.nameZh} — Act{b.act} {b.isHidden && "(隐藏)"}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {result && (
        <div className="grid gap-4 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <div className="flex flex-wrap gap-2">
                <CardTitle>{result.boss.nameZh}</CardTitle>
                <Badge>Act {result.boss.act}</Badge>
                {result.boss.isHidden && <Badge variant="accent">隐藏</Badge>}
              </div>
              <p className="text-sm text-muted-foreground">{result.boss.area}</p>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-sm font-medium text-primary">弱点属性</p>
                <p className="text-sm">{result.weaknessSummary}</p>
              </div>
              <div>
                <p className="text-sm font-medium">推荐职业</p>
                <div className="mt-1 flex flex-wrap gap-2">
                  {result.classRecommendations.map((c) => (
                    <Link key={c.slug} href={`/classes/${c.slug}`}>
                      <Badge variant="outline" className="hover:border-primary">
                        {c.name}
                      </Badge>
                    </Link>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">逃课打法</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm">{result.cheeseSummary}</p>
            </CardContent>
          </Card>

          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="text-base">阶段机制</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {result.boss.phases.map((phase, i) => (
                <div key={i} className="rounded-lg border border-border p-3">
                  <p className="font-medium">{phase.name}</p>
                  <p className="text-sm text-muted-foreground">{phase.description}</p>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="text-base">专属掉落</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {result.boss.drops.map((d) => (
                  <Badge key={d} variant="secondary">{d}</Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
