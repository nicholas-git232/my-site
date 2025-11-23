import {
  type User,
  type InsertUser,
  type Book,
  type InsertBook,
  type UpdateBook,
  type Page,
  type InsertPage,
  type UpdatePage,
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // User methods
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // Book methods
  getBooks(): Promise<Book[]>;
  getBook(id: string): Promise<Book | undefined>;
  createBook(book: InsertBook): Promise<Book>;
  updateBook(id: string, book: UpdateBook): Promise<Book | undefined>;
  deleteBook(id: string): Promise<boolean>;

  // Page methods
  getPagesByBookId(bookId: string): Promise<Page[]>;
  getPage(id: string): Promise<Page | undefined>;
  createPage(page: InsertPage): Promise<Page>;
  updatePage(id: string, page: UpdatePage): Promise<Page | undefined>;
  deletePage(id: string): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private books: Map<string, Book>;
  private pages: Map<string, Page>;

  constructor() {
    this.users = new Map();
    this.books = new Map();
    this.pages = new Map();
  }

  // User methods
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  // Book methods
  async getBooks(): Promise<Book[]> {
    return Array.from(this.books.values());
  }

  async getBook(id: string): Promise<Book | undefined> {
    return this.books.get(id);
  }

  async createBook(insertBook: InsertBook): Promise<Book> {
    const id = randomUUID();
    const book: Book = {
      id,
      title: insertBook.title,
      coverColor: insertBook.coverColor || "hsl(262, 83%, 58%)",
      coverTitle: insertBook.coverTitle,
      coverSubtitle: insertBook.coverSubtitle || "",
      coverAuthor: insertBook.coverAuthor || "",
    };
    this.books.set(id, book);
    return book;
  }

  async updateBook(id: string, updateBook: UpdateBook): Promise<Book | undefined> {
    const book = this.books.get(id);
    if (!book) return undefined;

    const updatedBook: Book = {
      ...book,
      ...updateBook,
    };
    this.books.set(id, updatedBook);
    return updatedBook;
  }

  async deleteBook(id: string): Promise<boolean> {
    const deleted = this.books.delete(id);
    if (deleted) {
      const pagesToDelete = Array.from(this.pages.values())
        .filter((page) => page.bookId === id)
        .map((page) => page.id);
      pagesToDelete.forEach((pageId) => this.pages.delete(pageId));
    }
    return deleted;
  }

  // Page methods
  async getPagesByBookId(bookId: string): Promise<Page[]> {
    return Array.from(this.pages.values())
      .filter((page) => page.bookId === bookId)
      .sort((a, b) => a.pageNumber - b.pageNumber);
  }

  async getPage(id: string): Promise<Page | undefined> {
    return this.pages.get(id);
  }

  async createPage(insertPage: InsertPage): Promise<Page> {
    const id = randomUUID();
    const page: Page = {
      id,
      bookId: insertPage.bookId,
      pageNumber: insertPage.pageNumber,
      content: insertPage.content || "",
    };
    this.pages.set(id, page);
    return page;
  }

  async updatePage(id: string, updatePage: UpdatePage): Promise<Page | undefined> {
    const page = this.pages.get(id);
    if (!page) return undefined;

    const updatedPage: Page = {
      ...page,
      ...updatePage,
    };
    this.pages.set(id, updatedPage);
    return updatedPage;
  }

  async deletePage(id: string): Promise<boolean> {
    return this.pages.delete(id);
  }
}

export const storage = new MemStorage();
