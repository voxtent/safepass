# Development guide

## Prerequisites

- **Node.js 20+** (CI uses 24)
- **npm** (lockfile committed — use `npm ci` in CI)

## Quick start

```bash
git clone https://github.com/voxtent/safepass.git
cd safepass
npm install
npm run dev
```

Open **http://localhost:12000**.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Dev server with Vite middleware (port 12000) |
| `npm run build` | Generate SEO assets, build client, bundle server |
| `npm start` | Run production build (`NODE_ENV=production`) |
| `npm run check` | TypeScript check (`tsc`) |
| `npm run indexnow` | Ping IndexNow with all indexable URLs |

## Before opening a PR

```bash
npm run check
npm run build
```

Test UI changes at mobile widths. See [CONTRIBUTING.md](../CONTRIBUTING.md) for
the PR process.

## Conventions

### Password security (non-negotiable)

- Generation uses **Web Crypto** (`crypto.getRandomValues`) in the browser only.
- Never send plain-text passwords to our servers.
- HIBP breach checks use **k-anonymity** (first 5 chars of SHA-1 hash only).

### UI / layout

- Design system: `client/src/styles/safepass-landing.css`
- Shared shell: `LandingNav`, `LandingFooter`, `ContentLayout`, `ToolPageShell`
- Colors: forest `#0A1F13`, cream `#F5F0E8`, copper `#C17D5A`
- Fonts: Space Grotesk + JetBrains Mono (loaded in `client/index.html`)

### Adding a new indexable page

1. Create the page component under `client/src/pages/`
2. Register the route in `client/src/App.tsx`
3. Add metadata to the appropriate source:
   - Tool pages → `shared/toolPages.ts`
   - Blog posts → `shared/blogPosts.ts`
   - Static pages → `client/src/lib/siteRoutes.ts`
4. Add SSR structured data in `server/ssr.tsx` if needed
5. Run `npm run build` — regenerates `sitemap.xml` and `llms.txt`

See [seo.md](seo.md) for the full SEO checklist.

### Blog posts

Authoring guidelines for AI-assisted posts: `.cursor/rules/blog-writer.md`.
Posts are defined in `shared/blogPosts.ts` with markdown bodies in the same file.

## Docker (local)

```bash
docker build -t safepass-pro .
docker run -p 12000:12000 safepass-pro
```

Or `docker-compose up --build`. Port **12000** is exposed in `Dockerfile` and
`.env.docker`.
