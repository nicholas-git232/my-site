import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const books = pgTable("books", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  coverColor: text("cover_color").notNull().default("hsl(262, 83%, 58%)"),
  coverTitle: text("cover_title").notNull(),
  coverSubtitle: text("cover_subtitle").default(""),
  coverAuthor: text("cover_author").default(""),
});

export const pages = pgTable("pages", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  bookId: varchar("book_id").notNull().references(() => books.id, { onDelete: "cascade" }),
  pageNumber: integer("page_number").notNull(),
  content: text("content").notNull().default(""),
});

export const insertBookSchema = createInsertSchema(books).omit({
  id: true,
});

export const updateBookSchema = createInsertSchema(books).omit({
  id: true,
}).partial();

export const insertPageSchema = createInsertSchema(pages).omit({
  id: true,
});

export const updatePageSchema = createInsertSchema(pages).omit({
  id: true,
  bookId: true,
}).partial();

export type InsertBook = z.infer<typeof insertBookSchema>;
export type UpdateBook = z.infer<typeof updateBookSchema>;
export type Book = typeof books.$inferSelect;
export type InsertPage = z.infer<typeof insertPageSchema>;
export type UpdatePage = z.infer<typeof updatePageSchema>;
export type Page = typeof pages.$inferSelect;

// Legacy user types (keeping for compatibility)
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
