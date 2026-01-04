import { type User, type InsertUser, type NewsletterSubscriber, type InsertNewsletter, type Wallet, type InsertWallet, type VirtualCard, type InsertVirtualCard, users, newsletterSubscribers, wallets, virtualCards } from "@shared/schema";
import { randomBytes } from "crypto";
import { db } from "./db";
import { eq, and } from "drizzle-orm";
import bcrypt from "bcryptjs";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByZkId(zkId: string): Promise<User | undefined>;
  createUser(password: string): Promise<User>;
  verifyPassword(password: string, hash: string): Promise<boolean>;
  getNewsletterByEmail(email: string): Promise<NewsletterSubscriber | undefined>;
  createNewsletterSubscriber(data: InsertNewsletter): Promise<NewsletterSubscriber>;
  getWalletsByUserId(userId: string): Promise<Wallet[]>;
  getWalletByUserIdAndCurrency(userId: string, currency: string): Promise<Wallet | undefined>;
  createWallet(data: InsertWallet): Promise<Wallet>;
  getVirtualCardsByUserId(userId: string): Promise<VirtualCard[]>;
  getVirtualCardById(id: string, userId: string): Promise<VirtualCard | undefined>;
  createVirtualCard(data: InsertVirtualCard): Promise<VirtualCard>;
  updateVirtualCardStatus(id: string, userId: string, status: string): Promise<VirtualCard | undefined>;
  deleteVirtualCard(id: string, userId: string): Promise<boolean>;
}

function generateZkId(): string {
  return `zk_${randomBytes(16).toString("hex")}`;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByZkId(zkId: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.zkId, zkId));
    return user;
  }

  async createUser(password: string): Promise<User> {
    const zkId = generateZkId();
    const hashedPassword = await bcrypt.hash(password, 10);
    
    const [user] = await db.insert(users).values({
      zkId,
      password: hashedPassword,
    }).returning();
    
    return user;
  }

  async verifyPassword(password: string, hash: string): Promise<boolean> {
    return bcrypt.compare(password, hash);
  }

  async getNewsletterByEmail(email: string): Promise<NewsletterSubscriber | undefined> {
    const [subscriber] = await db.select().from(newsletterSubscribers).where(eq(newsletterSubscribers.email, email));
    return subscriber;
  }

  async createNewsletterSubscriber(data: InsertNewsletter): Promise<NewsletterSubscriber> {
    const [subscriber] = await db.insert(newsletterSubscribers).values(data).returning();
    return subscriber;
  }

  async getWalletsByUserId(userId: string): Promise<Wallet[]> {
    return db.select().from(wallets).where(eq(wallets.userId, userId));
  }

  async getWalletByUserIdAndCurrency(userId: string, currency: string): Promise<Wallet | undefined> {
    const [wallet] = await db.select().from(wallets).where(
      and(eq(wallets.userId, userId), eq(wallets.currency, currency))
    );
    return wallet;
  }

  async createWallet(data: InsertWallet): Promise<Wallet> {
    const [wallet] = await db.insert(wallets).values(data).returning();
    return wallet;
  }

  async getVirtualCardsByUserId(userId: string): Promise<VirtualCard[]> {
    return db.select().from(virtualCards).where(eq(virtualCards.userId, userId));
  }

  async getVirtualCardById(id: string, userId: string): Promise<VirtualCard | undefined> {
    const [card] = await db.select().from(virtualCards).where(
      and(eq(virtualCards.id, id), eq(virtualCards.userId, userId))
    );
    return card;
  }

  async createVirtualCard(data: InsertVirtualCard): Promise<VirtualCard> {
    const [card] = await db.insert(virtualCards).values(data).returning();
    return card;
  }

  async updateVirtualCardStatus(id: string, userId: string, status: string): Promise<VirtualCard | undefined> {
    const [card] = await db.update(virtualCards)
      .set({ status })
      .where(and(eq(virtualCards.id, id), eq(virtualCards.userId, userId)))
      .returning();
    return card;
  }

  async deleteVirtualCard(id: string, userId: string): Promise<boolean> {
    const result = await db.delete(virtualCards).where(
      and(eq(virtualCards.id, id), eq(virtualCards.userId, userId))
    ).returning();
    return result.length > 0;
  }
}

export const storage = new DatabaseStorage();
