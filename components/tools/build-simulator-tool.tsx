"use client";

import { useState, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { getClasses } from "@/lib/data";
import { simulateBuild, getItemsForBuild } from "@/lib/calculators/build-simulator";

export function BuildSimulatorTool() {
  const classes = getClasses();
  const items = getItemsForBuild();
  const [classSlug, setClassSlug] = useState(classes[0]?.slug ?? "");
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [hasProxy, setHasProxy] = useState(false);

  const gameClass = classes.find((c) => c.slug === classSlug);
  const result = useMemo(
    () => simulateBuild(gameClass, { classSlug, selectedItemSlugs: selectedItems, hasItemProxy: hasProxy }),
    [gameClass, classSlug, selectedItems, hasProxy]
  );

  function toggleItem(slug: string) {
    setSelectedItems((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]
    );
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label>选择职业</Label>
          <Select value={classSlug} onValueChange={setClassSlug}>
            <SelectTrigger className="mt-1">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {classes.map((c) => (
                <SelectItem key={c.slug} value={c.slug}>
                  {c.nameZh} ({c.tierRating})
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="flex items-end gap-2 pb-1">
          <Checkbox
            id="proxy"
            checked={hasProxy}
            onCheckedChange={(c) => setHasProxy(!!c)}
          />
          <Label htmlFor="proxy">装备 Item Proxy（套装需求 -1）</Label>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">选择装备/饰品</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-2 sm:grid-cols-2">
          {items.map((item) => (
            <label
              key={item.slug}
              className="flex cursor-pointer items-center gap-2 rounded-lg border border-border p-3 hover:border-primary/50"
            >
              <Checkbox
                checked={selectedItems.includes(item.slug)}
                onCheckedChange={() => toggleItem(item.slug)}
              />
              <div>
                <p className="text-sm font-medium">{item.nameZh}</p>
                <p className="text-xs text-muted-foreground">
                  {item.type} · {item.rarity}
                  {item.setSlug && ` · ${item.setSlug}`}
                </p>
              </div>
            </label>
          ))}
        </CardContent>
      </Card>

      <Card className="border-primary/30">
        <CardHeader>
          <CardTitle>模拟结果</CardTitle>
          <p className="text-sm text-muted-foreground">{result.summary}</p>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <div className="mb-1 flex justify-between text-sm">
              <span>综合评分</span>
              <span>{result.score}/100</span>
            </div>
            <Progress value={result.score} />
          </div>

          {result.setActivations.map((s) => (
            <div key={s.setSlug} className="rounded-lg border border-border p-3">
              <div className="flex items-center gap-2">
                <span className="font-medium">{s.setName}</span>
                <Badge variant={s.active ? "default" : "outline"}>
                  {s.equipped}/{s.effectiveRequired} 件
                </Badge>
              </div>
              <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
                {s.effects.map((e, i) => (
                  <li key={i}>{e}</li>
                ))}
              </ul>
            </div>
          ))}

          {result.recommendations.length > 0 && (
            <ul className="text-sm text-amber-400">
              {result.recommendations.map((r, i) => (
                <li key={i}>→ {r}</li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
