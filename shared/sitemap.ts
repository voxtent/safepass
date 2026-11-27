import { SITE_URL } from "./site";
import type { SitePage } from "../client/src/lib/siteRoutes";

/** Build sitemap XML from the indexable page list (shared by build script and Express). */
export function generateSitemapXml(
  pages: readonly SitePage[],
  siteUrl: string = SITE_URL,
): string {
  let xml = '<?xml version="1.0" encoding="UTF-8"?>\n';
  xml += '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n';

  for (const page of pages) {
    xml += "  <url>\n";
    xml += `    <loc>${siteUrl}${page.path === "/" ? "/" : page.path}</loc>\n`;
    xml += `    <lastmod>${page.lastmod}</lastmod>\n`;
    xml += `    <changefreq>${page.changefreq}</changefreq>\n`;
    xml += `    <priority>${page.priority.toFixed(1)}</priority>\n`;
    xml += "  </url>\n";
  }

  xml += "</urlset>\n";
  return xml;
}
