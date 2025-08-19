import { 
  users, 
  searchHistory, 
  bookmarks, 
  passwords, 
  forms, 
  formResponses, 
  notes, 
  files,
  type User, 
  type InsertUser,
  type SearchHistory,
  type InsertSearchHistory,
  type Bookmark,
  type InsertBookmark,
  type Password,
  type InsertPassword,
  type Form,
  type InsertForm,
  type FormResponse,
  type InsertFormResponse,
  type Note,
  type InsertNote,
  type File,
  type InsertFile
} from "@shared/schema";
import { db } from "./db";
import { eq, desc, and } from "drizzle-orm";
import session from "express-session";
import connectPg from "connect-pg-simple";
import { pool } from "./db";

const PostgresSessionStore = connectPg(session);

export interface IStorage {
  // User methods
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: string, updates: Partial<InsertUser>): Promise<User | undefined>;

  // Search history methods
  getSearchHistory(userId: string): Promise<SearchHistory[]>;
  addSearchHistory(searchHistory: InsertSearchHistory): Promise<SearchHistory>;
  clearSearchHistory(userId: string): Promise<void>;

  // Bookmark methods
  getBookmarks(userId: string): Promise<Bookmark[]>;
  addBookmark(bookmark: InsertBookmark): Promise<Bookmark>;
  deleteBookmark(id: string, userId: string): Promise<void>;

  // Password methods
  getPasswords(userId: string): Promise<Password[]>;
  addPassword(password: InsertPassword): Promise<Password>;
  updatePassword(id: string, userId: string, updates: Partial<InsertPassword>): Promise<Password | undefined>;
  deletePassword(id: string, userId: string): Promise<void>;

  // Form methods
  getForms(userId: string): Promise<Form[]>;
  getForm(id: string): Promise<Form | undefined>;
  createForm(form: InsertForm): Promise<Form>;
  updateForm(id: string, userId: string, updates: Partial<InsertForm>): Promise<Form | undefined>;
  deleteForm(id: string, userId: string): Promise<void>;
  
  // Form response methods
  getFormResponses(formId: string): Promise<FormResponse[]>;
  addFormResponse(response: InsertFormResponse): Promise<FormResponse>;

  // Note methods
  getNotes(userId: string): Promise<Note[]>;
  getNote(id: string, userId: string): Promise<Note | undefined>;
  createNote(note: InsertNote): Promise<Note>;
  updateNote(id: string, userId: string, updates: Partial<InsertNote>): Promise<Note | undefined>;
  deleteNote(id: string, userId: string): Promise<void>;

  // File methods
  getFiles(userId: string, folder?: string): Promise<File[]>;
  getFile(id: string, userId: string): Promise<File | undefined>;
  createFile(file: InsertFile): Promise<File>;
  deleteFile(id: string, userId: string): Promise<void>;

  sessionStore: session.Store;
}

export class DatabaseStorage implements IStorage {
  sessionStore: session.Store;

  constructor() {
    this.sessionStore = new PostgresSessionStore({ 
      pool, 
      createTableIfMissing: true 
    });
  }

  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.email, email));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(insertUser)
      .returning();
    return user;
  }

  async updateUser(id: string, updates: Partial<InsertUser>): Promise<User | undefined> {
    const [user] = await db
      .update(users)
      .set(updates)
      .where(eq(users.id, id))
      .returning();
    return user || undefined;
  }

  async getSearchHistory(userId: string): Promise<SearchHistory[]> {
    return await db
      .select()
      .from(searchHistory)
      .where(eq(searchHistory.userId, userId))
      .orderBy(desc(searchHistory.timestamp));
  }

  async addSearchHistory(search: InsertSearchHistory): Promise<SearchHistory> {
    const [result] = await db
      .insert(searchHistory)
      .values(search)
      .returning();
    return result;
  }

  async clearSearchHistory(userId: string): Promise<void> {
    await db
      .delete(searchHistory)
      .where(eq(searchHistory.userId, userId));
  }

  async getBookmarks(userId: string): Promise<Bookmark[]> {
    return await db
      .select()
      .from(bookmarks)
      .where(eq(bookmarks.userId, userId))
      .orderBy(desc(bookmarks.createdAt));
  }

  async addBookmark(bookmark: InsertBookmark): Promise<Bookmark> {
    const [result] = await db
      .insert(bookmarks)
      .values(bookmark)
      .returning();
    return result;
  }

  async deleteBookmark(id: string, userId: string): Promise<void> {
    await db
      .delete(bookmarks)
      .where(and(eq(bookmarks.id, id), eq(bookmarks.userId, userId)));
  }

  async getPasswords(userId: string): Promise<Password[]> {
    return await db
      .select()
      .from(passwords)
      .where(eq(passwords.userId, userId))
      .orderBy(desc(passwords.createdAt));
  }

  async addPassword(password: InsertPassword): Promise<Password> {
    const [result] = await db
      .insert(passwords)
      .values(password)
      .returning();
    return result;
  }

  async updatePassword(id: string, userId: string, updates: Partial<InsertPassword>): Promise<Password | undefined> {
    const [result] = await db
      .update(passwords)
      .set(updates)
      .where(and(eq(passwords.id, id), eq(passwords.userId, userId)))
      .returning();
    return result || undefined;
  }

  async deletePassword(id: string, userId: string): Promise<void> {
    await db
      .delete(passwords)
      .where(and(eq(passwords.id, id), eq(passwords.userId, userId)));
  }

  async getForms(userId: string): Promise<Form[]> {
    return await db
      .select()
      .from(forms)
      .where(eq(forms.userId, userId))
      .orderBy(desc(forms.createdAt));
  }

  async getForm(id: string): Promise<Form | undefined> {
    const [form] = await db
      .select()
      .from(forms)
      .where(eq(forms.id, id));
    return form || undefined;
  }

  async createForm(form: InsertForm): Promise<Form> {
    const [result] = await db
      .insert(forms)
      .values(form)
      .returning();
    return result;
  }

  async updateForm(id: string, userId: string, updates: Partial<InsertForm>): Promise<Form | undefined> {
    const [result] = await db
      .update(forms)
      .set(updates)
      .where(and(eq(forms.id, id), eq(forms.userId, userId)))
      .returning();
    return result || undefined;
  }

  async deleteForm(id: string, userId: string): Promise<void> {
    await db
      .delete(forms)
      .where(and(eq(forms.id, id), eq(forms.userId, userId)));
  }

  async getFormResponses(formId: string): Promise<FormResponse[]> {
    return await db
      .select()
      .from(formResponses)
      .where(eq(formResponses.formId, formId))
      .orderBy(desc(formResponses.submittedAt));
  }

  async addFormResponse(response: InsertFormResponse): Promise<FormResponse> {
    const [result] = await db
      .insert(formResponses)
      .values(response)
      .returning();
    return result;
  }

  async getNotes(userId: string): Promise<Note[]> {
    return await db
      .select()
      .from(notes)
      .where(eq(notes.userId, userId))
      .orderBy(desc(notes.updatedAt));
  }

  async getNote(id: string, userId: string): Promise<Note | undefined> {
    const [note] = await db
      .select()
      .from(notes)
      .where(and(eq(notes.id, id), eq(notes.userId, userId)));
    return note || undefined;
  }

  async createNote(note: InsertNote): Promise<Note> {
    const [result] = await db
      .insert(notes)
      .values(note)
      .returning();
    return result;
  }

  async updateNote(id: string, userId: string, updates: Partial<InsertNote>): Promise<Note | undefined> {
    const [result] = await db
      .update(notes)
      .set({ ...updates, updatedAt: new Date() })
      .where(and(eq(notes.id, id), eq(notes.userId, userId)))
      .returning();
    return result || undefined;
  }

  async deleteNote(id: string, userId: string): Promise<void> {
    await db
      .delete(notes)
      .where(and(eq(notes.id, id), eq(notes.userId, userId)));
  }

  async getFiles(userId: string, folder?: string): Promise<File[]> {
    if (folder) {
      return await db
        .select()
        .from(files)
        .where(and(eq(files.userId, userId), eq(files.folder, folder)))
        .orderBy(desc(files.uploadedAt));
    }
    
    return await db
      .select()
      .from(files)
      .where(eq(files.userId, userId))
      .orderBy(desc(files.uploadedAt));
  }

  async getFile(id: string, userId: string): Promise<File | undefined> {
    const [file] = await db
      .select()
      .from(files)
      .where(and(eq(files.id, id), eq(files.userId, userId)));
    return file || undefined;
  }

  async createFile(file: InsertFile): Promise<File> {
    const [result] = await db
      .insert(files)
      .values(file)
      .returning();
    return result;
  }

  async deleteFile(id: string, userId: string): Promise<void> {
    await db
      .delete(files)
      .where(and(eq(files.id, id), eq(files.userId, userId)));
  }
}

export const storage = new DatabaseStorage();
