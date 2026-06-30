"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { filterItems, getSets } from "@/lib/data";

const RARITY_COLORS: Record<string, "default" | "secondary" | "outline" | "accent"> = {
  common: "outline",
  uncommon: "secondary",
  rare: "default",
  legendary: "accent",
};

export function ItemsDatabase() {
  const searchParams = useSearchParams();
  const [search, setSearch] = useState(searchParams.get("search") ?? "");
  const [type, setType] = useState<string>("all");
  const [rarity, setRarity] = useState<string>("all");

  const items = useMemo(
    () =>
      filterItems({
        search: search || undefined,
        type: type === "all" ? undefined : type,
        rarity: rarity === "all" ? undefined : rarity,
      }),
    [search, type, rarity]
  );

  const sets = getSets();

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-3">
        <Input
          placeholder="搜索道具..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="max-w-xs"
        />
        <Select value={type} onValueChange={setType}>
          <SelectTrigger className="w-36">
            <SelectValue placeholder="类型" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">全部类型</SelectItem>
            <SelectItem value="weapon">武器</SelectItem>
            <SelectItem value="armor">护甲</SelectItem>
            <SelectItem value="trinket">饰品</SelectItem>
            <SelectItem value="consumable">消耗品</SelectItem>
            <SelectItem value="breeding">繁育</SelectItem>
          </SelectContent>
        </Select>
        <Select value={rarity} onValueChange={setRarity}>
          <SelectTrigger className="w-36">
            <SelectValue placeholder="稀有度" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">全部稀有度</SelectItem>
            <SelectItem value="common">普通</SelectItem>
            <SelectItem value="uncommon">优秀</SelectItem>
            <SelectItem value="rare">稀有</SelectItem>
            <SelectItem value="legendary">传说</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <p className="text-sm text-muted-foreground">共 {items.length} 条结果</p>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <Card key={item.slug}>
            <CardHeader className="pb-2">
              <div className="flex items-start justify-between gap-2">
                <CardTitle className="text-base">{item.nameZh}</CardTitle>
                <Badge variant={RARITY_COLORS[item.rarity]}>{item.rarity}</Badge>
              </div>
              <p className="text-xs text-muted-foreground">{item.nameEn}</p>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <Badge variant="outline">{item.type}</Badge>
              <p className="text-muted-foreground">{item.description}</p>
              <ul className="list-inside list-disc text-xs">
                {item.effects.map((e) => (
                  <li key={e}>{e}</li>
                ))}
              </ul>
              {item.dropLocation && (
                <p className="text-xs">掉落：{item.dropLocation}</p>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      <section>
        <h2 className="mb-4 text-xl font-semibold">套装一览</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {sets.map((set) => (
            <Card key={set.slug}>
              <CardHeader>
                <CardTitle className="text-base">{set.nameZh}</CardTitle>
                <p className="text-xs text-muted-foreground">
                  {set.piecesRequired} 件激活
                </p>
              </CardHeader>
              <CardContent className="text-sm">
                {Object.entries(set.pieceEffects).map(([n, effect]) => (
                  <p key={n} className="text-muted-foreground">
                    {n}件: {effect}
                  </p>
                ))}
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
