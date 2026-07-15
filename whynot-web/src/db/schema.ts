import { sql } from "drizzle-orm";
import {
  boolean,
  integer,
  pgEnum,
  pgTable,
  serial,
  text,
  timestamp,
} from "drizzle-orm/pg-core";

export const mediaKindEnum = pgEnum("media_kind", ["video", "podcast"]);
export const merchStatusEnum = pgEnum("merch_status", ["concept", "soon", "live"]);
export const subscriberSourceEnum = pgEnum("subscriber_source", [
  "newsletter",
  "merch",
  "studio",
]);

const lifecycleColumns = {
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
};

export const posts = pgTable("posts", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  slug: text("slug").notNull().unique(),
  excerpt: text("excerpt").notNull().default(""),
  body: text("body").notNull().default(""),
  coverImage: text("cover_image").notNull().default(""),
  tags: text("tags").array().notNull().default(sql`ARRAY[]::text[]`),
  featured: boolean("featured").notNull().default(false),
  published: boolean("published").notNull().default(false),
  publishedAt: timestamp("published_at", { withTimezone: true }).notNull().defaultNow(),
  ...lifecycleColumns,
});

export const mediaItems = pgTable("media_items", {
  id: serial("id").primaryKey(),
  publicId: text("public_id").notNull().unique(),
  kind: mediaKindEnum("kind").notNull().default("video"),
  title: text("title").notNull(),
  description: text("description").notNull().default(""),
  embedUrl: text("embed_url").notNull().default(""),
  thumbnail: text("thumbnail").notNull().default(""),
  platform: text("platform").notNull().default("YouTube"),
  duration: text("duration").notNull().default(""),
  tags: text("tags").array().notNull().default(sql`ARRAY[]::text[]`),
  episode: integer("episode").notNull().default(1),
  featured: boolean("featured").notNull().default(false),
  published: boolean("published").notNull().default(false),
  publishedAt: timestamp("published_at", { withTimezone: true }).notNull().defaultNow(),
  ...lifecycleColumns,
});

export const merchDrops = pgTable("merch_drops", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  slug: text("slug").notNull().unique(),
  description: text("description").notNull().default(""),
  image: text("image").notNull().default(""),
  status: merchStatusEnum("status").notNull().default("concept"),
  price: text("price").notNull().default(""),
  buyUrl: text("buy_url").notNull().default(""),
  tags: text("tags").array().notNull().default(sql`ARRAY[]::text[]`),
  displayOrder: integer("display_order").notNull().default(0),
  published: boolean("published").notNull().default(false),
  ...lifecycleColumns,
});

export const projects = pgTable("projects", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  slug: text("slug").notNull().unique(),
  problem: text("problem").notNull().default(""),
  outcome: text("outcome").notNull().default(""),
  body: text("body").notNull().default(""),
  image: text("image").notNull().default(""),
  externalUrl: text("external_url").notNull().default(""),
  tags: text("tags").array().notNull().default(sql`ARRAY[]::text[]`),
  featured: boolean("featured").notNull().default(false),
  published: boolean("published").notNull().default(false),
  publishedAt: timestamp("published_at", { withTimezone: true }).notNull().defaultNow(),
  ...lifecycleColumns,
});

export const subscribers = pgTable("subscribers", {
  id: serial("id").primaryKey(),
  email: text("email").notNull().unique(),
  source: subscriberSourceEnum("source").notNull().default("newsletter"),
  interests: text("interests").array().notNull().default(sql`ARRAY[]::text[]`),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});
