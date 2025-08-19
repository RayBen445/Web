import type { Express } from "express";
import { createServer, type Server } from "http";
import { setupAuth } from "./auth";
import { storage } from "./storage";
import { 
  insertSearchHistorySchema,
  insertBookmarkSchema,
  insertPasswordSchema,
  insertFormSchema,
  insertFormResponseSchema,
  insertNoteSchema
} from "@shared/schema";
import { z } from "zod";

export function registerRoutes(app: Express): Server {
  // Setup authentication routes
  setupAuth(app);

  // Search History Routes
  app.get("/api/search-history", async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    
    try {
      const history = await storage.getSearchHistory(req.user.id);
      res.json(history);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch search history" });
    }
  });

  app.post("/api/search-history", async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    
    try {
      const searchData = insertSearchHistorySchema.parse({
        ...req.body,
        userId: req.user.id
      });
      const history = await storage.addSearchHistory(searchData);
      res.json(history);
    } catch (error) {
      res.status(400).json({ message: "Invalid search history data" });
    }
  });

  app.delete("/api/search-history", async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    
    try {
      await storage.clearSearchHistory(req.user.id);
      res.sendStatus(200);
    } catch (error) {
      res.status(500).json({ message: "Failed to clear search history" });
    }
  });

  // Bookmarks Routes
  app.get("/api/bookmarks", async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    
    try {
      const bookmarks = await storage.getBookmarks(req.user.id);
      res.json(bookmarks);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch bookmarks" });
    }
  });

  app.post("/api/bookmarks", async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    
    try {
      const bookmarkData = insertBookmarkSchema.parse({
        ...req.body,
        userId: req.user.id
      });
      const bookmark = await storage.addBookmark(bookmarkData);
      res.json(bookmark);
    } catch (error) {
      res.status(400).json({ message: "Invalid bookmark data" });
    }
  });

  app.delete("/api/bookmarks/:id", async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    
    try {
      await storage.deleteBookmark(req.params.id, req.user.id);
      res.sendStatus(200);
    } catch (error) {
      res.status(500).json({ message: "Failed to delete bookmark" });
    }
  });

  // Password Manager Routes
  app.get("/api/passwords", async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    
    try {
      const passwords = await storage.getPasswords(req.user.id);
      res.json(passwords);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch passwords" });
    }
  });

  app.post("/api/passwords", async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    
    try {
      const passwordData = insertPasswordSchema.parse({
        ...req.body,
        userId: req.user.id
      });
      const password = await storage.addPassword(passwordData);
      res.json(password);
    } catch (error) {
      res.status(400).json({ message: "Invalid password data" });
    }
  });

  app.put("/api/passwords/:id", async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    
    try {
      const updates = insertPasswordSchema.partial().parse(req.body);
      const password = await storage.updatePassword(req.params.id, req.user.id, updates);
      if (!password) {
        return res.status(404).json({ message: "Password not found" });
      }
      res.json(password);
    } catch (error) {
      res.status(400).json({ message: "Invalid password data" });
    }
  });

  app.delete("/api/passwords/:id", async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    
    try {
      await storage.deletePassword(req.params.id, req.user.id);
      res.sendStatus(200);
    } catch (error) {
      res.status(500).json({ message: "Failed to delete password" });
    }
  });

  // Forms Routes
  app.get("/api/forms", async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    
    try {
      const forms = await storage.getForms(req.user.id);
      res.json(forms);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch forms" });
    }
  });

  app.get("/api/forms/:id", async (req, res) => {
    try {
      const form = await storage.getForm(req.params.id);
      if (!form) {
        return res.status(404).json({ message: "Form not found" });
      }
      
      // Allow public access to public forms
      if (!form.isPublic && (!req.isAuthenticated() || req.user.id !== form.userId)) {
        return res.sendStatus(401);
      }
      
      res.json(form);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch form" });
    }
  });

  app.post("/api/forms", async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    
    try {
      const formData = insertFormSchema.parse({
        ...req.body,
        userId: req.user.id
      });
      const form = await storage.createForm(formData);
      res.json(form);
    } catch (error) {
      res.status(400).json({ message: "Invalid form data" });
    }
  });

  app.put("/api/forms/:id", async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    
    try {
      const updates = insertFormSchema.partial().parse(req.body);
      const form = await storage.updateForm(req.params.id, req.user.id, updates);
      if (!form) {
        return res.status(404).json({ message: "Form not found" });
      }
      res.json(form);
    } catch (error) {
      res.status(400).json({ message: "Invalid form data" });
    }
  });

  app.delete("/api/forms/:id", async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    
    try {
      await storage.deleteForm(req.params.id, req.user.id);
      res.sendStatus(200);
    } catch (error) {
      res.status(500).json({ message: "Failed to delete form" });
    }
  });

  // Form Responses Routes
  app.get("/api/forms/:id/responses", async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    
    try {
      const form = await storage.getForm(req.params.id);
      if (!form || form.userId !== req.user.id) {
        return res.status(404).json({ message: "Form not found" });
      }
      
      const responses = await storage.getFormResponses(req.params.id);
      res.json(responses);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch form responses" });
    }
  });

  app.post("/api/forms/:id/responses", async (req, res) => {
    try {
      const form = await storage.getForm(req.params.id);
      if (!form) {
        return res.status(404).json({ message: "Form not found" });
      }
      
      if (!form.isPublic && (!req.isAuthenticated() || req.user.id !== form.userId)) {
        return res.sendStatus(401);
      }
      
      const responseData = insertFormResponseSchema.parse({
        formId: req.params.id,
        responses: req.body
      });
      const response = await storage.addFormResponse(responseData);
      res.json(response);
    } catch (error) {
      res.status(400).json({ message: "Invalid response data" });
    }
  });

  // Notes Routes
  app.get("/api/notes", async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    
    try {
      const notes = await storage.getNotes(req.user.id);
      res.json(notes);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch notes" });
    }
  });

  app.get("/api/notes/:id", async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    
    try {
      const note = await storage.getNote(req.params.id, req.user.id);
      if (!note) {
        return res.status(404).json({ message: "Note not found" });
      }
      res.json(note);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch note" });
    }
  });

  app.post("/api/notes", async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    
    try {
      const noteData = insertNoteSchema.parse({
        ...req.body,
        userId: req.user.id
      });
      const note = await storage.createNote(noteData);
      res.json(note);
    } catch (error) {
      res.status(400).json({ message: "Invalid note data" });
    }
  });

  app.put("/api/notes/:id", async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    
    try {
      const updates = insertNoteSchema.partial().parse(req.body);
      const note = await storage.updateNote(req.params.id, req.user.id, updates);
      if (!note) {
        return res.status(404).json({ message: "Note not found" });
      }
      res.json(note);
    } catch (error) {
      res.status(400).json({ message: "Invalid note data" });
    }
  });

  app.delete("/api/notes/:id", async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    
    try {
      await storage.deleteNote(req.params.id, req.user.id);
      res.sendStatus(200);
    } catch (error) {
      res.status(500).json({ message: "Failed to delete note" });
    }
  });

  // Files Routes
  app.get("/api/files", async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    
    try {
      const folder = req.query.folder as string;
      const files = await storage.getFiles(req.user.id, folder);
      res.json(files);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch files" });
    }
  });

  // External API proxy for search
  app.get("/api/search", async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    
    try {
      const { q } = req.query;
      if (!q) {
        return res.status(400).json({ message: "Query parameter required" });
      }

      // Use Google Custom Search API if available
      const apiKey = process.env.GOOGLE_API_KEY;
      const searchEngineId = process.env.GOOGLE_SEARCH_ENGINE_ID;
      
      if (apiKey && searchEngineId) {
        const searchUrl = `https://www.googleapis.com/customsearch/v1?key=${apiKey}&cx=${searchEngineId}&q=${encodeURIComponent(q as string)}`;
        const response = await fetch(searchUrl);
        const data = await response.json();
        
        // Save search to history
        await storage.addSearchHistory({
          userId: req.user.id,
          query: q as string,
          results: data
        });
        
        res.json(data);
      } else {
        // Fallback to mock search results with proper structure
        const mockResults = {
          items: [
            {
              title: `Search results for "${q}"`,
              link: "#",
              snippet: "Search functionality requires Google Custom Search API configuration."
            }
          ]
        };
        
        await storage.addSearchHistory({
          userId: req.user.id,
          query: q as string,
          results: mockResults
        });
        
        res.json(mockResults);
      }
    } catch (error) {
      res.status(500).json({ message: "Search failed" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
