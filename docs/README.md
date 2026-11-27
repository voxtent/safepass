# SafePass.pro documentation

All project documentation lives here. Root-level files are limited to what GitHub
and contributors expect at a glance.

## Start here

| Doc | Who it's for | What it covers |
| --- | --- | --- |
| [../README.md](../README.md) | Everyone | Product overview, quick start |
| [development.md](development.md) | Contributors | Local setup, scripts, conventions |
| [architecture.md](architecture.md) | Contributors | Code layout, routes, build pipeline |
| [seo.md](seo.md) | Contributors / marketing | SEO assets, structured data, checklists |
| [deployment.md](deployment.md) | Maintainers | Docker, CI, IndexNow, production |
| [../SECURITY.md](../SECURITY.md) | Security researchers | Threat model, vulnerability reporting |
| [../CONTRIBUTING.md](../CONTRIBUTING.md) | Contributors | PR process, code of conduct |

## Operations (maintainers)

| Doc | Purpose |
| --- | --- |
| [operations/open-source.md](operations/open-source.md) | Checklist before making the repo public |
| [operations/go-public-checklist.md](operations/go-public-checklist.md) | Short status pointer (see open-source.md) |

## Cursor / AI rules (not end-user docs)

These live in `.cursor/` and guide AI-assisted editing — they are not published
to the site:

- `.cursorrules` — SEO and engineering standards
- `.cursor/rules/voxtent-brand.mdc` — Voxtent LLC entity consistency
- `.cursor/rules/blog-writer.md` — Blog post authoring prompt
