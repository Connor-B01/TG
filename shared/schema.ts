import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, integer, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

// Collection table for owned records
export const collections = pgTable("collections", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull(),
  albumTitle: text("album_title").notNull(),
  artist: text("artist").notNull(),
  pressing: text("pressing").notNull(),
  score: integer("score"),
  plays: integer("plays").default(0),
  artwork: text("artwork"),
  addedAt: timestamp("added_at").defaultNow(),
});

// Wishlist table for records to analyze
export const wishlists = pgTable("wishlists", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull(),
  albumTitle: text("album_title").notNull(),
  artist: text("artist").notNull(),
  pressing: text("pressing"),
  priority: text("priority").default("medium"), // low, medium, high
  notes: text("notes"),
  artwork: text("artwork"),
  addedAt: timestamp("added_at").defaultNow(),
});

// Comparison table for side-by-side pressing comparisons
export const comparisons = pgTable("comparisons", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull(),
  albumTitle: text("album_title").notNull(),
  artist: text("artist").notNull(),
  pressing1: text("pressing_1").notNull(),
  pressing2: text("pressing_2").notNull(),
  score1: integer("score_1"),
  score2: integer("score_2"),
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertCollectionSchema = createInsertSchema(collections).omit({
  id: true,
  addedAt: true,
});

export const insertWishlistSchema = createInsertSchema(wishlists).omit({
  id: true,
  addedAt: true,
});

export const insertComparisonSchema = createInsertSchema(comparisons).omit({
  id: true,
  createdAt: true,
});

export type InsertCollection = z.infer<typeof insertCollectionSchema>;
export type Collection = typeof collections.$inferSelect;

export type InsertWishlist = z.infer<typeof insertWishlistSchema>;
export type Wishlist = typeof wishlists.$inferSelect;

export type InsertComparison = z.infer<typeof insertComparisonSchema>;
export type Comparison = typeof comparisons.$inferSelect;
