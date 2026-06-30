"use client";

import { useState, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import {
  calculateBreeding,
  DEFAULT_CAT_STATS,
  DEFAULT_ROOM,
  STAT_LABELS,
  type CatStats,
  type RoomStats,
} from "@/lib/calculators/breeding";

function StatInputs({
  label,
  stats,
  onChange,
}: {
  label: string;
  stats: CatStats;
  onChange: (s: CatStats) => void;
}) {
  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-base">{label}</CardTitle>
      </CardHeader>
      <CardContent className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {(Object.keys(STAT_LABELS) as (keyof CatStats)[]).map((key) => (
          <div key={key}>
            <Label className="text-xs">{STAT_LABELS[key]}</Label>
            <Input
              type="number"
              min={1}
              max={7}
              value={stats[key]}
              onChange={(e) =>
                onChange({ ...stats, [key]: Number(e.target.value) })
              }
              className="mt-1"
            />
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

export function BreedingCalculatorTool() {
  const [parentA, setParentA] = useState<CatStats>({ ...DEFAULT_CAT_STATS, str: 5 });
  const [parentB, setParentB] = useState<CatStats>({ ...DEFAULT_CAT_STATS, dex: 5 });
  const [room, setRoom] = useState<RoomStats>(DEFAULT_ROOM);
  const [inbreeding, setInbreeding] = useState<"0" | "1" | "2" | "3">("0");

  const result = useMemo(
    () =>
      calculateBreeding({
        parentA,
        parentB,
        room,
        inbreedingGeneration: Number(inbreeding) as 0 | 1 | 2 | 3,
      }),
    [parentA, parentB, room, inbreeding]
  );

  const roomFields: { key: keyof RoomStats; label: string }[] = [
    { key: "comfort", label: "舒适度" },
    { key: "stimulation", label: "刺激度" },
    { key: "health", label: "健康度" },
    { key: "mutation", label: "突变度" },
    { key: "appeal", label: "吸引力" },
  ];

  return (
    <div className="space-y-6">
      <p className="text-sm text-muted-foreground">
        社区测算工具，公式来自 data/breeding-formulas.json，版本更新后可能调整。欢迎纠错。
      </p>

      <div className="grid gap-4 lg:grid-cols-2">
        <StatInputs label="父本 A" stats={parentA} onChange={setParentA} />
        <StatInputs label="母本 B" stats={parentB} onChange={setParentB} />
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">房间五维</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-2 gap-3 sm:grid-cols-5">
          {roomFields.map(({ key, label }) => (
            <div key={key}>
              <Label className="text-xs">{label}</Label>
              <Input
                type="number"
                min={0}
                max={10}
                value={room[key]}
                onChange={(e) =>
                  setRoom({ ...room, [key]: Number(e.target.value) })
                }
                className="mt-1"
              />
            </div>
          ))}
        </CardContent>
      </Card>

      <div className="flex flex-wrap items-center gap-4">
        <Label>近亲代数</Label>
        <Select value={inbreeding} onValueChange={(v) => setInbreeding(v as typeof inbreeding)}>
          <SelectTrigger className="w-40">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="0">无（0 代）</SelectItem>
            <SelectItem value="1">一代近亲</SelectItem>
            <SelectItem value="2">二代近亲</SelectItem>
            <SelectItem value="3">三代近亲</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Card className="border-primary/30">
        <CardHeader>
          <CardTitle>计算结果</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {(Object.keys(STAT_LABELS) as (keyof CatStats)[]).map((key) => (
              <div key={key} className="rounded-lg border border-border p-3">
                <p className="text-xs text-muted-foreground">{STAT_LABELS[key]}</p>
                <p className="text-lg font-semibold text-primary">
                  {result.offspring[key].min} – {result.offspring[key].max}
                </p>
                <p className="text-xs">期望 {result.offspring[key].expected}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-2">
            <Badge variant="secondary">
              突变率 {(result.mutationChance * 100).toFixed(1)}%
            </Badge>
            <Badge variant="outline">
              正向突变 {(result.benignMutationChance * 100).toFixed(1)}%
            </Badge>
            <Badge variant="destructive">
              恶性突变 {(result.malignantMutationChance * 100).toFixed(1)}%
            </Badge>
            <Badge variant="outline">
              疾病遗传 {(result.diseaseInheritChance * 100).toFixed(1)}%
            </Badge>
          </div>

          {result.warnings.length > 0 && (
            <ul className="space-y-1 text-sm text-amber-400">
              {result.warnings.map((w, i) => (
                <li key={i}>⚠ {w}</li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
