"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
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
import { filterDefects } from "@/lib/data";

export function DefectsDatabase() {
  const [search, setSearch] = useState("");
  const [type, setType] = useState<string>("all");

  const defects = useMemo(
    () =>
      filterDefects({
        search: search || undefined,
        type: type === "all" ? undefined : type,
      }),
    [search, type]
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-3">
        <Input
          placeholder="搜索缺陷/疾病..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="max-w-xs"
        />
        <Select value={type} onValueChange={setType}>
          <SelectTrigger className="w-40">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">全部类型</SelectItem>
            <SelectItem value="congenital">先天缺陷</SelectItem>
            <SelectItem value="genetic">遗传病</SelectItem>
            <SelectItem value="disease">疾病</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {defects.map((d) => (
          <Card key={d.slug}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-base">
                  <Link
                    href={`/tools/defect-lookup?defect=${d.slug}`}
                    className="hover:text-primary"
                  >
                    {d.nameZh}
                  </Link>
                </CardTitle>
                <Badge variant="outline">{d.type}</Badge>
              </div>
              <p className="text-xs text-muted-foreground">
                遗传率 {Math.round(d.inheritChance * 100)}%
              </p>
            </CardHeader>
            <CardContent className="grid gap-3 sm:grid-cols-2 text-sm">
              <div>
                <p className="mb-1 font-medium text-destructive">负面</p>
                <ul className="list-inside list-disc text-muted-foreground">
                  {d.negativeEffects.map((e) => (
                    <li key={e}>{e}</li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="mb-1 font-medium text-primary">增益</p>
                <ul className="list-inside list-disc text-muted-foreground">
                  {d.positiveEffects.map((e) => (
                    <li key={e}>{e}</li>
                  ))}
                </ul>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
