import express, { type Request, Response, NextFunction } from "express";
import session from "express-session";
import { registerRoutes } from "./routes";
import { serveStatic } from "./static";
import { createServer } from "http";
import connectPgSimple from "connect-pg-simple";
import pg from "pg";

const app = express();
const httpServer = createServer(app);

app.set("trust proxy", 1);

const PgSession = connectPgSimple(session);
const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
});

if (!process.env.SESSION_SECRET) {
  throw new Error("SESSION_SECRET environment variable must be set");
}

if (!process.env.WALLET_ENCRYPTION_KEY) {
  throw new Error("WALLET_ENCRYPTION_KEY environment variable must be set");
}

if (!/^[a-f0-9]{64}$/i.test(process.env.WALLET_ENCRYPTION_KEY)) {
  throw new Error("WALLET_ENCRYPTION_KEY must be a 64-character hexadecimal string");
}

app.use(
  session({
    store: new PgSession({
      pool,
      tableName: "user_sessions",
      createTableIfMissing: true,
    }),
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
      secure: process.env.NODE_ENV === "production",
      httpOnly: true,
      maxAge: 30 * 24 * 60 * 60 * 1000, // 30 days
      sameSite: "lax",
    },
  })
);

declare module "http" {
  interface IncomingMessage {
    rawBody: unknown;
  }
}

app.use(
  express.json({
    verify: (req, _res, buf) => {
      req.rawBody = buf;
    },
  }),
);

app.use(express.urlencoded({ extended: false }));

export function log(message: string, source = "express") {
  const formattedTime = new Date().toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  });

  console.log(`${formattedTime} [${source}] ${message}`);
}

app.use((req, res, next) => {
  const start = Date.now();
  const path = req.path;
  let capturedJsonResponse: Record<string, any> | undefined = undefined;

  const originalResJson = res.json;
  res.json = function (bodyJson, ...args) {
    capturedJsonResponse = bodyJson;
    return originalResJson.apply(res, [bodyJson, ...args]);
  };

  res.on("finish", () => {
    const duration = Date.now() - start;
    if (path.startsWith("/api")) {
      let logLine = `${req.method} ${path} ${res.statusCode} in ${duration}ms`;
      if (capturedJsonResponse) {
        const sanitized = { ...capturedJsonResponse };
        const sensitiveKeys = ["privateKey", "fullNumber", "cvv", "password", "encryptedPrivateKey", "qrCode"];
        for (const key of sensitiveKeys) {
          if (key in sanitized) sanitized[key] = "[REDACTED]";
        }
        if (sanitized.card) {
          const cardCopy = { ...sanitized.card };
          for (const key of sensitiveKeys) {
            if (key in cardCopy) cardCopy[key] = "[REDACTED]";
          }
          sanitized.card = cardCopy;
        }
        if (sanitized.cards && Array.isArray(sanitized.cards)) {
          sanitized.cards = sanitized.cards.map((c: any) => {
            const cc = { ...c };
            for (const key of sensitiveKeys) {
              if (key in cc) cc[key] = "[REDACTED]";
            }
            return cc;
          });
        }
        if (sanitized.wallet) {
          const walletCopy = { ...sanitized.wallet };
          for (const key of sensitiveKeys) {
            if (key in walletCopy) walletCopy[key] = "[REDACTED]";
          }
          sanitized.wallet = walletCopy;
        }
        logLine += ` :: ${JSON.stringify(sanitized)}`;
      }

      log(logLine);
    }
  });

  next();
});

(async () => {
  await registerRoutes(httpServer, app);

  app.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
    const status = err.status || err.statusCode || 500;
    const message = err.message || "Internal Server Error";

    console.error("Unhandled error:", err);
    res.status(status).json({ message });
  });

  // importantly only setup vite in development and after
  // setting up all the other routes so the catch-all route
  // doesn't interfere with the other routes
  if (process.env.NODE_ENV === "production") {
    serveStatic(app);
  } else {
    const { setupVite } = await import("./vite");
    await setupVite(httpServer, app);
  }

  // ALWAYS serve the app on the port specified in the environment variable PORT
  // Other ports are firewalled. Default to 5000 if not specified.
  // this serves both the API and the client.
  // It is the only port that is not firewalled.
  const port = parseInt(process.env.PORT || "5000", 10);
  httpServer.listen(
    {
      port,
      host: "0.0.0.0",
      reusePort: true,
    },
    () => {
      log(`serving on port ${port}`);
    },
  );
})();
