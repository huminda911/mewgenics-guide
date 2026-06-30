"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { getClasses } from "@/lib/data";
import {
  loadProgress,
  saveProgress,
  calculateCompletion,
  ALL_AREAS,
  ALL_BOSSES,
  type ProgressState,
} from "@/lib/progress";

export function ProgressTrackerTool() {
  const [progress, setProgress] = useState<ProgressState>({
    unlockedClasses: [],
    clearedAreas: [],
    defeatedBosses: [],
  });
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setProgress(loadProgress());
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) saveProgress(progress);
  }, [progress, loaded]);

  const completion = calculateCompletion(progress);
  const classes = getClasses();

  function toggle(list: keyof ProgressState, id: string) {
    setProgress((prev) => {
      const arr = prev[list];
      const next = arr.includes(id) ? arr.filter((x) => x !== id) : [...arr, id];
      return { ...prev, [list]: next };
    });
  }

  function reset() {
    if (confirm("确定重置所有进度？")) {
      setProgress({ unlockedClasses: [], clearedAreas: [], defeatedBosses: [] });
    }
  }

  return (
    <div className="space-y-6">
      <Card className="border-primary/30">
        <CardHeader>
          <CardTitle>总完成度</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4">
            <div className="relative flex h-24 w-24 items-center justify-center rounded-full border-4 border-primary/30">
              <span className="text-2xl font-bold text-primary">{completion.percent}%</span>
            </div>
            <div className="flex-1 space-y-2">
              <div>
                <div className="flex justify-between text-sm">
                  <span>职业</span><span>{completion.classes}%</span>
                </div>
                <Progress value={completion.classes} className="mt-1" />
              </div>
              <div>
                <div className="flex justify-between text-sm">
                  <span>区域</span><span>{completion.areas}%</span>
                </div>
                <Progress value={completion.areas} className="mt-1" />
              </div>
              <div>
                <div className="flex justify-between text-sm">
                  <span>Boss</span><span>{completion.bosses}%</span>
                </div>
                <Progress value={completion.bosses} className="mt-1" />
              </div>
            </div>
          </div>
          <p className="mt-4 text-xs text-muted-foreground">
            数据保存在浏览器 LocalStorage，清除缓存会丢失。云端同步预留 Supabase 接口。
          </p>
        </CardContent>
      </Card>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">已解锁职业</CardTitle>
          </CardHeader>
          <CardContent className="max-h-64 space-y-2 overflow-y-auto">
            {classes.map((c) => (
              <label key={c.slug} className="flex items-center gap-2 text-sm">
                <Checkbox
                  checked={progress.unlockedClasses.includes(c.slug)}
                  onCheckedChange={() => toggle("unlockedClasses", c.slug)}
                />
                {c.nameZh}
              </label>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">通关区域</CardTitle>
          </CardHeader>
          <CardContent className="max-h-64 space-y-2 overflow-y-auto">
            {ALL_AREAS.map((area) => (
              <label key={area} className="flex items-center gap-2 text-sm">
                <Checkbox
                  checked={progress.clearedAreas.includes(area)}
                  onCheckedChange={() => toggle("clearedAreas", area)}
                />
                {area}
              </label>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">击败 Boss</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {ALL_BOSSES.map((slug) => (
              <label key={slug} className="flex items-center gap-2 text-sm">
                <Checkbox
                  checked={progress.defeatedBosses.includes(slug)}
                  onCheckedChange={() => toggle("defeatedBosses", slug)}
                />
                {slug}
              </label>
            ))}
          </CardContent>
        </Card>
      </div>

      <Button variant="outline" onClick={reset}>
        重置进度
      </Button>
    </div>
  );
}
