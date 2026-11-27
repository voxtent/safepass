import { useEffect } from "react";
import { HOME_DESCRIPTION, HOME_TITLE } from "@shared/homeMeta";
import { getAlternates, getPageLang } from "@shared/generatedPages";
import { SITE_URL } from "@shared/site";

const DEFAULT_OG_IMAGE = "https://safepass.pro/og-image.png";
const DEFAULT_TITLE = HOME_TITLE;
const DEFAULT_DESCRIPTION = HOME_DESCRIPTION;

interface SEOProps {
  title?: string;
  description?: string;
  canonical?: string;
  ogType?: string;
  ogImage?: string;
  /** Override default robots (e.g. noindex for error pages) */
  robots?: string;
}

export function SEO({
  title = DEFAULT_TITLE,
  description = DEFAULT_DESCRIPTION,
  canonical = "https://safepass.pro/",
  ogType = "website",
  ogImage = DEFAULT_OG_IMAGE,
  robots = "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
}: SEOProps) {
  useEffect(() => {
    document.title = title;

    const metaTags: Record<string, string> = {
      description,
      robots,
      "og:title": title,
      "og:description": description,
      "og:type": ogType,
      "og:url": canonical,
      "og:image": ogImage,
      "og:site_name": "SafePass.pro",
      "twitter:card": "summary_large_image",
      "twitter:url": canonical,
      "twitter:title": title,
      "twitter:description": description,
      "twitter:image": ogImage,
      "twitter:image:alt": `${title.replace(/\s*\|.*$/, "").trim()} — secure password generator`,
    };

    Object.entries(metaTags).forEach(([name, content]) => {
      let metaElement = document.querySelector(`meta[name="${name}"]`) ||
        document.querySelector(`meta[property="${name}"]`);

      if (!metaElement) {
        metaElement = document.createElement("meta");
        if (name.startsWith("og:")) {
          metaElement.setAttribute("property", name);
        } else {
          metaElement.setAttribute("name", name);
        }
        document.head.appendChild(metaElement);
      }

      metaElement.setAttribute("content", content);
    });

    let canonicalElement = document.querySelector('link[rel="canonical"]');
    if (!canonicalElement) {
      canonicalElement = document.createElement("link");
      canonicalElement.setAttribute("rel", "canonical");
      document.head.appendChild(canonicalElement);
    }
    canonicalElement.setAttribute("href", canonical);

    // Language + hreflang twins (kept in sync with the server-rendered head).
    const path = canonical.startsWith(SITE_URL) ? canonical.slice(SITE_URL.length) || "/" : "/";
    document.documentElement.lang = getPageLang(path);
    document.querySelectorAll('link[rel="alternate"][hreflang]').forEach((el) => el.remove());
    const twins = getAlternates(path);
    if (twins) {
      const links: [string, string][] = [
        ["en", twins.en],
        ["es", twins.es],
        ["x-default", twins.en],
      ];
      for (const [hreflang, href] of links) {
        const link = document.createElement("link");
        link.rel = "alternate";
        link.hreflang = hreflang;
        link.href = href === "/" ? `${SITE_URL}/` : `${SITE_URL}${href}`;
        document.head.appendChild(link);
      }
    }

    return () => {
      document.title = DEFAULT_TITLE;
    };
  }, [title, description, canonical, ogType, ogImage, robots]);

  return null;
}
