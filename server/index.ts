import express, { type Request, Response, NextFunction } from "express";
import { randomBytes } from "node:crypto";
import { registerRoutes } from "./routes";
import { setupVite, serveStatic, log } from "./vite";

const app = express();

// Third-party origins the app legitimately talks to. Keep this list tight so
// the Content-Security-Policy only permits what the site actually uses.
const GA_HOSTS = [
  "https://www.googletagmanager.com",
  "https://*.googletagmanager.com",
  "https://*.google-analytics.com",
  "https://*.analytics.google.com",
];
const HIBP_HOST = "https://api.pwnedpasswords.com";

/**
 * Strict, nonce-based CSP for production using Google's recommended
 * 'strict-dynamic' pattern: modern browsers trust only the nonce'd scripts
 * (and scripts they load), while `https:` / `'unsafe-inline'` act as fallbacks
 * for older browsers that ignore the nonce. Every <script> tag in the served
 * HTML must carry this same nonce (see serveStatic in vite.ts).
 */
function buildProdCsp(nonce: string): string {
  return [
    "default-src 'self'",
    `script-src 'nonce-${nonce}' 'strict-dynamic' https: 'unsafe-inline'`,
    "style-src 'self' 'unsafe-inline'",
    `img-src 'self' data: ${GA_HOSTS.join(" ")}`,
    "font-src 'self' data:",
    `connect-src 'self' ${HIBP_HOST} ${GA_HOSTS.join(" ")}`,
    "manifest-src 'self'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'self'",
    "upgrade-insecure-requests",
  ].join("; ");
}

/**
 * Relaxed CSP for development so the Vite dev server (HMR websocket, inline
 * runtime, eval-based tooling) keeps working. The header is still present.
 */
function buildDevCsp(): string {
  return [
    "default-src 'self'",
    `script-src 'self' 'unsafe-inline' 'unsafe-eval' ${GA_HOSTS.join(" ")}`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: https:",
    "font-src 'self' data:",
    `connect-src 'self' ws: wss: ${HIBP_HOST} ${GA_HOSTS.join(" ")}`,
    "manifest-src 'self'",
    "object-src 'none'",
    "base-uri 'self'",
  ].join("; ");
}

const IS_PRODUCTION = app.get("env") !== "development";

/** Path of the iframe-able password generator widget. */
const EMBED_PATH = "/embed/password-generator";

// Security + SEO response headers (applied to every response).
app.use((req, res, next) => {
  // Per-request nonce reused by the HTML renderer for inline/script tags.
  const nonce = randomBytes(16).toString("base64");
  res.locals.cspNonce = nonce;

  // The embeddable widget is the one page other sites may frame.
  const embeddable = req.path === EMBED_PATH || req.path === `${EMBED_PATH}/`;
  const csp = IS_PRODUCTION ? buildProdCsp(nonce) : buildDevCsp();
  res.setHeader(
    "Content-Security-Policy",
    embeddable ? csp.replace(/frame-ancestors [^;]+/, "frame-ancestors *") : csp
  );

  res.setHeader("X-Content-Type-Options", "nosniff");
  if (!embeddable) res.setHeader("X-Frame-Options", "SAMEORIGIN");
  res.setHeader("X-XSS-Protection", "0");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  res.setHeader("Permissions-Policy", "geolocation=(), microphone=(), camera=()");
  if (IS_PRODUCTION) {
    res.setHeader(
      "Strict-Transport-Security",
      "max-age=31536000; includeSubDomains; preload"
    );
  }

  // SEO headers
  if (req.path.endsWith(".xml")) {
    res.setHeader("Content-Type", "application/xml; charset=utf-8");
  }

  next();
});

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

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
        logLine += ` :: ${JSON.stringify(capturedJsonResponse)}`;
      }

      if (logLine.length > 80) {
        logLine = logLine.slice(0, 79) + "…";
      }

      log(logLine);
    }
  });

  next();
});

(async () => {
  const server = await registerRoutes(app);

  app.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
    const status = err.status || err.statusCode || 500;
    const message = err.message || "Internal Server Error";

    res.status(status).json({ message });
    throw err;
  });

  // importantly only setup vite in development and after
  // setting up all the other routes so the catch-all route
  // doesn't interfere with the other routes
  if (app.get("env") === "development") {
    await setupVite(app, server);
  } else {
    serveStatic(app);
  }

  // ALWAYS serve the app on port 12000
  // this serves both the API and the client
  const PORT = 12000;
  server.listen(PORT, "0.0.0.0", () => {
    log(`serving on port ${PORT}`);
  });
})();
