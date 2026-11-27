import express, { type Express } from "express";
import fs from "fs";
import path, { dirname } from "path";
import { fileURLToPath, pathToFileURL } from "url";
import { createServer as createViteServer, createLogger, type ViteDevServer } from "vite";
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
import { type Server } from "http";
import viteConfig from "../vite.config";
import { renderSSR } from "./ssr";

const viteLogger = createLogger();

export function log(message: string, source = "express") {
  const formattedTime = new Date().toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  });

  console.log(`${formattedTime} [${source}] ${message}`);
}

export async function setupVite(app: Express, server: Server) {
  const serverOptions = {
    middlewareMode: true,
    hmr: { server },
    allowedHosts: true as const,
  };

  const vite = await createViteServer({
    ...viteConfig,
    configFile: false,
    customLogger: {
      ...viteLogger,
      error: (msg, options) => {
        viteLogger.error(msg, options);
        process.exit(1);
      },
    },
    server: serverOptions,
    appType: "custom",
    ssr: {
      noExternal: ["wouter"],
    },
  });

  app.use(vite.middlewares);
  app.use("*", async (req, res, next) => {
    const url = req.originalUrl;

    try {
      const clientTemplate = path.resolve(
        __dirname,
        "..",
        "client",
        "index.html",
      );

      // always reload the index.html file from disk incase it changes
      let template = await fs.promises.readFile(clientTemplate, "utf-8");
      template = template.replace(
        `src="/src/main.tsx"`,
        `src="/src/main.tsx?v=${Date.now()}"`,
      );

      // Server-render the React app so the initial HTML carries real content
      // (including the page <h1>) for crawlers. Falls back to SEO-only head
      // injection if the render module fails to load.
      let appHtml: string | undefined;
      try {
        const { render } = await vite.ssrLoadModule("/src/entry-server.tsx");
        appHtml = render(url).html;
      } catch (renderErr) {
        vite.ssrFixStacktrace(renderErr as Error);
        log(`SSR render failed for ${url}: ${(renderErr as Error).message}`, "ssr");
      }

      // Inject SEO tags (and app markup when available)
      const { html: seoHtml, seo } = await renderSSR(url, vite, template, appHtml);

      // Transform HTML through Vite (injects React Fast Refresh, etc.)
      const page = await vite.transformIndexHtml(url, seoHtml);
      res.status(seo.statusCode ?? 200).set({ "Content-Type": "text/html" }).end(page);
    } catch (e) {
      vite.ssrFixStacktrace(e as Error);
      next(e);
    }
  });
}

/** Fingerprinted build output under /assets. */
const IMMUTABLE_CACHE = "public, max-age=31536000, immutable";
/** Un-fingerprinted public files and the sitemap: cache, but always re-check. */
const REVALIDATE_CACHE = "public, max-age=0, must-revalidate";
/** Server-rendered pages. */
const HTML_CACHE = "private, no-cache";

export function serveStatic(app: Express) {
  const distPath = path.resolve(__dirname, "public");

  if (!fs.existsSync(distPath)) {
    throw new Error(
      `Could not find the build directory: ${distPath}, make sure to build the client first`,
    );
  }

  // index: false so "/" is not auto-served the raw index.html (which has an
  // empty root div / no SSR content). Let the catch-all SSR handler render it.
  app.use(
    express.static(distPath, {
      index: false,
      setHeaders(res, filePath) {
        // Vite fingerprints everything under /assets, so those files never
        // change and can be cached for a year. Everything else (robots.txt,
        // llms.txt, sitemap copy, icons) must be re-checked so a deploy shows
        // up straight away, even behind a CDN.
        res.setHeader(
          "Cache-Control",
          filePath.includes(`${path.sep}assets${path.sep}`)
            ? IMMUTABLE_CACHE
            : REVALIDATE_CACHE
        );
      },
    })
  );

  // fall through to index.html if the file doesn't exist
  app.use("*", async (req, res) => {
    try {
      const template = await fs.promises.readFile(
        path.resolve(distPath, "index.html"),
        "utf-8"
      );

      // Server-render the React app so the initial HTML carries real content
      // (including the page <h1>) for crawlers. The bundled entry-server.js
      // sits next to this module (dist/). If it fails, fall back to SEO-only
      // head injection rather than dropping the SEO meta tags entirely.
      let appHtml: string | undefined;
      try {
        const entryServerPath = path.resolve(__dirname, "entry-server.js");
        const { render } = await import(pathToFileURL(entryServerPath).href);
        appHtml = render(req.originalUrl).html;
      } catch (renderErr) {
        log(
          `SSR render failed for ${req.originalUrl}: ${(renderErr as Error).message}`,
          "ssr"
        );
      }

      // Use SSR rendering in production (SEO head + app markup when available)
      const { html, seo } = await renderSSR(req.originalUrl, null, template, appHtml);

      // Stamp the per-request CSP nonce onto every <script> tag so they are
      // trusted under the strict 'nonce-...'/'strict-dynamic' policy. The
      // React markup contains no scripts, so only the template's GA + module
      // scripts (and the JSON-LD data block) are affected.
      const nonce = res.locals.cspNonce as string | undefined;
      const finalHtml = nonce
        ? html.replace(/<script(\s|>)/g, `<script nonce="${nonce}"$1`)
        : html;

      res
        .status(seo.statusCode ?? 200)
        // HTML carries a per-request CSP nonce, so shared caches (a CDN) must
        // not store it, and browsers must re-check it after every deploy.
        .set({ "Content-Type": "text/html", "Cache-Control": HTML_CACHE })
        .end(finalHtml);
    } catch (e) {
      // Fallback to static file if SSR fails
      res.sendFile(path.resolve(distPath, "index.html"));
    }
  });
}
