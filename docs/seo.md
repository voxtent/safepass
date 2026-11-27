# SEO guide

SafePass.pro treats SEO as a build-time and SSR concern, not an afterthought.
Engineering rules live in [`.cursorrules`](../.cursorrules); this doc is the
maintainer reference.

## Single source of truth

Indexable URLs are defined in **`client/src/lib/siteRoutes.ts`**, which merges:

- Static pages (home, how-it-works, blog index, legal)
- `shared/toolPages.ts` — tool landing pages
- `shared/blogPosts.ts` — blog articles

Each page entry includes a **`lastmod`** date for the sitemap: the date that
page's content last changed. Search engines ignore lastmod they can't trust, so
it must not move on every deploy.

- Blog posts use their own `dateModified` in `shared/blogPosts.ts`. The blog
  index uses the newest post date (or its own edit date if newer).
- Every other page's date lives in **`shared/pageDates.json`**, written by
  **`scripts/page-dates.ts`**. It hashes each page's content inputs (the page's
  source file with `className` styling stripped, plus its entry in
  `toolPages.ts` / `generatedPages.ts`). An unchanged hash keeps the stored
  date; a changed one gets the date of the commit that introduced the new
  content, or today if it isn't committed yet. Don't hand-edit the JSON.
- `npm run build` runs it first. `npm run dates` runs it alone, `npm run
  dates -- --from-git` recomputes every page from history, and `npm run
  check:dates` fails if the JSON is stale.
- **After editing page content, run `npm run dates` and commit
  `shared/pageDates.json` with the change.** The Docker build has no `.git`,
  so a page whose new content was pushed without the updated JSON gets the
  build date, and moves again on each later rebuild until you commit it.
- New page: add it to `pageInputs()` in `scripts/page-dates.ts` (generated
  pages are picked up automatically), then run `npm run dates`.

On every `npm run build`, **`scripts/generate-seo-assets.ts`** regenerates:

| File | URL |
| --- | --- |
| `client/public/sitemap.xml` | `https://safepass.pro/sitemap.xml` |
| `client/public/llms.txt` | `https://safepass.pro/llms.txt` |
| `client/public/{INDEXNOW_KEY}.txt` | IndexNow verification |

`server/routes.ts` also serves a dynamic `/sitemap.xml` from the same route list
as a fallback.

## Per-page requirements

Every indexable route must have:

- Unique `<title>` (50–60 chars) and meta description (120–160 chars)
- One `<h1>` matching the title intent
- Self-referencing canonical URL (absolute `https://safepass.pro/...`)
- Open Graph + Twitter Card tags (via `react-helmet-async` / SSR)
- JSON-LD that matches **visible** page content

SSR injection: `server/ssr.tsx`. Client navigation updates: `SEO` component.

## Structured data by page type

| Page | Schema types |
| --- | --- |
| Homepage | Organization, WebSite, SoftwareApplication, FAQPage, HowTo |
| Tool pages | SoftwareApplication, FAQPage, BreadcrumbList |
| Blog index | BreadcrumbList |
| Blog post | Article, BreadcrumbList, optional FAQPage |
| Content pages | BreadcrumbList |

**FAQ / HowTo rich results** were retired by Google (May 2026). Keep FAQPage and
HowTo JSON-LD only when Q&As or steps are visibly on the page — they still help
AI Overviews and answer engines.

Do **not** add Chrome extension schema until a listing is live and linked from the site.

## Adding or removing a page

1. Update the appropriate shared module (`toolPages.ts`, `blogPosts.ts`, or `siteRoutes.ts`)
2. Wire the route in `App.tsx`
3. Add SSR schema in `server/ssr.tsx` if needed
4. Run `npm run build` and verify generated `sitemap.xml` / `llms.txt`
5. After deploy, run IndexNow (see [deployment.md](deployment.md))

## robots.txt and AI crawlers

`client/public/robots.txt` allows major search and AI crawlers (including
Google-Extended). CSS/JS are never blocked.

## Pre-deploy checklist

- [ ] `npm run build` — sitemap and llms.txt include new URLs
- [ ] Rich Results Test on changed URLs
- [ ] No `noindex` on pages that should rank
- [ ] Canonical URLs are absolute and self-referencing
- [ ] Tool routes return **HTTP 200** (not soft 404) in production

## Post-deploy

1. Submit sitemap in [Google Search Console](https://search.google.com/search-console)
2. Run `npm run indexnow` or trigger the **Submit URLs to IndexNow** GitHub Action (submits URLs from the live `https://safepass.pro/sitemap.xml`)
3. URL Inspection on new routes

## Testing tools

- [Rich Results Test](https://search.google.com/test/rich-results)
- [PageSpeed Insights](https://pagespeed.web.dev/)
- [Schema Markup Validator](https://validator.schema.org/)

## Target keywords

**Primary:** password generator, secure password generator, passphrase generator,
password strength checker, Have I Been Pwned

**Secondary:** Wi-Fi password generator, PIN generator, random password generator
