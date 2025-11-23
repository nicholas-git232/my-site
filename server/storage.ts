import {
  type User,
  type UpsertUser,
  type Book,
  type InsertBook,
  type UpdateBook,
  type Page,
  type InsertPage,
  type UpdatePage,
  type Share,
  users,
  books,
  pages,
  shares,
} from "@shared/schema";
import { db } from "./db";
import { eq, and } from "drizzle-orm";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  getBooks(userId: string): Promise<Book[]>;
  getBook(id: string, userId?: string): Promise<Book | undefined>;
  createBook(book: InsertBook, userId: string): Promise<Book>;
  updateBook(id: string, book: UpdateBook): Promise<Book | undefined>;
  deleteBook(id: string): Promise<boolean>;
  getPagesByBookId(bookId: string): Promise<Page[]>;
  getPage(id: string): Promise<Page | undefined>;
  createPage(page: InsertPage): Promise<Page>;
  updatePage(id: string, page: UpdatePage): Promise<Page | undefined>;
  deletePage(id: string): Promise<boolean>;
  createShare(bookId: string, userId: string): Promise<Share>;
  getShareByToken(token: string): Promise<Share | undefined>;
  deleteShare(bookId: string): Promise<boolean>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData as typeof users.$inferInsert)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          email: userData.email,
          firstName: userData.firstName,
          lastName: userData.lastName,
          profileImageUrl: userData.profileImageUrl,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  async getBooks(userId: string): Promise<Book[]> {
    return db.select().from(books).where(eq(books.userId, userId));
  }

  async getBook(id: string, userId?: string): Promise<Book | undefined> {
    const query = userId
      ? db.select().from(books).where(and(eq(books.id, id), eq(books.userId, userId)))
      : db.select().from(books).where(eq(books.id, id));
    const [book] = await query;
    return book;
  }

  async createBook(book: InsertBook, userId: string): Promise<Book> {
    const [newBook] = await db
      .insert(books)
      .values({ ...book, userId })
      .returning();
    return newBook;
  }

  async updateBook(id: string, book: UpdateBook): Promise<Book | undefined> {
    const [updated] = await db
      .update(books)
      .set(book)
      .where(eq(books.id, id))
      .returning();
    return updated;
  }

  async deleteBook(id: string): Promise<boolean> {
    const result = await db.delete(books).where(eq(books.id, id));
    return (result.rowCount ?? 0) > 0;
  }

  async getPagesByBookId(bookId: string): Promise<Page[]> {
    return db.select().from(pages).where(eq(pages.bookId, bookId)).orderBy(pages.pageNumber);
  }

  async getPage(id: string): Promise<Page | undefined> {
    const [page] = await db.select().from(pages).where(eq(pages.id, id));
    return page;
  }

  async createPage(page: InsertPage): Promise<Page> {
    const [newPage] = await db.insert(pages).values(page).returning();
    return newPage;
  }

  async updatePage(id: string, page: UpdatePage): Promise<Page | undefined> {
    const [updated] = await db
      .update(pages)
      .set(page)
      .where(eq(pages.id, id))
      .returning();
    return updated;
  }

  async deletePage(id: string): Promise<boolean> {
    const result = await db.delete(pages).where(eq(pages.id, id));
    return (result.rowCount ?? 0) > 0;
  }

  async createShare(bookId: string, userId: string): Promise<Share> {
    const [share] = await db
      .insert(shares)
      .values({
        bookId,
        sharedBy: userId,
        shareToken: randomUUID(),
      })
      .returning();
    return share;
  }

  async getShareByToken(token: string): Promise<Share | undefined> {
    const [share] = await db.select().from(shares).where(eq(shares.shareToken, token));
    return share;
  }

  async deleteShare(bookId: string): Promise<boolean> {
    const result = await db.delete(shares).where(eq(shares.bookId, bookId));
    return (result.rowCount ?? 0) > 0;
  }
}

export const storage = new DatabaseStorage();
