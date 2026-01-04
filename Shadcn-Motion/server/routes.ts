import type { Express, Request, Response, NextFunction } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertNewsletterSchema, signupSchema, loginSchema, createWalletSchema, createVirtualCardSchema } from "@shared/schema";
import { generateWallet, encryptPrivateKey } from "./wallet-service";
import { getTotalUsdBalance, getCryptoPrices } from "./crypto-balance-service";
import QRCode from "qrcode";

declare module "express-session" {
  interface SessionData {
    userId: string;
    zkId: string;
  }
}

export function requireAuth(req: Request, res: Response, next: NextFunction) {
  if (!req.session.userId) {
    return res.status(401).json({ error: "Unauthorized" });
  }
  next();
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  app.post("/api/auth/signup", async (req, res) => {
    try {
      const result = signupSchema.safeParse(req.body);
      
      if (!result.success) {
        return res.status(400).json({ 
          error: "Invalid input",
          details: result.error.flatten()
        });
      }

      const user = await storage.createUser(result.data.password);
      
      req.session.userId = user.id;
      req.session.zkId = user.zkId;
      
      return res.status(201).json({ 
        message: "Account created successfully",
        zkId: user.zkId
      });
    } catch (error) {
      console.error("Signup error:", error);
      return res.status(500).json({ 
        error: "Failed to create account" 
      });
    }
  });

  app.post("/api/auth/login", async (req, res) => {
    try {
      const result = loginSchema.safeParse(req.body);
      
      if (!result.success) {
        return res.status(400).json({ 
          error: "Invalid input",
          details: result.error.flatten()
        });
      }

      const user = await storage.getUserByZkId(result.data.zkId);
      
      if (!user) {
        return res.status(401).json({ error: "Invalid ZK ID or password" });
      }

      const isValid = await storage.verifyPassword(result.data.password, user.password);
      
      if (!isValid) {
        return res.status(401).json({ error: "Invalid ZK ID or password" });
      }

      req.session.userId = user.id;
      req.session.zkId = user.zkId;
      
      return res.status(200).json({ 
        message: "Login successful",
        zkId: user.zkId
      });
    } catch (error) {
      console.error("Login error:", error);
      return res.status(500).json({ 
        error: "Failed to login" 
      });
    }
  });

  app.post("/api/auth/logout", (req, res) => {
    req.session.destroy((err) => {
      if (err) {
        return res.status(500).json({ error: "Failed to logout" });
      }
      res.clearCookie("connect.sid");
      return res.status(200).json({ message: "Logged out successfully" });
    });
  });

  app.get("/api/auth/me", (req, res) => {
    if (!req.session.userId) {
      return res.status(401).json({ error: "Not authenticated" });
    }
    return res.status(200).json({ 
      userId: req.session.userId,
      zkId: req.session.zkId
    });
  });

  app.post("/api/wallets", requireAuth, async (req, res) => {
    try {
      const result = createWalletSchema.safeParse(req.body);
      
      if (!result.success) {
        return res.status(400).json({ 
          error: "Invalid input",
          details: result.error.flatten()
        });
      }

      const { currency } = result.data;
      const userId = req.session.userId!;

      const existingWallet = await storage.getWalletByUserIdAndCurrency(userId, currency);
      if (existingWallet) {
        return res.status(409).json({ 
          error: `You already have a ${currency} wallet`,
          wallet: {
            currency: existingWallet.currency,
            address: existingWallet.address
          }
        });
      }

      const walletData = generateWallet(currency);
      const encryptedPrivateKey = encryptPrivateKey(walletData.privateKey);

      const wallet = await storage.createWallet({
        userId,
        currency,
        address: walletData.address,
        encryptedPrivateKey
      });

      return res.status(201).json({ 
        message: "Wallet created successfully",
        wallet: {
          currency: wallet.currency,
          address: wallet.address
        },
        privateKey: walletData.privateKey
      });
    } catch (error: any) {
      console.error("Wallet creation error:", error);
      const errorMessage = error?.message || "Failed to create wallet";
      if (errorMessage.includes("WALLET_ENCRYPTION_KEY")) {
        return res.status(500).json({ 
          error: "Server configuration error. Please contact support." 
        });
      }
      return res.status(500).json({ 
        error: errorMessage
      });
    }
  });

  app.get("/api/wallets", requireAuth, async (req, res) => {
    try {
      const userId = req.session.userId!;
      const userWallets = await storage.getWalletsByUserId(userId);
      
      return res.status(200).json({
        wallets: userWallets.map(w => ({
          id: w.id,
          currency: w.currency,
          address: w.address,
          createdAt: w.createdAt
        }))
      });
    } catch (error) {
      console.error("Get wallets error:", error);
      return res.status(500).json({ 
        error: "Failed to get wallets" 
      });
    }
  });

  app.get("/api/wallets/:currency/qrcode", requireAuth, async (req, res) => {
    try {
      const userId = req.session.userId!;
      const currency = req.params.currency.toUpperCase();
      
      const wallet = await storage.getWalletByUserIdAndCurrency(userId, currency);
      if (!wallet) {
        return res.status(404).json({ error: `No ${currency} wallet found` });
      }

      const qrCodeDataUrl = await QRCode.toDataURL(wallet.address, {
        width: 256,
        margin: 2,
        color: {
          dark: "#2D5A4A",
          light: "#FFFFFF"
        }
      });

      return res.status(200).json({
        currency: wallet.currency,
        address: wallet.address,
        qrCode: qrCodeDataUrl
      });
    } catch (error) {
      console.error("QR code generation error:", error);
      return res.status(500).json({ 
        error: "Failed to generate QR code" 
      });
    }
  });

  app.get("/api/balance", requireAuth, async (req, res) => {
    try {
      const userId = req.session.userId!;
      const userWallets = await storage.getWalletsByUserId(userId);
      
      const prices = await getCryptoPrices();
      
      if (userWallets.length === 0) {
        return res.status(200).json({
          totalUsd: 0,
          balances: [],
          prices
        });
      }

      const walletsForBalance = userWallets.map(w => ({
        currency: w.currency,
        address: w.address
      }));

      const { total, balances } = await getTotalUsdBalance(walletsForBalance);

      return res.status(200).json({
        totalUsd: total,
        balances: balances.map(b => ({
          currency: b.currency,
          balance: b.balance,
          usdValue: b.usdValue
        })),
        prices
      });
    } catch (error) {
      console.error("Get balance error:", error);
      return res.status(500).json({ error: "Failed to get balance" });
    }
  });

  app.get("/api/cards", requireAuth, async (req, res) => {
    try {
      const userId = req.session.userId!;
      const cards = await storage.getVirtualCardsByUserId(userId);
      
      return res.status(200).json({
        cards: cards.map(c => ({
          id: c.id,
          name: c.name,
          last4: c.last4,
          fullNumber: c.fullNumber,
          expiry: c.expiry,
          cvv: c.cvv,
          status: c.status,
          balance: c.balance,
          currency: c.currency,
          cardType: c.cardType,
          walletCurrency: c.walletCurrency,
          createdAt: c.createdAt
        }))
      });
    } catch (error) {
      console.error("Get cards error:", error);
      return res.status(500).json({ error: "Failed to get cards" });
    }
  });

  app.post("/api/cards", requireAuth, async (req, res) => {
    try {
      const result = createVirtualCardSchema.safeParse(req.body);
      
      if (!result.success) {
        return res.status(400).json({ 
          error: "Invalid input",
          details: result.error.flatten()
        });
      }

      const userId = req.session.userId!;
      const { name, cardType } = result.data;

      const existingCards = await storage.getVirtualCardsByUserId(userId);
      
      if (existingCards.length >= 2) {
        return res.status(400).json({ 
          error: "You can only create 2 cards maximum (1 Visa for SOL, 1 Mastercard for ETH)"
        });
      }

      const hasCardOfType = existingCards.some(c => c.cardType === cardType);
      if (hasCardOfType) {
        const typeName = cardType === "visa" ? "Visa (SOL)" : "Mastercard (ETH)";
        return res.status(400).json({ 
          error: `You already have a ${typeName} card. Each user can only have one of each type.`
        });
      }

      const walletCurrency = cardType === "visa" ? "SOL" : "ETH";

      const generateCardNumber = (type: string) => {
        const prefix = type === "visa" ? "4532" : "5412";
        let number = prefix;
        for (let i = 0; i < 12; i++) {
          number += Math.floor(Math.random() * 10);
        }
        return number;
      };

      const generateExpiry = () => {
        const month = String(Math.floor(Math.random() * 12) + 1).padStart(2, "0");
        const year = String(new Date().getFullYear() + 3).slice(-2);
        return `${month}/${year}`;
      };

      const generateCVV = () => {
        return String(Math.floor(Math.random() * 900) + 100);
      };

      const fullNumber = generateCardNumber(cardType);
      const card = await storage.createVirtualCard({
        userId,
        name,
        last4: fullNumber.slice(-4),
        fullNumber,
        expiry: generateExpiry(),
        cvv: generateCVV(),
        currency: "USD",
        cardType,
        walletCurrency
      });

      return res.status(201).json({ 
        message: "Card created successfully",
        card: {
          id: card.id,
          name: card.name,
          last4: card.last4,
          fullNumber: card.fullNumber,
          expiry: card.expiry,
          cvv: card.cvv,
          status: card.status,
          balance: card.balance,
          currency: card.currency,
          cardType: card.cardType,
          walletCurrency: card.walletCurrency,
          createdAt: card.createdAt
        }
      });
    } catch (error) {
      console.error("Card creation error:", error);
      return res.status(500).json({ error: "Failed to create card" });
    }
  });

  app.patch("/api/cards/:id/status", requireAuth, async (req, res) => {
    try {
      const userId = req.session.userId!;
      const cardId = req.params.id;
      const { status } = req.body;

      if (!["active", "frozen"].includes(status)) {
        return res.status(400).json({ error: "Invalid status" });
      }

      const card = await storage.updateVirtualCardStatus(cardId, userId, status);
      if (!card) {
        return res.status(404).json({ error: "Card not found" });
      }

      return res.status(200).json({ 
        message: "Card status updated",
        card: {
          id: card.id,
          status: card.status
        }
      });
    } catch (error) {
      console.error("Update card status error:", error);
      return res.status(500).json({ error: "Failed to update card status" });
    }
  });

  app.delete("/api/cards/:id", requireAuth, async (req, res) => {
    try {
      const userId = req.session.userId!;
      const cardId = req.params.id;

      const card = await storage.getVirtualCardById(cardId, userId);
      if (!card) {
        return res.status(404).json({ error: "Card not found" });
      }

      const createdAt = new Date(card.createdAt!);
      const now = new Date();
      const daysSinceCreation = Math.floor((now.getTime() - createdAt.getTime()) / (1000 * 60 * 60 * 24));
      
      if (daysSinceCreation < 7) {
        const daysRemaining = 7 - daysSinceCreation;
        return res.status(400).json({ 
          error: `Card cannot be deleted yet. Please wait ${daysRemaining} more day${daysRemaining > 1 ? 's' : ''}.`,
          daysRemaining
        });
      }

      const deleted = await storage.deleteVirtualCard(cardId, userId);
      if (!deleted) {
        return res.status(404).json({ error: "Card not found" });
      }

      return res.status(200).json({ message: "Card deleted successfully" });
    } catch (error) {
      console.error("Delete card error:", error);
      return res.status(500).json({ error: "Failed to delete card" });
    }
  });

  app.post("/api/newsletter", async (req, res) => {
    try {
      const result = insertNewsletterSchema.safeParse(req.body);
      
      if (!result.success) {
        return res.status(400).json({ 
          error: "Invalid email address",
          details: result.error.flatten()
        });
      }

      const existingSubscriber = await storage.getNewsletterByEmail(result.data.email);
      if (existingSubscriber) {
        return res.status(409).json({ 
          error: "Email already subscribed" 
        });
      }

      const subscriber = await storage.createNewsletterSubscriber(result.data);
      return res.status(201).json({ 
        message: "Successfully subscribed",
        subscriber: { email: subscriber.email }
      });
    } catch (error) {
      console.error("Newsletter subscription error:", error);
      return res.status(500).json({ 
        error: "Failed to subscribe" 
      });
    }
  });

  return httpServer;
}
