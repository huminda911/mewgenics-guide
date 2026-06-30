# Mewgenics 攻略站 V2.0

国内首个系统化 [Mewgenics](https://store.steampowered.com/) 中文攻略站 — 繁育遗传、13 职业图鉴、全 Boss 打法、道具数据库与 4 款交互工具。

> 非官方玩家自制攻略站，与游戏开发商无关联。

## 功能

- **内容模块**：新手入门、繁育遗传、职业图鉴、关卡 Boss、道具装备、进阶流派、缺陷疾病、隐藏彩蛋、版本更新
- **交互工具**：繁育计算器、缺陷查询器、套装模拟器、Boss 弱点检索
- **进度追踪**：LocalStorage 本地保存（预留 Supabase 云同步）
- **全局搜索**：Fuse.js 全站检索
- **SEO**：静态预渲染、sitemap、JSON-LD、Open Graph

## 快速开始

```bash
cd mewgenics-guide
npm install
npm run dev
```

访问 http://localhost:3000

## 导入内容

### Markdown 攻略

将 `.md` 文件放入 `content/{module}/`，需含 frontmatter：

```yaml
---
title: "文章标题"
slug: url-slug
module: beginner
description: "摘要"
tags: [标签]
keywords: [SEO关键词]
publishedAt: 2026-06-28
relatedClasses: [fighter]
relatedBosses: []
---
```

### 结构化数据

编辑 `data/seed/` 下的 JSON：

- `classes.json` — 职业
- `bosses.json` — Boss
- `items.json` — 道具
- `sets.json` — 套装
- `defects.json` — 缺陷/疾病

### 同步到 PostgreSQL（可选）

```bash
cp .env.example .env.local
# 填入 DATABASE_URL（Supabase/Neon）
npm run import
```

无数据库时，站点直接从 JSON 读取，可正常构建运行。

## 繁育公式

编辑 `data/breeding-formulas.json` 更新计算器常数，无需改 UI 代码。

## 部署

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

环境变量见 `.env.example`。

## 技术栈

Next.js 15 · TypeScript · Tailwind CSS · shadcn/ui · Drizzle ORM · Fuse.js · Vercel
