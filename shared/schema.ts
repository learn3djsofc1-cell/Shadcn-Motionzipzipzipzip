import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  zkId: varchar("zk_id", { length: 64 }).notNull().unique(),
  password: text("password").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  password: true,
});

export const signupSchema = z.object({
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export const loginSchema = z.object({
  zkId: z.string().min(1, "ZK ID is required"),
  password: z.string().min(1, "Password is required"),
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export const newsletterSubscribers = pgTable("newsletter_subscribers", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: text("email").notNull().unique(),
  subscribedAt: timestamp("subscribed_at").defaultNow(),
});

export const insertNewsletterSchema = createInsertSchema(newsletterSubscribers).pick({
  email: true,
});

export type InsertNewsletter = z.infer<typeof insertNewsletterSchema>;
export type NewsletterSubscriber = typeof newsletterSubscribers.$inferSelect;

export const wallets = pgTable("wallets", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  currency: varchar("currency", { length: 10 }).notNull(),
  address: text("address").notNull(),
  encryptedPrivateKey: text("encrypted_private_key").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertWalletSchema = createInsertSchema(wallets).pick({
  userId: true,
  currency: true,
  address: true,
  encryptedPrivateKey: true,
});

export const createWalletSchema = z.object({
  currency: z.enum(["SOL", "ETH"]),
});

export type InsertWallet = z.infer<typeof insertWalletSchema>;
export type Wallet = typeof wallets.$inferSelect;

export const virtualCards = pgTable("virtual_cards", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  name: varchar("name", { length: 100 }).notNull(),
  last4: varchar("last4", { length: 4 }).notNull(),
  fullNumber: text("full_number").notNull(),
  expiry: varchar("expiry", { length: 7 }).notNull(),
  cvv: varchar("cvv", { length: 4 }).notNull(),
  status: varchar("status", { length: 20 }).notNull().default("active"),
  balance: integer("balance").notNull().default(0),
  currency: varchar("currency", { length: 10 }).notNull().default("USD"),
  cardType: varchar("card_type", { length: 20 }).notNull().default("visa"),
  walletCurrency: varchar("wallet_currency", { length: 10 }).notNull().default("SOL"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertVirtualCardSchema = createInsertSchema(virtualCards).pick({
  userId: true,
  name: true,
  last4: true,
  fullNumber: true,
  expiry: true,
  cvv: true,
  currency: true,
  cardType: true,
  walletCurrency: true,
});

export const createVirtualCardSchema = z.object({
  name: z.string().min(1, "Card name is required").max(100),
  cardType: z.enum(["visa", "mastercard"]),
});

export type InsertVirtualCard = z.infer<typeof insertVirtualCardSchema>;
export type VirtualCard = typeof virtualCards.$inferSelect;
