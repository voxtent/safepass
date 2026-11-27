import { readFileSync } from "fs";
import path, { dirname } from "path";
import { fileURLToPath } from "url";
import type { ViteDevServer } from "vite";
import { getFaqPageSchemaMainEntity } from "../shared/faq";
import { HOME_DESCRIPTION, HOME_TITLE } from "../shared/homeMeta";
import { getHomeSoftwareApplicationSchemas } from "../shared/homepageStructuredData";
import { getBlogPost } from "../shared/blogPosts";
import {
  buildArticleSchema,
  buildBlogListingSchema,
  buildBreadcrumbList,
  buildFaqPageSchema,
  buildHowToSchema,
  buildWebPageSchema,
  graphSchema,
  ORG_ID,
  ORG_PUBLISHER,
  WEBSITE_ID,
} from "../shared/pageStructuredData";
import { CONTACT, PARENT_ORG, SITE_URL } from "../shared/site";
import { getPageMeta } from "../client/src/lib/siteRoutes";
import { getToolPage, TOOL_PAGES } from "../shared/toolPages";
import { getAlternates, getGeneratedPage, getPageLang, type GeneratedPage } from "../shared/generatedPages";
import { AUTHOR } from "../shared/author";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

interface SEOData {
  title?: string;
  description?: string;
  canonical?: string;
  ogType?: string;
  ogImage?: string;
  structuredData?: Record<string, any>;
  /** e.g. noindex for error pages */
  robots?: string;
  /** HTTP status the server should send (defaults to 200). 404 for unknown routes. */
  statusCode?: number;
  /** <html lang>. */
  lang?: "en" | "es";
  /** hreflang twins (paths). */
  alternates?: { en: string; es: string };
  /** Drop the analytics block from the template (embeddable widget). */
  stripAnalytics?: boolean;
}

const DEFAULT_TITLE = HOME_TITLE;
const DEFAULT_DESCRIPTION = HOME_DESCRIPTION;

export function injectSEO(template: string, seo: SEOData): string {
  const {
    title = DEFAULT_TITLE,
    description = DEFAULT_DESCRIPTION,
    canonical = "https://safepass.pro/",
    ogType = "website",
    ogImage = "https://safepass.pro/og-image.png",
    structuredData,
    robots,
    lang = "en",
    alternates,
    stripAnalytics,
  } = seo;

  template = template.replace(/<html lang="[^"]*"/, `<html lang="${lang}"`);
  if (lang === "es") {
    template = template.replace(
      /<meta\s+property="og:locale"\s+content="[^"]*"/,
      '<meta property="og:locale" content="es_ES"'
    );
  }

  if (stripAnalytics) {
    template = template.replace(/<!-- analytics:start[\s\S]*?analytics:end -->/, "");
  }

  if (alternates) {
    const abs = (p: string) => (p === "/" ? `${SITE_URL}/` : `${SITE_URL}${p}`);
    const links = [
      ["en", alternates.en],
      ["es", alternates.es],
      ["x-default", alternates.en],
    ]
      .map(([hl, p]) => `    <link rel="alternate" hreflang="${hl}" href="${escapeHtml(abs(p))}" />`)
      .join("\n");
    template = template.replace(/<\/head>/, `${links}\n  </head>`);
  }

  // Replace title
  template = template.replace(
    /<title>.*?<\/title>/,
    `<title>${escapeHtml(title)}</title>`
  );

  // Update or add meta description
  if (template.includes('name="description"')) {
    template = template.replace(
      /<meta\s+name="description"\s+content="[^"]*"/,
      `<meta name="description" content="${escapeHtml(description)}"`
    );
  } else {
    template = template.replace(
      /<meta\s+name="viewport"/,
      `<meta name="description" content="${escapeHtml(description)}" />\n    <meta name="viewport"`
    );
  }

  // Update Open Graph tags
  const ogTags = [
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:type", content: ogType },
    { property: "og:url", content: canonical },
    { property: "og:image", content: ogImage },
  ];

  ogTags.forEach(({ property, content }) => {
    const regex = new RegExp(
      `<meta\\s+property="${property.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}"\\s+content="[^"]*"`,
      "i"
    );
    if (template.match(regex)) {
      template = template.replace(
        regex,
        `<meta property="${property}" content="${escapeHtml(content)}"`
      );
    } else {
      template = template.replace(
        /<\/head>/,
        `    <meta property="${property}" content="${escapeHtml(content)}" />\n  </head>`
      );
    }
  });

  // Update canonical link
  if (template.includes('rel="canonical"')) {
    template = template.replace(
      /<link\s+rel="canonical"\s+href="[^"]*"/,
      `<link rel="canonical" href="${escapeHtml(canonical)}"`
    );
  } else {
    template = template.replace(
      /<\/head>/,
      `    <link rel="canonical" href="${escapeHtml(canonical)}" />\n  </head>`
    );
  }

  // Robots (404, etc.)
  if (robots !== undefined) {
    if (template.match(/<meta\s+name="robots"\s+content="[^"]*"/i)) {
      template = template.replace(
        /<meta\s+name="robots"\s+content="[^"]*"/i,
        `<meta name="robots" content="${escapeHtml(robots)}"`
      );
    } else {
      template = template.replace(
        /<\/head>/,
        `    <meta name="robots" content="${escapeHtml(robots)}" />\n  </head>`
      );
    }
  }

  // Twitter Card (must stay in sync with OG for social previews)
  const twitterTags: { name: string; content: string }[] = [
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:url", content: canonical },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: ogImage },
    {
      name: "twitter:image:alt",
      content: `${title.replace(/\s*\|.*$/, "").trim()} — secure password generator`,
    },
  ];
  twitterTags.forEach(({ name, content: c }) => {
    const escapedName = name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const re = new RegExp(
      `<meta\\s+name="${escapedName}"\\s+content="[^"]*"`,
      "i"
    );
    if (template.match(re)) {
      template = template.replace(re, `<meta name="${name}" content="${escapeHtml(c)}"`);
    } else {
      template = template.replace(
        /<\/head>/,
        `    <meta name="${escapeHtml(name)}" content="${escapeHtml(c)}" />\n  </head>`
      );
    }
  });

  // Add structured data if provided
  if (structuredData) {
    let jsonLd: string;
    // Handle @graph format (multiple schemas) vs single schema
    if (structuredData["@graph"]) {
      jsonLd = JSON.stringify({
        "@context": "https://schema.org",
        ...structuredData,
      });
    } else {
      jsonLd = JSON.stringify({
        "@context": "https://schema.org",
        ...structuredData,
      });
    }
    template = template.replace(
      /<\/head>/,
      `    <script type="application/ld+json">${jsonLd}</script>\n  </head>`
    );
  }

  return template;
}

function escapeHtml(text: string): string {
  const map: Record<string, string> = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;",
  };
  return text.replace(/[&<>"']/g, (m) => map[m]);
}

export async function renderSSR(
  url: string,
  _vite: ViteDevServer | null,
  template: string,
  appHtml?: string
): Promise<{ html: string; seo: SEOData }> {
  // Determine SEO data based on route
  const path = url.split(/[?#]/)[0] || "/";
  const seo: SEOData = getSEOForRoute(path);
  if (seo.statusCode !== 404) {
    seo.lang ??= getPageLang(path);
    seo.alternates ??= getAlternates(path);
  }

  // Inject SEO meta tags into the <head> for search engines.
  let html = injectSEO(template, seo);

  // Inject the server-rendered React markup into the root container so the
  // initial HTML response contains real content — including the page <h1> —
  // for crawlers that do not execute JavaScript. The client mounts with
  // createRoot (not hydrateRoot), so it safely replaces this markup on load;
  // there is no hydration mismatch to worry about.
  if (appHtml) {
    html = injectAppHtml(html, appHtml);
  }

  return { html, seo };
}

/** Replace the empty SPA root container with the server-rendered markup. */
function injectAppHtml(template: string, appHtml: string): string {
  if (template.includes('<div id="root"></div>')) {
    return template.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);
  }
  // Fallback for any whitespace/attribute-order variation of the root div.
  return template.replace(
    /<div id="root"\s*>\s*<\/div>/,
    `<div id="root">${appHtml}</div>`
  );
}

function getSEOForRoute(url: string): SEOData {
  // Route-based SEO configuration
  if (url === "/" || url === "") {
    // Multiple structured data schemas for better SEO
    const structuredData = {
      "@graph": [
        // WebSite schema
        {
          "@type": "WebSite",
          "@id": "https://safepass.pro/#website",
          url: "https://safepass.pro/",
          name: "SafePass.pro",
          description:
            "Non-server password generator with breach checks and advanced security options. Runs in your browser—plain-text passwords are not sent to our servers.",
          publisher: {
            "@id": "https://safepass.pro/#organization",
          },
        },
        // Organization schema (brand: SafePass.pro, a product of Voxtent LLC)
        {
          "@type": "Organization",
          "@id": "https://safepass.pro/#organization",
          name: "SafePass.pro",
          url: "https://safepass.pro/",
          logo: {
            "@type": "ImageObject",
            url: "https://safepass.pro/icon-512.png",
          },
          parentOrganization: {
            "@type": "Organization",
            name: PARENT_ORG.name,
            url: `${PARENT_ORG.url}/`,
          },
          contactPoint: {
            "@type": "ContactPoint",
            contactType: "security",
            email: CONTACT.security,
            url: "https://safepass.pro/",
          },
          sameAs: [],
        },
        ...getHomeSoftwareApplicationSchemas(),
        // FAQ schema (questions/answers shared with homepage via shared/faq.ts)
        {
          "@type": "FAQPage",
          mainEntity: getFaqPageSchemaMainEntity(),
        },
        // HowTo schema
        {
          "@type": "HowTo",
          name: "How to Generate a Secure Password with SafePass.pro",
          description:
            "Step-by-step guide to creating a strong password with this non-server password generator (runs in your browser)",
          step: [
            {
              "@type": "HowToStep",
              name: "Set Password Length",
              text: "Use the slider to set your desired password length. We recommend at least 16 characters for maximum security.",
            },
            {
              "@type": "HowToStep",
              name: "Choose Character Sets",
              text: "Select which character types to include: uppercase letters, lowercase letters, numbers, and special symbols.",
            },
            {
              "@type": "HowToStep",
              name: "Enable Advanced Options",
              text: "Optionally enable advanced security features like excluding similar characters, preventing duplicates, or avoiding sequential patterns.",
            },
            {
              "@type": "HowToStep",
              name: "Generate and Check",
              text: "Click 'Generate New Password' to create your password. SafePass.pro will automatically check if it has been found in any data breaches.",
            },
            {
              "@type": "HowToStep",
              name: "Copy and Use",
              text: "Once you have a secure password that passes the breach check, copy it to your clipboard and use it for your account.",
            },
          ],
        },
        {
          "@type": "ItemList",
          name: "Password tools",
          description: "Free browser-based password tools from SafePass.pro",
          itemListElement: TOOL_PAGES.map((tool, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: tool.label,
            url: `${SITE_URL}${tool.path}`,
          })),
        },
      ],
    };

    return {
      title: DEFAULT_TITLE,
      description: DEFAULT_DESCRIPTION,
      canonical: "https://safepass.pro/",
      ogType: "website",
      ogImage: "https://safepass.pro/og-image.png",
      structuredData,
    };
  }

  // Privacy Policy page
  if (url === "/privacy" || url === "/privacy/") {
    const page = getPageMeta("/privacy")!;
    return {
      title: page.title,
      description: page.description,
      canonical: `${SITE_URL}/privacy`,
      ogType: "article",
      ogImage: "https://safepass.pro/og-image.png",
      structuredData: {
        "@type": "WebPage",
        name: "Privacy Policy",
        description: page.description,
        publisher: {
          "@type": "Organization",
          name: "SafePass.pro",
          url: `${SITE_URL}/`,
        },
        mainEntity: {
          "@type": "Article",
          headline: "Privacy Policy",
          author: {
            "@type": "Organization",
            name: "SafePass.pro",
          },
          datePublished: "2025-12-21",
          dateModified: "2025-12-21",
        },
      },
    };
  }

  // Terms of Service page
  if (url === "/terms" || url === "/terms/") {
    const page = getPageMeta("/terms")!;
    return {
      title: page.title,
      description: page.description,
      canonical: `${SITE_URL}/terms`,
      ogType: "article",
      ogImage: "https://safepass.pro/og-image.png",
      structuredData: {
        "@type": "WebPage",
        name: "Terms of Service",
        description: page.description,
        publisher: {
          "@type": "Organization",
          name: "SafePass.pro",
          url: `${SITE_URL}/`,
        },
        mainEntity: {
          "@type": "Article",
          headline: "Terms of Service",
          author: {
            "@type": "Organization",
            name: "SafePass.pro",
          },
          datePublished: "2025-12-21",
          dateModified: "2025-12-21",
        },
      },
    };
  }

  const normalizedUrl = url.endsWith("/") && url.length > 1 ? url.slice(0, -1) : url;

  // Blog article: build a rich @graph (Article + Breadcrumb + FAQPage + HowTo)
  // from the post data so crawlers and AI answer engines get structured,
  // citable content matching what's rendered on the page.
  const blogMatch = normalizedUrl.match(/^\/blog\/([^/]+)$/);
  if (blogMatch) {
    const post = getBlogPost(blogMatch[1]);
    if (post) {
      const pageTitle = `${post.title} | SafePass.pro`;
      const canonical = `${SITE_URL}/blog/${post.slug}`;
      const nodes: object[] = [
        buildArticleSchema({
          author: AUTHOR.schema,
          headline: post.h1,
          description: post.description,
          url: canonical,
          datePublished: post.datePublished,
          dateModified: post.dateModified,
        }),
        buildBreadcrumbList([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: post.title },
        ]),
      ];
      if (post.faq.length) nodes.push(buildFaqPageSchema(post.faq));
      if (post.howTo) nodes.push(buildHowToSchema(post.howTo));

      return {
        title: pageTitle,
        description: post.description,
        canonical,
        ogType: "article",
        ogImage: "https://safepass.pro/og-image.png",
        structuredData: graphSchema(...nodes),
      };
    }
  }

  // Programmatic pages (lengths, developer secrets, Spanish twins, hubs).
  const generated = getGeneratedPage(normalizedUrl);
  if (generated) return seoForGeneratedPage(generated);

  const special = getSpecialPageSEO(normalizedUrl);
  if (special) return special;

  // Dedicated tool landing pages (generators + strength checker): emit a rich
  // @graph (SoftwareApplication + WebPage + FAQPage + BreadcrumbList) so the
  // structured data matches the visible, interactive tool and its FAQ.
  const tool = getToolPage(normalizedUrl);
  if (tool) {
    const canonical = `${SITE_URL}${tool.path}`;
    const orgRef = { "@type": "Organization", name: "SafePass.pro", url: `${SITE_URL}/` };
    return {
      title: tool.title,
      description: tool.description,
      canonical,
      ogType: "website",
      ogImage: "https://safepass.pro/og-image.png",
      structuredData: graphSchema(
        {
          "@type": "SoftwareApplication",
          name: tool.appName,
          url: canonical,
          description: tool.description,
          applicationCategory: "SecurityApplication",
          applicationSubCategory: tool.applicationSubCategory,
          operatingSystem: "Any (Web browser)",
          offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
          isAccessibleForFree: true,
          featureList: tool.featureList,
          author: orgRef,
          publisher: orgRef,
        },
        buildWebPageSchema(tool.h1, tool.description, canonical),
        buildFaqPageSchema(tool.faq),
        buildBreadcrumbList([
          { name: "Home", path: "/" },
          { name: "Password generators", path: "/password-generators" },
          { name: tool.breadcrumbLabel },
        ]),
      ),
    };
  }

  const pageMeta = getPageMeta(normalizedUrl);
  if (pageMeta) {
    const canonical = pageMeta.path === "/" ? `${SITE_URL}/` : `${SITE_URL}${pageMeta.path}`;
    const isBlogArticle = pageMeta.path.startsWith("/blog/") && pageMeta.path !== "/blog";
    return {
      title: pageMeta.title,
      description: pageMeta.description,
      canonical,
      ogType: isBlogArticle ? "article" : "website",
      ogImage: "https://safepass.pro/og-image.png",
      structuredData: isBlogArticle
        ? {
            "@type": "BlogPosting",
            headline: pageMeta.title.replace(/\s*\|.*$/, "").trim(),
            description: pageMeta.description,
            author: AUTHOR.schema,
            publisher: {
              "@type": "Organization",
              name: "SafePass.pro",
              url: `${SITE_URL}/`,
            },
            mainEntityOfPage: canonical,
          }
        : {
            "@type": "WebPage",
            name: pageMeta.title,
            description: pageMeta.description,
            url: canonical,
          },
    };
  }

  // 404 page — return a real 404 status so crawlers don't see a soft 404
  // (a "Page Not Found" body served with a 200 OK).
  return {
    title: "Page Not Found | SafePass.pro",
    description:
      "The requested page could not be found. Return to SafePass.pro to create strong, unique passwords.",
    canonical: "https://safepass.pro/",
    ogType: "website",
    robots: "noindex, follow",
    statusCode: 404,
  };
}


const ORG_REF = { "@type": "Organization", name: "SafePass.pro", url: `${SITE_URL}/` };

function seoForGeneratedPage(page: GeneratedPage): SEOData {
  const canonical = `${SITE_URL}${page.path}`;
  const crumbs: { name: string; path?: string }[] = [{ name: page.lang === "es" ? "Inicio" : "Home", path: "/" }];
  if (page.parent.path !== "/" && page.parent.path !== page.path) {
    crumbs.push({ name: page.parent.label, path: page.parent.path });
  }
  crumbs.push({ name: page.h1 });

  const nodes: object[] = [];
  if (page.kind === "hub") {
    nodes.push({
      "@type": "CollectionPage",
      name: page.h1,
      description: page.description,
      url: canonical,
      inLanguage: page.lang,
      hasPart: page.items.map((path) => ({ "@type": "WebPage", url: `${SITE_URL}${path}` })),
    });
  } else {
    nodes.push({
      "@type": "SoftwareApplication",
      name: `SafePass.pro ${page.h1}`,
      url: canonical,
      description: page.description,
      applicationCategory: page.kind === "secret" ? "DeveloperApplication" : "SecurityApplication",
      operatingSystem: "Any (Web browser)",
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      isAccessibleForFree: true,
      inLanguage: page.lang,
      author: ORG_REF,
      publisher: ORG_REF,
    });
    nodes.push({ ...buildWebPageSchema(page.h1, page.description, canonical), inLanguage: page.lang });
  }
  if (page.faq.length) nodes.push(buildFaqPageSchema(page.faq));
  nodes.push(buildBreadcrumbList(crumbs));

  return {
    title: page.title,
    description: page.description,
    canonical,
    ogType: "website",
    ogImage: "https://safepass.pro/og-image.png",
    structuredData: graphSchema(...nodes),
    lang: page.lang,
  };
}

/** Hand-written pages added with the traffic plan (managers guide, embed, about). */
function getSpecialPageSEO(path: string): SEOData | undefined {
  if (path === "/embed/password-generator") {
    return {
      title: "Password Generator Widget | SafePass.pro",
      description: "Embeddable password generator by SafePass.pro.",
      canonical: `${SITE_URL}/embed-password-generator`,
      robots: "noindex, follow",
      stripAnalytics: true,
    };
  }
  const meta = getPageMeta(path);
  if (!meta) return undefined;
  const canonical = `${SITE_URL}${path}`;
  const base = {
    title: meta.title,
    description: meta.description,
    canonical,
    ogType: "website",
    ogImage: "https://safepass.pro/og-image.png",
  };
  if (path === "/best-free-password-managers") {
    return {
      ...base,
      ogType: "article",
      structuredData: graphSchema(
        buildArticleSchema({
          author: AUTHOR.schema,
          headline: "Best free password managers",
          description: meta.description,
          url: canonical,
          datePublished: meta.lastmod,
          dateModified: meta.lastmod,
        }),
        buildBreadcrumbList([{ name: "Home", path: "/" }, { name: "Best free password managers" }]),
      ),
    };
  }
  if (path === "/about") {
    return {
      ...base,
      structuredData: graphSchema(
        { "@type": "AboutPage", name: "About SafePass.pro", url: canonical, about: { "@id": ORG_ID } },
        AUTHOR.schema,
        buildBreadcrumbList([{ name: "Home", path: "/" }, { name: "About" }]),
      ),
    };
  }
  if (path === "/embed-password-generator") {
    return {
      ...base,
      structuredData: graphSchema(
        buildWebPageSchema("Embed the SafePass.pro password generator", meta.description, canonical),
        buildBreadcrumbList([{ name: "Home", path: "/" }, { name: "Embed the generator" }]),
      ),
    };
  }
  return undefined;
}
