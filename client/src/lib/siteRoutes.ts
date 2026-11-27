import { HOME_DESCRIPTION, HOME_TITLE } from "@shared/homeMeta";
import { SITE_URL } from "@shared/site";
import { BLOG_POSTS } from "@shared/blogPosts";
import { TOOL_PAGES } from "@shared/toolPages";
import { GENERATED_PAGES } from "@shared/generatedPages";
import PAGE_DATES from "@shared/pageDates.json";

export interface SitePage {
  path: string;
  title: string;
  description: string;
  priority: number;
  changefreq: "weekly" | "monthly" | "yearly";
  /** ISO 8601 date (YYYY-MM-DD) the page content last changed (see shared/pageDates.json). */
  lastmod: string;
  llmsLabel?: string;
}

/**
 * Date a page's content last changed, from shared/pageDates.json. That file is
 * kept up to date by scripts/page-dates.ts (run by `npm run build` and
 * `npm run dates`), so never hand-edit these dates.
 */
function contentDate(path: string): string {
  const entry = (PAGE_DATES as Record<string, { lastmod: string }>)[path];
  if (!entry) throw new Error(`No lastmod for ${path} in shared/pageDates.json; run \`npm run dates\``);
  return entry.lastmod;
}

const newestPostDate = BLOG_POSTS.reduce((latest, post) => (post.dateModified > latest ? post.dateModified : latest), "");

/** Static (non-blog-article) pages. Blog posts are appended from BLOG_POSTS. */
const STATIC_PAGES: SitePage[] = [
  {
    path: "/",
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    priority: 1.0,
    changefreq: "weekly",
    lastmod: contentDate("/"),
    llmsLabel: "Home — Password Generator",
  },
  {
    path: "/how-it-works",
    title: "How SafePass.pro Works | SafePass.pro",
    description:
      "Learn how SafePass.pro generates passwords locally in your browser, checks breaches via Have I Been Pwned, and keeps your credentials private.",
    priority: 0.9,
    changefreq: "monthly",
    lastmod: contentDate("/how-it-works"),
    llmsLabel: "How It Works",
  },
  {
    path: "/password-tips",
    title: "Password Security Tips – Stay Safe Online | SafePass.pro",
    description:
      "Expert password security tips: length, uniqueness, password managers, 2FA, and what to do after a breach. Protect every account you own.",
    priority: 0.9,
    changefreq: "monthly",
    lastmod: contentDate("/password-tips"),
    llmsLabel: "Password Security Tips",
  },
  {
    path: "/blog",
    title: "Password Security Blog | SafePass.pro",
    description:
      "Guides on password managers, phishing detection, two-factor authentication, and practical steps to protect your online accounts.",
    priority: 0.8,
    changefreq: "weekly",
    lastmod: contentDate("/blog") > newestPostDate ? contentDate("/blog") : newestPostDate,
    llmsLabel: "Blog",
  },
  {
    path: "/best-free-password-managers",
    title: "Best Free Password Managers (2026): Honest Comparison | SafePass.pro",
    description:
      "Bitwarden, Proton Pass, KeePassXC and the managers built into Apple, Google and Microsoft: what each free plan really includes and who it suits.",
    priority: 0.8,
    changefreq: "monthly",
    lastmod: contentDate("/best-free-password-managers"),
    llmsLabel: "Best free password managers",
  },
  {
    path: "/embed-password-generator",
    title: "Free Password Generator Widget for Your Website | SafePass.pro",
    description:
      "Add a free, privacy-friendly password generator to your site with one line of HTML. No tracking, no cookies, runs in your visitor's browser.",
    priority: 0.6,
    changefreq: "yearly",
    lastmod: contentDate("/embed-password-generator"),
    llmsLabel: "Embeddable password generator widget",
  },
  {
    path: "/about",
    title: "About SafePass.pro | Who Builds It and Why",
    description:
      "SafePass.pro is a small, independent set of password tools built by Ram at Voxtent LLC. Here is how it works, how it is funded and how to get in touch.",
    priority: 0.5,
    changefreq: "yearly",
    lastmod: contentDate("/about"),
    llmsLabel: "About",
  },
  {
    path: "/privacy",
    title: "Privacy Policy | SafePass.pro - Secure Password Generator",
    description:
      "Learn how SafePass.pro works as a non-server password generator: passwords are created in your browser—nothing is stored on our servers.",
    priority: 0.5,
    changefreq: "yearly",
    lastmod: contentDate("/privacy"),
    llmsLabel: "Privacy Policy",
  },
  {
    path: "/terms",
    title: "Terms of Service | SafePass.pro - Secure Password Generator",
    description:
      "Read the Terms of Service for SafePass.pro, a free secure password generator. Learn about your rights and responsibilities when using our service.",
    priority: 0.5,
    changefreq: "yearly",
    lastmod: contentDate("/terms"),
    llmsLabel: "Terms of Service",
  },
];

/** Dedicated tool landing pages derived from the single TOOL_PAGES source. */
const TOOL_LANDING_PAGES: SitePage[] = TOOL_PAGES.map((tool) => ({
  path: tool.path,
  title: tool.title,
  description: tool.description,
  priority: 0.9,
  changefreq: "monthly" as const,
  lastmod: contentDate(tool.path),
  llmsLabel: tool.label,
}));

/** Blog article pages derived from the single BLOG_POSTS source of truth. */
const BLOG_PAGES: SitePage[] = BLOG_POSTS.map((post) => ({
  path: `/blog/${post.slug}`,
  title: `${post.title} | SafePass.pro`,
  description: post.description,
  priority: 0.7,
  changefreq: "monthly" as const,
  lastmod: post.dateModified,
  llmsLabel: post.title,
}));

/** Programmatic pages: lengths, developer secrets, Spanish twins, hubs. */
const GENERATED_SITE_PAGES: SitePage[] = GENERATED_PAGES.map((page) => ({
  path: page.path,
  title: page.title,
  description: page.description,
  priority: page.kind === "hub" ? 0.8 : 0.7,
  changefreq: "monthly" as const,
  lastmod: contentDate(page.path),
  llmsLabel: page.label,
}));

export const INDEXABLE_PAGES: SitePage[] = [
  ...STATIC_PAGES,
  ...TOOL_LANDING_PAGES,
  ...GENERATED_SITE_PAGES,
  ...BLOG_PAGES,
];

/** Hub page listing every password tool — used in nav, breadcrumbs, and cross-links. */
export const TOOLS_HUB_HREF = "/password-generators";

/** Primary site nav — one list for header and footer; always real hrefs for crawlers. */
export const PRIMARY_NAV = [
  { label: "Generators", href: TOOLS_HUB_HREF, homeSectionId: "password-tools" },
  { label: "Strength checker", href: "/password-strength-checker", homeSectionId: "strength-test" },
  { label: "Developer tools", href: "/developer-tools", homeSectionId: "developer-tools" },
  { label: "Password managers", href: "/best-free-password-managers", homeSectionId: "" },
  { label: "Blog", href: "/blog", homeSectionId: "blog" },
] as const;

/** Secondary links shown in the footer. */
export const FOOTER_SITE_LINKS = [
  { label: "How it works", href: "/how-it-works" },
  { label: "Password tips", href: "/password-tips" },
  { label: "Embed the generator", href: "/embed-password-generator" },
  { label: "About", href: "/about" },
  { label: "Generador en español", href: "/es/generador-de-contrasenas" },
] as const;

export type PrimaryNavItem = (typeof PRIMARY_NAV)[number];

/** Legal pages linked from the footer (not duplicated in the header). */
export const FOOTER_LEGAL_LINKS = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
] as const;

/** Breadcrumb label for the homepage tools hub section. */
export const TOOLS_BREADCRUMB = { label: "Password generators", href: TOOLS_HUB_HREF } as const;

/** @deprecated Use PRIMARY_NAV — kept for any external imports */
export const NAV_LINKS = PRIMARY_NAV.map(({ label, href }) => ({ label, href }));

export function canonicalUrl(path: string) {
  if (path === "/") return `${SITE_URL}/`;
  return `${SITE_URL}${path}`;
}

/** True for any route the site serves (used to drop dead related links). */
export function pathExists(path: string): boolean {
  return path === "/" || INDEXABLE_PAGES.some((page) => page.path === path);
}

/** Short human label for an internal link. */
export function getLinkLabel(path: string): string {
  if (path === "/") return "Strong password generator";
  const generated = GENERATED_PAGES.find((p) => p.path === path);
  if (generated) return generated.label;
  const tool = TOOL_PAGES.find((t) => t.path === path);
  if (tool) return tool.label;
  const page = INDEXABLE_PAGES.find((p) => p.path === path);
  return page?.llmsLabel ?? page?.title.replace(/\s*\|.*$/, "") ?? path;
}

export function getPageMeta(path: string): SitePage | undefined {
  const normalized = path.endsWith("/") && path.length > 1 ? path.slice(0, -1) : path;
  return INDEXABLE_PAGES.find((page) => page.path === normalized);
}
