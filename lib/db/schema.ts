import {
  pgTable,
  text,
  serial,
  integer,
  real,
  jsonb,
  timestamp,
} from "drizzle-orm/pg-core";

export const classes = pgTable("classes", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  nameZh: text("name_zh").notNull(),
  nameEn: text("name_en").notNull(),
  type: text("type").notNull(),
  unlockCondition: text("unlock_condition").notNull(),
  tierRating: text("tier_rating").notNull(),
  description: text("description").notNull(),
  data: jsonb("data").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const bosses = pgTable("bosses", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  nameZh: text("name_zh").notNull(),
  nameEn: text("name_en").notNull(),
  area: text("area").notNull(),
  act: integer("act").notNull(),
  isHidden: integer("is_hidden").default(0),
  data: jsonb("data").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const items = pgTable("items", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  nameZh: text("name_zh").notNull(),
  nameEn: text("name_en").notNull(),
  type: text("type").notNull(),
  rarity: text("rarity").notNull(),
  setSlug: text("set_slug"),
  description: text("description").notNull(),
  data: jsonb("data").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const itemSets = pgTable("item_sets", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  nameZh: text("name_zh").notNull(),
  nameEn: text("name_en").notNull(),
  piecesRequired: integer("pieces_required").notNull(),
  data: jsonb("data").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const defects = pgTable("defects", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  nameZh: text("name_zh").notNull(),
  nameEn: text("name_en").notNull(),
  type: text("type").notNull(),
  inheritChance: real("inherit_chance").notNull(),
  description: text("description").notNull(),
  data: jsonb("data").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const articles = pgTable("articles", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull(),
  module: text("module").notNull(),
  title: text("title").notNull(),
  description: text("description"),
  keywords: jsonb("keywords"),
  tags: jsonb("tags"),
  relatedClasses: jsonb("related_classes"),
  relatedBosses: jsonb("related_bosses"),
  publishedAt: text("published_at"),
  updatedAt: text("updated_at"),
  content: text("content").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const userProgress = pgTable("user_progress", {
  id: serial("id").primaryKey(),
  userId: text("user_id").notNull().unique(),
  unlockedClasses: jsonb("unlocked_classes").notNull(),
  clearedAreas: jsonb("cleared_areas").notNull(),
  defeatedBosses: jsonb("defeated_bosses").notNull(),
  updatedAt: timestamp("updated_at").defaultNow(),
});
