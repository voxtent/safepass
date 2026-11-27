# Open-sourcing SafePass.pro

Short checklist before flipping the GitHub repo to **Public**.
Most of the hard work is already done.

## Already in place

| Item | File / location |
| --- | --- |
| MIT license | [`LICENSE`](../../LICENSE) — © Voxtent LLC |
| Security policy | [`SECURITY.md`](../../SECURITY.md) → `security@voxtent.com` |
| Contributing | [`CONTRIBUTING.md`](../../CONTRIBUTING.md) |
| README | [`README.md`](../../README.md) |
| No real secrets in tree | `.env` gitignored; `.env.docker` is only `NODE_ENV` / `PORT` |
| IndexNow key | Public by design (must be fetchable at `/{key}.txt`) |

## Do this before “Change visibility → Public”

1. **Confirm no secrets in history**
   ```bash
   git log --all --full-history -- '*.env' '*credentials*' '*id_rsa*'
   ```
   If anything sensitive ever landed in git, rewrite history *before* going public (or rotate those credentials).

2. **Confirm mailboxes work**
   - `security@voxtent.com` receives mail (listed in `SECURITY.md`)
   - Prefer reports via GitHub private vulnerability reporting once enabled

3. **Self-hosted runners (important)**
   Public repos + self-hosted runners are a common footgun: a fork PR can run
   code on your machine. This repo’s Docker workflow builds on **push / manual
   dispatch only** (no `pull_request` on self-hosted). Keep it that way.

4. **GHCR package**
   If the image should be pullable without login, set the `safepass.pro` package
   visibility to **Public** under GitHub → Packages.

5. **GitHub repo settings (after public)**
   - Description + website: `https://safepass.pro`
   - Topics e.g. `password-generator`, `privacy`, `security`, `typescript`
   - Enable **Issues**
   - Security → enable **Secret scanning**, **Push protection**, **Dependabot alerts**
   - Security → enable **Private vulnerability reporting**
   - Actions → require approval for first-time contributors (fork PRs)

6. **Flip it**
   Settings → General → Danger Zone → Change visibility → **Public**

## What you do *not* need to worry about

- **MIT license** — others can use/fork/commercialize; you keep copyright as Voxtent LLC
- **IndexNow key in source** — intentionally public verification material
- **Client-side password generation** — open source *helps* trust for a security tool
- **HIBP API** — public range API; no API key required for k-anonymity checks

## After going public

1. Open a test issue / star the repo and confirm it looks right
2. Submit / re-submit sitemap in Google Search Console if needed
3. Optional: run IndexNow after the next deploy
4. Watch Dependabot PRs; don’t auto-merge blindly

## Optional polish

- Add a short `CODE_OF_CONDUCT.md` (Contributor Covenant) if you want Community Standards green checks
- Pin `main` as protected: require PR + `npm run check` before merge
- Decide whether production deploys from `main` tags only
