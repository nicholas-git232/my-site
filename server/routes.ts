import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth, isAuthenticated } from "./replitAuth";
import { insertBookSchema, updateBookSchema, insertPageSchema, updatePageSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  await setupAuth(app);

  app.get("/api/auth/user", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      res.json(user);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  app.get("/api/books", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const books = await storage.getBooks(userId);
      res.json(books);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch books" });
    }
  });

  app.get("/api/books/:id", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const book = await storage.getBook(req.params.id, userId);
      if (!book) {
        return res.status(404).json({ error: "Book not found" });
      }
      res.json(book);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch book" });
    }
  });

  app.post("/api/books", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const validatedData = insertBookSchema.parse(req.body);
      const book = await storage.createBook(validatedData, userId);

      await storage.createPage({
        bookId: book.id,
        pageNumber: 1,
        content: "",
      });

      res.status(201).json(book);
    } catch (error) {
      res.status(400).json({ error: "Invalid book data" });
    }
  });

  app.patch("/api/books/:id", isAuthenticated, async (req: any, res) => {
    try {
      const validatedData = updateBookSchema.parse(req.body);
      const book = await storage.updateBook(req.params.id, validatedData);
      if (!book) {
        return res.status(404).json({ error: "Book not found" });
      }
      res.json(book);
    } catch (error) {
      res.status(400).json({ error: "Invalid book data" });
    }
  });

  app.delete("/api/books/:id", isAuthenticated, async (req, res) => {
    try {
      const deleted = await storage.deleteBook(req.params.id);
      if (!deleted) {
        return res.status(404).json({ error: "Book not found" });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: "Failed to delete book" });
    }
  });

  app.get("/api/books/:bookId/pages", isAuthenticated, async (req, res) => {
    try {
      const pages = await storage.getPagesByBookId(req.params.bookId);
      res.json(pages);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch pages" });
    }
  });

  app.get("/api/pages/:id", isAuthenticated, async (req, res) => {
    try {
      const page = await storage.getPage(req.params.id);
      if (!page) {
        return res.status(404).json({ error: "Page not found" });
      }
      res.json(page);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch page" });
    }
  });

  app.post("/api/pages", isAuthenticated, async (req, res) => {
    try {
      const validatedData = insertPageSchema.parse(req.body);
      const page = await storage.createPage(validatedData);
      res.status(201).json(page);
    } catch (error) {
      res.status(400).json({ error: "Invalid page data" });
    }
  });

  app.patch("/api/pages/:id", isAuthenticated, async (req, res) => {
    try {
      const validatedData = updatePageSchema.parse(req.body);
      const page = await storage.updatePage(req.params.id, validatedData);
      if (!page) {
        return res.status(404).json({ error: "Page not found" });
      }
      res.json(page);
    } catch (error) {
      res.status(400).json({ error: "Invalid page data" });
    }
  });

  app.delete("/api/pages/:id", isAuthenticated, async (req, res) => {
    try {
      const page = await storage.getPage(req.params.id);
      if (!page) {
        return res.status(404).json({ error: "Page not found" });
      }

      const deleted = await storage.deletePage(req.params.id);
      if (!deleted) {
        return res.status(404).json({ error: "Page not found" });
      }

      const remainingPages = await storage.getPagesByBookId(page.bookId);
      for (let i = 0; i < remainingPages.length; i++) {
        if (remainingPages[i].pageNumber !== i + 1) {
          await storage.updatePage(remainingPages[i].id, { pageNumber: i + 1 });
        }
      }

      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: "Failed to delete page" });
    }
  });

  app.post("/api/books/:id/share", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const bookId = req.params.id;
      
      const book = await storage.getBook(bookId, userId);
      if (!book) {
        return res.status(404).json({ error: "Book not found" });
      }

      const share = await storage.createShare(bookId, userId);
      res.status(201).json({ shareToken: share.shareToken });
    } catch (error) {
      res.status(500).json({ error: "Failed to create share" });
    }
  });

  app.get("/api/share/:token", async (req, res) => {
    try {
      const share = await storage.getShareByToken(req.params.token);
      if (!share) {
        return res.status(404).json({ error: "Share not found" });
      }
      res.json(share);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch share" });
    }
  });

  app.delete("/api/books/:id/share", isAuthenticated, async (req, res) => {
    try {
      const deleted = await storage.deleteShare(req.params.id);
      if (!deleted) {
        return res.status(404).json({ error: "Share not found" });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: "Failed to delete share" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
