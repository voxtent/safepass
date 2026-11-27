# SafePass.pro

**Live site: [https://safepass.pro](https://safepass.pro)**

Free, privacy-first password and secret generators. Everything is generated
**in your browser** with the Web Crypto API (`crypto.getRandomValues`). Nothing
you generate is sent to or stored on a server. No account, no sign-up.

## Tools

**Passwords**

- [Password generator](https://safepass.pro/) with length, symbol and readability options
- [Passphrase generator](https://safepass.pro/passphrase-generator) (EFF word list)
- [PIN generator](https://safepass.pro/pin-generator)
- [Wi-Fi password generator](https://safepass.pro/wifi-password-generator)
- [Password strength checker](https://safepass.pro/password-strength-checker) with a
  Have I Been Pwned breach check (k-anonymity: only a hash prefix leaves your browser)
- Presets by length and style, such as easy-to-read or no-symbols passwords

**Developer secrets**

- [JWT secret](https://safepass.pro/jwt-secret-generator),
  [NextAuth](https://safepass.pro/nextauth-secret-generator) and
  [Better Auth](https://safepass.pro/better-auth-secret-generator) secrets
- [Laravel `APP_KEY`](https://safepass.pro/laravel-app-key-generator),
  [Django](https://safepass.pro/django-secret-key-generator) and
  [Flask](https://safepass.pro/flask-secret-key-generator) secret keys
- [WordPress salts](https://safepass.pro/wordpress-salt-generator),
  [API keys](https://safepass.pro/api-key-generator) and
  [random strings](https://safepass.pro/random-string-generator)

**Spanish:** [generador de contraseñas](https://safepass.pro/es/generador-de-contrasenas),
PIN, Wi-Fi and strength checker pages.

The generators are also published as a tiny dependency-free package in
[`packages/safepass-generate`](packages/safepass-generate).

## Run it locally

You need Node.js 20 or newer.

```bash
git clone https://github.com/voxtent/safepass.git
cd safepass
npm install
npm run dev
```

Then open **http://localhost:12000**.

To run the production build instead:

```bash
npm run build
npm start
```

Or with Docker:

```bash
docker build -t safepass-pro .
docker run -p 12000:12000 safepass-pro
```

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Development server (port 12000) |
| `npm run build` | SEO assets, client and server bundle |
| `npm start` | Production server |
| `npm run check` | TypeScript check |
| `npm run check:seo` | Check prerendered pages and sitemap |
| `npm run dates` | Refresh per-page last-modified dates from git |
| `npm run indexnow` | Submit sitemap URLs to IndexNow |

## Documentation

| Doc | Description |
| --- | --- |
| [docs/development.md](docs/development.md) | Local setup, scripts, conventions |
| [docs/architecture.md](docs/architecture.md) | Code layout, routes, build pipeline |
| [docs/seo.md](docs/seo.md) | SEO assets, structured data, checklists |
| [docs/deployment.md](docs/deployment.md) | Docker, CI, IndexNow, production |
| [CONTRIBUTING.md](CONTRIBUTING.md) | How to contribute |
| [SECURITY.md](SECURITY.md) | Security model and vulnerability reporting |

## License

<!-- TODO(Ram): confirm the license before making the repo public.
     The repo already contains an MIT LICENSE file (© Voxtent LLC). MIT is the
     suggested choice; replace this section if you pick something else. -->

MIT (suggested). See [LICENSE](LICENSE). © Voxtent LLC
