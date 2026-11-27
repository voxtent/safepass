# Contributing to SafePass.pro

Thanks for helping improve SafePass.pro — bug reports, fixes, features, docs, and
accessibility/SEO improvements are all welcome.

## Quick links

| Resource | Purpose |
| --- | --- |
| [docs/development.md](docs/development.md) | Setup, scripts, coding conventions |
| [docs/architecture.md](docs/architecture.md) | Project structure and routes |
| [docs/seo.md](docs/seo.md) | Adding pages, SEO checklist |
| [SECURITY.md](SECURITY.md) | Reporting vulnerabilities (not public issues) |
| [docs/README.md](docs/README.md) | Full documentation index |

## Getting started

```bash
npm install
npm run dev    # http://localhost:12000
```

Before opening a PR:

```bash
npm run check
npm run build
```

## Ground rules

1. **Passwords stay client-side.** No code paths that transmit plain-text passwords
   except the HIBP k-anonymity hash prefix.
2. **Follow the design system.** `client/src/styles/safepass-landing.css` and shared
   layout components (`LandingNav`, `LandingFooter`, `ContentLayout`, `ToolPageShell`).
3. **SEO is built in.** Unique title/meta per route, one `h1`, schema matches visible
   content. See [`.cursorrules`](.cursorrules) and [docs/seo.md](docs/seo.md).
4. **Update route sources.** New indexable pages → `siteRoutes.ts` (+ `toolPages.ts` or
   `blogPosts.ts`) so sitemap and llms.txt regenerate on build.
5. **Accessible UI.** Every interactive element needs a programmatic name.

## Pull requests

1. Branch from `main` (e.g. `feat/passphrase-separator`)
2. Keep changes focused; explain what and why
3. Ensure `npm run check` and `npm run build` pass
4. Add screenshots for UI changes
5. Link related issues

## Code of conduct

Be respectful and constructive. Harassment is not tolerated.
