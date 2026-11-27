# Deployment

## Production build

```bash
npm run build
npm start
```

Listens on port **12000** (`PORT` env var overrides). `NODE_ENV=production` serves
the built client from `dist/public/` with SSR via Express.

## Docker

### Pull published image

```bash
docker run -p 12000:12000 ghcr.io/voxtent/safepass.pro:staging
```

Images are published to **GitHub Container Registry** (`ghcr.io`) by
`.github/workflows/docker-build-push.yml`. After the first push, open the package
under **GitHub → voxtent → Packages → safepass.pro** and set visibility to
**Public** if you want anonymous `docker pull` without logging in (GHCR is free
for public packages).

To pull a private package on your server:

```bash
echo "$GITHUB_PAT" | docker login ghcr.io -u YOUR_GITHUB_USER --password-stdin
docker pull ghcr.io/voxtent/safepass.pro:staging
```

Use a classic PAT with `read:packages` scope (or a fine-grained token with package
read access).

### Build locally

```bash
docker build -t safepass-pro .
docker run -p 12000:12000 safepass-pro
```

Or `docker-compose up --build`. Configuration: `Dockerfile`, `docker-compose.yml`,
`.env.docker`.

## CI workflows

### Build and Push Docker Image

**File:** `.github/workflows/docker-build-push.yml`

| Trigger | Branches |
| --- | --- |
| `push` | `staging`, `develop` |
| `pull_request` | `staging`, `develop` |
| `workflow_dispatch` | manual |

Builds multi-arch (`linux/amd64`, `linux/arm64`) and pushes to **GHCR**
(`ghcr.io/voxtent/safepass.pro`) when not a PR. Uses the built-in
`GITHUB_TOKEN` — no Docker Hub secrets required. The job needs `packages: write`
(defined in the workflow).

**Important:** This workflow builds and pushes the image — it does **not** deploy
the running site. Production must pull and restart the container separately.

`main` does **not** trigger this workflow today. Merges to `main` will not
publish a new image until you push to `staging`/`develop` or run
`workflow_dispatch`.

### Submit URLs to IndexNow

**File:** `.github/workflows/indexnow.yml`

| Trigger | Notes |
| --- | --- |
| `workflow_dispatch` | Run manually after deploy is live |

IndexNow must run **after** new pages and the verification key file are reachable
at `https://safepass.pro`. Otherwise the API returns 403/422.

The script fetches **`https://safepass.pro/sitemap.xml`** (the live deploy) and
submits those `<loc>` URLs — it does not use only the local checkout — so the
Action matches what search engines can actually crawl.

```bash
# Or run locally after deploy
npm run indexnow
```

## Deploy checklist

1. Merge changes to the branch that triggers your image build
2. Build completes → pull new image on the host
3. Restart the container
4. Verify new routes return HTTP 200 (not soft 404)
5. Confirm `https://safepass.pro/sitemap.xml` lists new URLs
6. Run IndexNow (CLI or GitHub Action)

## Environment

| Variable | Default | Purpose |
| --- | --- | --- |
| `PORT` | `12000` | HTTP listen port |
| `NODE_ENV` | `production` in Docker | Enables production static serving |

No database or API keys are required for core password generation.
