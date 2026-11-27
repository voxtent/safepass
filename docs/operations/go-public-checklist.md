# Go-public checklist

Superseded by the shorter guide:

→ **[open-source.md](./open-source.md)** — what to do before flipping the repo to Public.

Historical notes below are kept for reference; treat `open-source.md` as the source of truth.

---

## Quick status

| Area | Status |
| --- | --- |
| MIT `LICENSE` (© Voxtent LLC) | Done |
| `SECURITY.md` / `CONTRIBUTING.md` / `README.md` | Done |
| Secrets hygiene (`.env` ignored) | Done |
| Image registry | GHCR (`ghcr.io/voxtent/safepass.pro`) — not Docker Hub |
| Docker workflow on public repo | Push / `workflow_dispatch` only (no untrusted PR on self-hosted) |
| Flip visibility + secret scanning | Human action in GitHub Settings |
