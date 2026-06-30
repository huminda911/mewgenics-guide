"use client";

import { useSearchParams } from "next/navigation";
import { useMemo } from "react";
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
import { lookupDefect, getDefects } from "@/lib/calculators/defect-lookup";
import { useState } from "react";

export function DefectLookupTool() {
  const searchParams = useSearchParams();
  const initial = searchParams.get("defect") ?? "";
  const [slug, setSlug] = useState(initial || getDefects()[0]?.slug || "");
  const defects = getDefects();
  const result = useMemo(() => lookupDefect(slug), [slug]);

  const assessmentLabel = {
    positive: "偏正面",
    mixed: "正负混合",
    negative: "偏负面",
  };

  const assessmentVariant = {
    positive: "default" as const,
    mixed: "secondary" as const,
    negative: "destructive" as const,
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-4">
        <Select value={slug} onValueChange={setSlug}>
          <SelectTrigger className="w-64">
            <SelectValue placeholder="选择缺陷/疾病" />
          </SelectTrigger>
          <SelectContent>
            {defects.map((d) => (
              <SelectItem key={d.slug} value={d.slug}>
                {d.nameZh} ({d.nameEn})
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {result && (
        <div className="grid gap-4 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <CardTitle>{result.defect.nameZh}</CardTitle>
                <Badge variant={assessmentVariant[result.netAssessment]}>
                  {assessmentLabel[result.netAssessment]}
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground">{result.defect.description}</p>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm">
                遗传概率：<strong>{result.inheritPercent}</strong> · 类型：{result.defect.type}
              </p>
            </CardContent>
          </Card>

          <div className="space-y-4">
            <Card className="border-destructive/30">
              <CardHeader>
                <CardTitle className="text-base text-destructive">负面效果</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="list-inside list-disc space-y-1 text-sm">
                  {result.defect.negativeEffects.map((e, i) => (
                    <li key={i}>{e}</li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card className="border-primary/30">
              <CardHeader>
                <CardTitle className="text-base text-primary">战斗增益</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="list-inside list-disc space-y-1 text-sm">
                  {result.defect.positiveEffects.map((e, i) => (
                    <li key={i}>{e}</li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>

          {result.defect.recommendedBuilds.length > 0 && (
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="text-base">推荐流派</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-wrap gap-2">
                {result.defect.recommendedBuilds.map((b) => (
                  <Badge key={b} variant="outline">{b}</Badge>
                ))}
              </CardContent>
            </Card>
          )}
        </div>
      )}

      <p className="text-sm text-muted-foreground">
        完整图鉴见 <Link href="/defects" className="text-primary hover:underline">缺陷疾病图鉴</Link>
      </p>
    </div>
  );
}
