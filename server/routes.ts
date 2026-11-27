import type {Express} from "express";
import {createServer, type Server} from "http";
import { INDEXABLE_PAGES } from "../client/src/lib/siteRoutes.ts";
import { generateSitemapXml } from "../shared/sitemap.ts";

export async function registerRoutes(app: Express): Promise<Server> {
    // Application API routes go here (prefix with /api if added).

    // SEO routes
    app.get("/sitemap.xml", (_req, res) => {
        try {
            res.setHeader("Content-Type", "application/xml");
            // Re-checked on every request so search engines and any CDN in
            // front of the site see new pages right after a deploy.
            res.setHeader("Cache-Control", "public, max-age=0, must-revalidate");
            res.send(generateSitemapXml(INDEXABLE_PAGES));
        } catch (error) {
            console.error("Error generating sitemap:", error);
            res.status(500).send("Error generating sitemap");
        }
    });

    const httpServer = createServer(app);

    return httpServer;
}
