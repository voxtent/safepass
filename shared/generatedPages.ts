/**
 * Programmatic landing pages: password lengths, developer secrets, Spanish
 * twins and the hub pages that link them together. One entry = one
 * server-rendered, indexable URL with its own preset, copy, FAQ and JSON-LD.
 *
 * Used by:
 *   - client/src/routes.tsx                 -> one route per entry
 *   - client/src/pages/generated/*          -> on-page H1, intro, tool, body, FAQ
 *   - client/src/lib/siteRoutes.ts          -> sitemap.xml + llms.txt
 *   - server/ssr.tsx                        -> <title>, meta, hreflang, JSON-LD
 */
import type { SecretFormat } from "./generators";
import type { ToolFaq } from "./toolPages";

export type Lang = "en" | "es";

const SUFFIX = " | SafePass.pro";

export interface GeneratedPageBase {
  path: string;
  lang: Lang;
  /** Path of the other-language twin (hreflang). */
  alternate?: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  /** Short label for links, sitemap and llms.txt. */
  label: string;
  /** Server-rendered body paragraphs, grouped by subheading. */
  sections: { heading: string; paragraphs: string[] }[];
  faq: ToolFaq[];
  /** Paths of related pages (filtered to ones that exist). */
  related: string[];
  /** Parent hub for breadcrumbs. */
  parent: { label: string; path: string };
}

export interface PasswordPreset {
  length: number;
  upper: boolean;
  lower: boolean;
  digits: boolean;
  symbols: boolean;
  excludeAmbiguous: boolean;
}

export type GeneratedPage =
  | (GeneratedPageBase & { kind: "password"; preset: PasswordPreset })
  | (GeneratedPageBase & {
      kind: "secret";
      preset: { bytes: number; format: SecretFormat };
      envVar?: string;
      cli: { label: string; cmd: string }[];
    })
  | (GeneratedPageBase & { kind: "pin" | "wifi" | "checker" })
  | (GeneratedPageBase & { kind: "hub"; items: string[] });

const PASSWORD_HUB = { label: "Password generators", path: "/password-generators" };
const DEV_HUB = { label: "Developer tools", path: "/developer-tools" };
const ES_HUB = { label: "Generador de contraseñas", path: "/es/generador-de-contrasenas" };

const preset = (p: Partial<PasswordPreset> & { length: number }): PasswordPreset => ({
  upper: true,
  lower: true,
  digits: true,
  symbols: true,
  excludeAmbiguous: false,
  ...p,
});

/* ------------------------------------------------------------------ */
/* Password length pages                                               */
/* ------------------------------------------------------------------ */

const POOL_FULL = 26 + 26 + 10 + 25; // CHARSETS in shared/generators.ts
const bits = (len: number, pool: number) => Math.round(len * Math.log2(pool));

/** Rough time to exhaust half the keyspace at 100 billion guesses per second. */
function crackTime(entropyBits: number): string {
  const seconds = Math.pow(2, entropyBits - 1) / 1e11;
  const year = 31_557_600;
  if (seconds < 60) return "under a minute";
  if (seconds < 3600) return `about ${Math.round(seconds / 60)} minutes`;
  if (seconds < 86_400) return `about ${Math.round(seconds / 3600)} hours`;
  if (seconds < year) return `about ${Math.round(seconds / 86_400)} days`;
  const years = seconds / year;
  if (years < 1000) return `about ${Math.round(years)} years`;
  if (years < 1e6) return `about ${Math.round(years / 1000)} thousand years`;
  if (years < 1e9) return `about ${Math.round(years / 1e6)} million years`;
  if (years < 1e12) return `about ${Math.round(years / 1e9)} billion years`;
  return "longer than the age of the universe, many times over";
}

const LENGTH_ADVICE: Record<number, string> = {
  8: "Eight characters is the minimum many sites still accept, and it is no longer enough for anything important. Use it only when a system refuses anything longer, such as some legacy banking portals, smart-home devices or workplace tools.",
  10: "Ten characters is a step up from eight but still sits below today's recommendations. It is a reasonable choice for low-value accounts or systems with a hard maximum length.",
  12: "Twelve characters is the length most security guides name as the modern minimum. A random 12-character password is a solid default for everyday accounts that are protected by two-factor authentication.",
  14: "Fourteen characters is a good middle ground: long enough for important accounts and still short enough to fit sites with a 14 or 15 character limit.",
  15: "Fifteen characters is the minimum NIST recommends for passwords that are used as the only authentication factor. It also fits sites that cap length at 15.",
  16: "Sixteen characters is our recommended default for email, banking, cloud storage and your password manager's vault. It is long enough that brute force is out of reach for the foreseeable future.",
  20: "Twenty characters gives a wide safety margin and is a good choice for administrator accounts, root credentials and anything that guards other accounts.",
  24: "Twenty-four characters is ideal for service accounts, database users and Wi-Fi networks where nobody types the password by hand.",
  32: "Thirty-two characters is for machine-to-machine credentials, encryption passphrases and secrets that only ever live in a password manager or secrets vault.",
};

const lengthPage = (n: number): GeneratedPage => {
  const entropy = bits(n, POOL_FULL);
  const esTwin = [8, 12, 16].includes(n) ? `/es/generador-de-contrasenas-de-${n}-caracteres` : undefined;
  return {
    kind: "password",
    path: `/${n}-character-password-generator`,
    lang: "en",
    alternate: esTwin,
    title: `${n} Character Password Generator – Strong & Random${SUFFIX}`,
    description: `Generate a strong, random ${n}-character password in your browser. Letters, numbers and symbols, breach-checked, never stored. Free, no sign-up.`,
    h1: `${n} Character Password Generator`,
    intro: `Create a random ${n}-character password instantly. It is generated on your device, checked against known breaches, and never sent anywhere.`,
    label: `${n} character password generator`,
    preset: preset({ length: n }),
    sections: [
      {
        heading: `When to use a ${n}-character password`,
        paragraphs: [
          LENGTH_ADVICE[n],
          `Every password this page creates mixes upper case letters, lower case letters, numbers and symbols, and is guaranteed to contain at least one of each, so it passes the composition rules most sign-up forms enforce. If a site rejects symbols, use the password generator without symbols instead.`,
        ],
      },
      {
        heading: `How strong is a random ${n}-character password?`,
        paragraphs: [
          `With ${POOL_FULL} possible characters in each position, a random ${n}-character password carries about ${entropy} bits of entropy. An attacker running an offline cracking rig at 100 billion guesses per second would need ${crackTime(entropy)} on average to find it by brute force.`,
          `That figure assumes the password is truly random and used on only one site. Reusing a password, or picking one with a pattern a person chose, makes it far weaker than its length suggests, because attackers try leaked passwords and common patterns first.`,
        ],
      },
      {
        heading: "How this generator works",
        paragraphs: [
          "The password is built in your browser with the Web Crypto API (crypto.getRandomValues) and unbiased rejection sampling, so every character is equally likely. Nothing is sent to SafePass.pro, logged or stored.",
          "After generating, the page checks the password against the Have I Been Pwned breach database using k-anonymity: only the first five characters of its SHA-1 hash leave your device, never the password itself.",
        ],
      },
    ],
    faq: [
      {
        question: `Is a ${n}-character password strong enough?`,
        answer:
          n >= 16
            ? `Yes. A random ${n}-character password using upper and lower case, numbers and symbols has about ${entropy} bits of entropy, far beyond what any cracking rig can brute-force.`
            : n >= 12
              ? "For most accounts, yes, if it is truly random and used on only one site. For email, banking and your password manager, use 16 characters or more."
              : `Only if a site forces a short limit. ${n} random characters can be cracked offline far faster than 16. Use 16 or more wherever the site allows it.`,
      },
      {
        question: "Is this generator safe to use?",
        answer:
          "Yes. The password is created in your browser with the Web Crypto API. It is never sent to our server, logged or stored.",
      },
      {
        question: `How do I remember a ${n}-character password?`,
        answer:
          "You shouldn't have to. Save it in a password manager and memorise only one strong master passphrase. If you must type it often, try the passphrase generator instead.",
      },
    ],
    related: [
      "/password-strength-checker",
      "/passphrase-generator",
      "/password-generator-without-symbols",
      `/${n === 16 ? 20 : 16}-character-password-generator`,
    ],
    parent: PASSWORD_HUB,
  };
};

const LENGTHS = [8, 10, 12, 14, 15, 16, 20, 24, 32];

const PASSWORD_PAGES: GeneratedPage[] = [
  ...LENGTHS.map(lengthPage),
  {
    kind: "password",
    path: "/password-generator-without-symbols",
    lang: "en",
    title: `Password Generator Without Symbols – Letters & Numbers${SUFFIX}`,
    description:
      "For sites that reject special characters: generate a strong password with only letters and numbers. Browser-only, never stored.",
    h1: "Password Generator Without Symbols",
    intro:
      "Some sites, routers and older systems reject special characters. This creates a long letters-and-numbers password that is still strong.",
    label: "Password generator without symbols",
    preset: preset({ length: 20, symbols: false }),
    sections: [
      {
        heading: "Why some sites ban special characters",
        paragraphs: [
          "Symbol restrictions usually come from legacy systems, input filters written to block injection attacks, or devices with limited keyboards. They are not a security feature, and they do not stop you from having a strong password.",
          "The fix is length. Each letter-or-number character carries about 5.95 bits of entropy, against about 6.44 for the full set with symbols. Adding three or four characters more than makes up the difference: a random 20-character alphanumeric password has about 119 bits of entropy, stronger than a 16-character password with symbols.",
        ],
      },
      {
        heading: "Good uses for a letters-and-numbers password",
        paragraphs: [
          "Router admin pages, printers, smart TVs, older banking portals, some corporate single sign-on systems and anything you might have to type on a game controller or TV remote. The generator still guarantees at least one upper case letter, one lower case letter and one number, so it satisfies typical complexity rules.",
          "Like every SafePass.pro tool, the password is created in your browser with the Web Crypto API and checked against known breaches with k-anonymity. It is never sent to our server or stored.",
        ],
      },
    ],
    faq: [
      {
        question: "Is a password without symbols weaker?",
        answer:
          "Per character, slightly. Add three or four characters and you make up the difference: 20 letters and numbers beats 16 characters with symbols.",
      },
      {
        question: "Why do some sites ban symbols?",
        answer:
          "Usually legacy systems or input filtering. It is not a security feature. Use the longest length the site allows.",
      },
    ],
    related: ["/16-character-password-generator", "/wifi-password-generator", "/password-strength-checker", "/easy-to-read-password-generator"],
    parent: PASSWORD_HUB,
  },
  {
    kind: "password",
    path: "/easy-to-read-password-generator",
    lang: "en",
    title: `Easy-to-Read Password Generator – No Confusing Characters${SUFFIX}`,
    description:
      "Generate strong passwords without look-alike characters (l, 1, I, O, 0). Easy to read aloud or type from a screen. Never stored.",
    h1: "Easy-to-Read Password Generator",
    intro:
      "Removes characters that are easy to confuse, like l, 1, I, O and 0, so the password is easy to read, type or say over the phone.",
    label: "Easy-to-read password generator",
    preset: preset({ length: 16, excludeAmbiguous: true }),
    sections: [
      {
        heading: "Which characters are removed",
        paragraphs: [
          "Upper case I, lower case l and the digit 1; upper case O, lower case o and the digit 0; and the pipe, backtick and quote marks. These are the characters people most often misread when copying a password from a screen, a sticky note or a printed card.",
          "Removing them shrinks the pool of possible characters a little, so a 16-character easy-to-read password has about 99 bits of entropy instead of about 103. That is still far beyond brute-force range.",
        ],
      },
      {
        heading: "When an easy-to-read password helps",
        paragraphs: [
          "Wi-Fi passwords for guests, temporary passwords you read out to a colleague, passwords printed for a new employee, recovery codes you write down, and accounts you sign in to on a TV or console. If you mostly paste passwords from a manager, a normal random password is fine.",
          "The password is generated in your browser with the Web Crypto API and checked against known breaches without the password itself leaving your device.",
        ],
      },
    ],
    faq: [
      { question: "Which characters are removed?", answer: "I, l, 1, O, 0, o, the pipe, backtick and quote marks." },
      {
        question: "Does removing characters make it weaker?",
        answer: "Very slightly. A 16-character easy-to-read password still has about 99 bits of entropy, which is far stronger than you need.",
      },
    ],
    related: ["/wifi-password-generator", "/pin-generator", "/password-generator-without-symbols", "/passphrase-generator"],
    parent: PASSWORD_HUB,
  },
];

/* ------------------------------------------------------------------ */
/* Developer secret pages                                              */
/* ------------------------------------------------------------------ */

const secretSections = (name: string, where: string, extra: string): GeneratedPageBase["sections"] => [
  {
    heading: `How to use your ${name}`,
    paragraphs: [
      `Copy the value above and add it to ${where}. Keep it out of source control: commit an .env.example with an empty value instead, and set the real value in your hosting provider's environment settings or a secrets manager.`,
      extra,
    ],
  },
  {
    heading: "Is it safe to generate secrets in a browser?",
    paragraphs: [
      "Only if the secret is created locally, which is how this page works. The value comes from crypto.getRandomValues, the same cryptographically secure source browsers use for TLS keys, and it never leaves your device: there is no network request, log or analytics event that includes it.",
      "If you prefer the command line, the commands on this page produce an equivalent secret on your own machine. Either way, use a different secret for development, staging and production, and rotate it straight away if it ever appears in a log, a screenshot or a public repository.",
    ],
  },
];

const SECRET_PAGES: GeneratedPage[] = [
  {
    kind: "secret",
    path: "/jwt-secret-generator",
    lang: "en",
    title: `JWT Secret Generator – Secure HS256/HS512 Keys${SUFFIX}`,
    description:
      "Generate a secure random JWT secret (256-bit or 512-bit) in your browser. Hex or base64, with openssl and Node commands. Never stored.",
    h1: "JWT Secret Generator",
    intro:
      "Generate a cryptographically random secret for signing JWTs with HS256, HS384 or HS512. Created on your device, never sent anywhere.",
    label: "JWT secret generator",
    preset: { bytes: 64, format: "base64" },
    envVar: "JWT_SECRET",
    cli: [
      { label: "OpenSSL", cmd: "openssl rand -base64 64" },
      { label: "Node.js", cmd: "node -e \"console.log(require('crypto').randomBytes(64).toString('base64'))\"" },
      { label: "Python", cmd: 'python3 -c "import secrets; print(secrets.token_urlsafe(64))"' },
    ],
    sections: secretSections(
      "JWT secret",
      "your server's environment as JWT_SECRET, then pass it to your JWT library's sign and verify calls",
      "HMAC-signed tokens are only as strong as the key. RFC 7518 requires a key at least as long as the hash output: 32 bytes for HS256, 48 for HS384 and 64 for HS512. This page defaults to 64 bytes, which works for all three. If several services verify the same tokens, consider switching to an asymmetric algorithm such as RS256 or EdDSA so only one service holds the signing key.",
    ),
    faq: [
      {
        question: "How long should a JWT secret be?",
        answer:
          "At least as long as the hash output: 32 bytes (256 bits) for HS256, 64 bytes for HS512. RFC 7518 requires a key of at least the hash size.",
      },
      {
        question: "Should I commit my JWT secret to Git?",
        answer: "No. Put it in an environment variable or a secrets manager and rotate it if it ever leaks.",
      },
    ],
    related: ["/nextauth-secret-generator", "/api-key-generator", "/random-string-generator"],
    parent: DEV_HUB,
  },
  {
    kind: "secret",
    path: "/nextauth-secret-generator",
    lang: "en",
    title: `AUTH_SECRET Generator for Auth.js / NextAuth${SUFFIX}`,
    description:
      "Generate AUTH_SECRET (NEXTAUTH_SECRET) for Auth.js and NextAuth in one click. 32 random bytes, base64, browser-only, never stored.",
    h1: "Auth.js / NextAuth Secret Generator",
    intro:
      "Auth.js needs AUTH_SECRET (formerly NEXTAUTH_SECRET) in production. Copy a fresh 32-byte base64 secret straight into your .env.",
    label: "Auth.js / NextAuth secret generator",
    preset: { bytes: 32, format: "base64" },
    envVar: "AUTH_SECRET",
    cli: [
      { label: "Auth.js CLI", cmd: "npx auth secret" },
      { label: "OpenSSL", cmd: "openssl rand -base64 32" },
    ],
    sections: secretSections(
      "AUTH_SECRET",
      ".env.local for development and to your hosting provider's environment variables for production",
      "Auth.js uses the secret to encrypt session tokens and sign cookies. Without it, production builds refuse to start. Changing the secret signs every user out, because existing session cookies can no longer be decrypted, so rotate it deliberately rather than on every deploy.",
    ),
    faq: [
      {
        question: "What is the difference between AUTH_SECRET and NEXTAUTH_SECRET?",
        answer:
          "Auth.js v5 reads AUTH_SECRET; NextAuth v4 used NEXTAUTH_SECRET. v5 still accepts the old name. Use the one your version expects.",
      },
      {
        question: "What happens if I change AUTH_SECRET?",
        answer: "Existing sessions become invalid and users have to sign in again.",
      },
    ],
    related: ["/better-auth-secret-generator", "/jwt-secret-generator", "/random-string-generator"],
    parent: DEV_HUB,
  },
  {
    kind: "secret",
    path: "/better-auth-secret-generator",
    lang: "en",
    title: `BETTER_AUTH_SECRET Generator – Better Auth${SUFFIX}`,
    description:
      "Generate BETTER_AUTH_SECRET for Better Auth: 32 random bytes, ready for your .env. Created in your browser, never stored.",
    h1: "Better Auth Secret Generator",
    intro:
      "Better Auth signs sessions with BETTER_AUTH_SECRET. Generate a strong one here and paste it into your environment.",
    label: "Better Auth secret generator",
    preset: { bytes: 32, format: "base64" },
    envVar: "BETTER_AUTH_SECRET",
    cli: [{ label: "OpenSSL", cmd: "openssl rand -base64 32" }],
    sections: secretSections(
      "BETTER_AUTH_SECRET",
      "your .env file and to the environment variables of every place the app runs",
      "Better Auth uses the secret for encryption, signing and hashing. It should be at least 32 characters of high-entropy randomness; this page gives you 32 random bytes encoded as base64, which is 44 characters.",
    ),
    faq: [
      {
        question: "Can I reuse the same secret across environments?",
        answer:
          "Don't. Use a different secret for development, staging and production so a leak in one doesn't expose the others.",
      },
    ],
    related: ["/nextauth-secret-generator", "/jwt-secret-generator", "/api-key-generator"],
    parent: DEV_HUB,
  },
  {
    kind: "secret",
    path: "/django-secret-key-generator",
    lang: "en",
    title: `Django SECRET_KEY Generator – 50 Characters${SUFFIX}`,
    description:
      "Generate a Django SECRET_KEY exactly like get_random_secret_key(): 50 characters, browser-only, never stored. Copy into settings or .env.",
    h1: "Django Secret Key Generator",
    intro:
      "Same alphabet and length Django itself uses. Generate a fresh SECRET_KEY for a new project or after a leak.",
    label: "Django secret key generator",
    preset: { bytes: 0, format: "django" },
    envVar: "DJANGO_SECRET_KEY",
    cli: [
      {
        label: "Django",
        cmd: 'python -c "from django.core.management.utils import get_random_secret_key; print(get_random_secret_key())"',
      },
    ],
    sections: secretSections(
      "Django SECRET_KEY",
      "your environment as DJANGO_SECRET_KEY and read it in settings.py with os.environ",
      "Django uses SECRET_KEY for sessions, password-reset tokens, messages and anything signed with django.core.signing. The key on this page uses the same 50-character alphabet as get_random_secret_key(). If you need to rotate without logging everyone out, put the old key in SECRET_KEY_FALLBACKS (Django 4.1+) for a while.",
    ),
    faq: [
      {
        question: "What happens if I change SECRET_KEY?",
        answer:
          "Existing sessions, password-reset links and signed cookies become invalid. Users will need to log in again unless you keep the old key in SECRET_KEY_FALLBACKS.",
      },
    ],
    related: ["/flask-secret-key-generator", "/jwt-secret-generator", "/api-key-generator"],
    parent: DEV_HUB,
  },
  {
    kind: "secret",
    path: "/flask-secret-key-generator",
    lang: "en",
    title: `Flask SECRET_KEY Generator${SUFFIX}`,
    description: "Generate a secure Flask SECRET_KEY (32 bytes hex) in your browser for sessions and CSRF. Never stored.",
    h1: "Flask Secret Key Generator",
    intro: "Flask uses SECRET_KEY to sign session cookies. Generate a 32-byte random key here.",
    label: "Flask secret key generator",
    preset: { bytes: 32, format: "hex" },
    envVar: "SECRET_KEY",
    cli: [{ label: "Python", cmd: 'python -c "import secrets; print(secrets.token_hex(32))"' }],
    sections: secretSections(
      "Flask SECRET_KEY",
      "your environment and load it with app.config['SECRET_KEY'] = os.environ['SECRET_KEY']",
      "Flask signs the session cookie with this key, and extensions such as Flask-WTF use it for CSRF tokens. Anyone who knows the key can forge a session, so a hard-coded key in app.py is a common and serious mistake. A 32-byte hex key (64 characters) is plenty.",
    ),
    faq: [
      {
        question: "Where do I put the Flask secret key?",
        answer: "In an environment variable, read with os.environ['SECRET_KEY']. Never hard-code it in app.py.",
      },
    ],
    related: ["/django-secret-key-generator", "/random-string-generator", "/api-key-generator"],
    parent: DEV_HUB,
  },
  {
    kind: "secret",
    path: "/laravel-app-key-generator",
    lang: "en",
    title: `Laravel APP_KEY Generator – base64 Key${SUFFIX}`,
    description:
      "Generate a Laravel APP_KEY (base64:…, 32 bytes) without artisan. Browser-only, never stored. Paste into .env.",
    h1: "Laravel APP_KEY Generator",
    intro: "The same format php artisan key:generate writes: base64: followed by 32 random bytes.",
    label: "Laravel APP_KEY generator",
    preset: { bytes: 32, format: "laravel" },
    envVar: "APP_KEY",
    cli: [{ label: "Artisan", cmd: "php artisan key:generate --show" }],
    sections: secretSections(
      "Laravel APP_KEY",
      "the APP_KEY line of your .env file, including the base64: prefix",
      "Laravel's encrypter uses APP_KEY with AES-256-CBC, which needs exactly 32 bytes. The base64: prefix tells Laravel to decode the value before use. This is handy when you need a key for a container, CI job or server where you can't run artisan.",
    ),
    faq: [
      {
        question: "Will changing APP_KEY break my app?",
        answer:
          "Anything encrypted with the old key (encrypted casts, some cookies) can no longer be decrypted. Laravel 11 can read old data if you list the previous key in APP_PREVIOUS_KEYS.",
      },
    ],
    related: ["/jwt-secret-generator", "/api-key-generator", "/random-string-generator"],
    parent: DEV_HUB,
  },
  {
    kind: "secret",
    path: "/wordpress-salt-generator",
    lang: "en",
    title: `WordPress Salt & Security Keys Generator${SUFFIX}`,
    description:
      "Generate all 8 WordPress keys and salts for wp-config.php in your browser. Never stored, no server call.",
    h1: "WordPress Salt Generator",
    intro:
      "Creates the 8 AUTH, SECURE_AUTH, LOGGED_IN and NONCE keys and salts for wp-config.php. Changing them logs everyone out, which is useful after a hack.",
    label: "WordPress salt generator",
    preset: { bytes: 0, format: "wordpress" },
    cli: [{ label: "WP-CLI", cmd: "wp config shuffle-salts" }],
    sections: secretSections(
      "WordPress keys and salts",
      "wp-config.php, replacing the existing block of eight define() lines",
      "WordPress uses these values to sign login cookies. Replacing them invalidates every existing login, so it is one of the first steps after a suspected compromise. Single quotes and backslashes are left out so the lines paste cleanly into PHP.",
    ),
    faq: [
      {
        question: "Is it safe to generate salts online?",
        answer: "Only if they are created locally. These are made in your browser with Web Crypto and never leave your device.",
      },
      {
        question: "Will changing the salts log users out?",
        answer: "Yes. Everyone, including administrators, has to log in again.",
      },
    ],
    related: ["/password-generator-without-symbols", "/api-key-generator", "/random-string-generator"],
    parent: DEV_HUB,
  },
  {
    kind: "secret",
    path: "/api-key-generator",
    lang: "en",
    title: `API Key Generator – Random, URL-Safe Keys${SUFFIX}`,
    description:
      "Generate random API keys and tokens (base64url or hex, 128–512 bit) in your browser. Add a prefix like sk_live_. Never stored.",
    h1: "API Key Generator",
    intro: "Create long, URL-safe random keys for your own APIs, webhooks and service accounts.",
    label: "API key generator",
    preset: { bytes: 32, format: "base64url" },
    cli: [{ label: "OpenSSL", cmd: "openssl rand -hex 32" }],
    sections: secretSections(
      "API key",
      "your key store, and show it to the user once",
      "A good API key is long, random and easy to recognise. A short prefix such as sk_live_ or myapp_ makes leaked keys easy to spot in logs and lets secret scanners find them. On the server, store only a hash of each key (for example SHA-256), the same way you would store a password, and compare hashes on each request.",
    ),
    faq: [
      {
        question: "How should I store API keys on my server?",
        answer: "Store only a hash (for example SHA-256) of each key, like a password, and show the full key to the user once.",
      },
      {
        question: "How long should an API key be?",
        answer: "At least 128 bits of randomness; 256 bits (32 bytes) is a common default and what this page uses.",
      },
    ],
    related: ["/jwt-secret-generator", "/random-string-generator", "/nextauth-secret-generator"],
    parent: DEV_HUB,
  },
  {
    kind: "secret",
    path: "/random-string-generator",
    lang: "en",
    title: `Random String Generator – Hex, Base64, Alphanumeric${SUFFIX}`,
    description:
      "Generate cryptographically random strings in hex, base64 or base64url for tokens, salts and IDs. Browser-only, never stored.",
    h1: "Random String Generator",
    intro: "Pick a length and encoding and get a secure random string for tokens, salts, nonces or test data.",
    label: "Random string generator",
    preset: { bytes: 32, format: "hex" },
    cli: [{ label: "OpenSSL", cmd: "openssl rand -hex 32" }],
    sections: secretSections(
      "random string",
      "wherever you need it: a config file, a test fixture or a database seed",
      "Hex uses only 0–9 and a–f, so it is safe everywhere but long. Base64 packs the same randomness into fewer characters, and base64url swaps + and / for - and _ so the value is safe in URLs, file names and cookies. The number of bytes sets the strength: 16 bytes is 128 bits, 32 bytes is 256 bits.",
    ),
    faq: [
      {
        question: "Is Math.random() good enough?",
        answer:
          "Not for anything secret. Use crypto.getRandomValues (browser) or crypto.randomBytes (Node), which this tool uses.",
      },
    ],
    related: ["/api-key-generator", "/jwt-secret-generator", "/password-generators"],
    parent: DEV_HUB,
  },
];

/* ------------------------------------------------------------------ */
/* Spanish pages                                                       */
/* ------------------------------------------------------------------ */

const ES_BODY_HOW: GeneratedPageBase["sections"][number] = {
  heading: "Cómo funciona este generador",
  paragraphs: [
    "La contraseña se crea en tu navegador con la Web Crypto API (crypto.getRandomValues), la misma fuente de aleatoriedad que usan los navegadores para el cifrado. No se envía a SafePass.pro, no se registra y no se guarda.",
    "Después de generarla, la página la compara con la base de datos de filtraciones de Have I Been Pwned usando k-anonimato: solo salen de tu dispositivo los primeros cinco caracteres de su hash SHA-1, nunca la contraseña.",
  ],
};

const ES_BODY_MANAGER: GeneratedPageBase["sections"][number] = {
  heading: "Guárdala en un gestor de contraseñas",
  paragraphs: [
    "No intentes memorizar contraseñas aleatorias. Guárdalas en un gestor de contraseñas y usa una contraseña distinta para cada sitio. Así, si un servicio sufre una filtración, el resto de tus cuentas sigue a salvo.",
    "Activa también la verificación en dos pasos en tu correo, tu banco y tus redes sociales. Una contraseña fuerte y un segundo factor detienen la gran mayoría de los ataques a cuentas.",
  ],
};

const ES_PAGES: GeneratedPage[] = [
  {
    kind: "password",
    path: "/es/generador-de-contrasenas",
    lang: "es",
    alternate: "/",
    title: `Generador de Contraseñas Seguras – Gratis y Privado${SUFFIX}`,
    description:
      "Crea contraseñas seguras y aleatorias en tu navegador, con verificación de filtraciones. Nunca se guardan ni se envían. Gratis, sin registro.",
    h1: "Generador de contraseñas seguras",
    intro:
      "Genera una contraseña fuerte al instante. Se crea en tu dispositivo, se revisa contra filtraciones conocidas y nunca sale de tu navegador.",
    label: "Generador de contraseñas",
    preset: preset({ length: 16 }),
    sections: [
      {
        heading: "Qué hace segura a una contraseña",
        paragraphs: [
          "La longitud y la aleatoriedad. Una contraseña aleatoria de 16 caracteres con mayúsculas, minúsculas, números y símbolos tiene unos 103 bits de entropía: ningún equipo de cracking puede adivinarla por fuerza bruta. Las contraseñas que elige una persona, como nombres, fechas o palabras con un número al final, son las primeras que prueban los atacantes.",
          "Cada contraseña que crea esta página incluye al menos una mayúscula, una minúscula, un número y un símbolo, así que cumple las reglas de la mayoría de los formularios de registro.",
        ],
      },
      ES_BODY_HOW,
      ES_BODY_MANAGER,
    ],
    faq: [
      {
        question: "¿Es seguro usar este generador?",
        answer: "Sí. La contraseña se crea en tu navegador con la Web Crypto API. No se envía a ningún servidor ni se guarda.",
      },
      {
        question: "¿Qué tan larga debe ser una contraseña?",
        answer:
          "Usa al menos 16 caracteres para tu correo, tu banco y tu gestor de contraseñas. La longitud importa más que los símbolos.",
      },
    ],
    related: [
      "/es/generador-de-contrasenas-de-12-caracteres",
      "/es/generador-de-pin",
      "/es/generador-de-contrasena-wifi",
      "/es/verificador-de-contrasenas",
    ],
    parent: ES_HUB,
  },
  ...[8, 12, 16].map<GeneratedPage>((n) => ({
    kind: "password",
    path: `/es/generador-de-contrasenas-de-${n}-caracteres`,
    lang: "es",
    alternate: `/${n}-character-password-generator`,
    title: `Generador de Contraseñas de ${n} Caracteres${SUFFIX}`,
    description: `Genera una contraseña aleatoria de ${n} caracteres con letras, números y símbolos. Se crea en tu navegador y nunca se guarda.`,
    h1: `Generador de contraseñas de ${n} caracteres`,
    intro: `Crea una contraseña aleatoria de ${n} caracteres al instante, sin registro y sin que salga de tu dispositivo.`,
    label: `Contraseñas de ${n} caracteres`,
    preset: preset({ length: n }),
    sections: [
      {
        heading: `¿Cuándo usar una contraseña de ${n} caracteres?`,
        paragraphs: [
          n === 8
            ? "Ocho caracteres es el mínimo que todavía aceptan muchos sitios, pero ya no basta para cuentas importantes. Úsala solo cuando un sistema no permita contraseñas más largas, como algunos portales antiguos o dispositivos del hogar."
            : n === 12
              ? "Doce caracteres es el mínimo moderno que recomiendan la mayoría de las guías de seguridad. Es una buena opción para cuentas del día a día protegidas con verificación en dos pasos."
              : "Dieciséis caracteres es la longitud que recomendamos para tu correo, tu banco, tu almacenamiento en la nube y tu gestor de contraseñas. Con esta longitud, la fuerza bruta queda fuera del alcance de cualquier atacante.",
          `Una contraseña aleatoria de ${n} caracteres con mayúsculas, minúsculas, números y símbolos tiene unos ${bits(n, POOL_FULL)} bits de entropía. Lo importante es que sea aleatoria y que la uses en un solo sitio.`,
        ],
      },
      ES_BODY_HOW,
      ES_BODY_MANAGER,
    ],
    faq: [
      {
        question: `¿Una contraseña de ${n} caracteres es segura?`,
        answer:
          n >= 16
            ? "Sí, si es aleatoria y la usas en un solo sitio."
            : "Es aceptable si el sitio no permite más, pero usa 16 o más caracteres cuando puedas.",
      },
      {
        question: "¿Se guarda la contraseña en algún lugar?",
        answer: "No. Se genera en tu navegador y desaparece cuando cierras la página.",
      },
    ],
    related: [
      "/es/generador-de-contrasenas",
      `/es/generador-de-contrasenas-de-${n === 16 ? 12 : 16}-caracteres`,
      "/es/verificador-de-contrasenas",
      "/es/generador-de-pin",
    ],
    parent: ES_HUB,
  })),
  {
    kind: "pin",
    path: "/es/generador-de-pin",
    lang: "es",
    alternate: "/pin-generator",
    title: `Generador de PIN Aleatorio y Seguro${SUFFIX}`,
    description:
      "Genera un PIN numérico aleatorio de 4, 6 u 8 dígitos en tu navegador, sin patrones fáciles como 1234 o 0000. Nunca se guarda.",
    h1: "Generador de PIN aleatorio",
    intro:
      "Crea un PIN aleatorio para tu teléfono, tu tarjeta o tu caja fuerte. Se genera en tu dispositivo y evita los patrones que todos prueban primero.",
    label: "Generador de PIN",
    sections: [
      {
        heading: "Por qué un PIN aleatorio es mejor",
        paragraphs: [
          "Los PIN que elige una persona se repiten muchísimo: 1234, 0000, 1111, años de nacimiento y fechas. Un atacante con unos pocos intentos prueba esos primero. Un PIN aleatorio reparte las posibilidades por igual entre todas las combinaciones.",
          "Usa 6 dígitos o más siempre que el dispositivo lo permita: un PIN de 6 dígitos tiene un millón de combinaciones, cien veces más que uno de 4.",
        ],
      },
      ES_BODY_HOW,
    ],
    faq: [
      {
        question: "¿Cuántos dígitos debe tener un PIN?",
        answer: "Al menos 6 si el dispositivo lo permite. Un PIN de 4 dígitos solo tiene 10 000 combinaciones.",
      },
      {
        question: "¿Se envía el PIN a algún servidor?",
        answer: "No. Se genera en tu navegador con la Web Crypto API y no se guarda.",
      },
    ],
    related: ["/es/generador-de-contrasenas", "/es/generador-de-contrasena-wifi", "/es/verificador-de-contrasenas"],
    parent: ES_HUB,
  },
  {
    kind: "wifi",
    path: "/es/generador-de-contrasena-wifi",
    lang: "es",
    alternate: "/wifi-password-generator",
    title: `Generador de Contraseña WiFi Segura${SUFFIX}`,
    description:
      "Crea una contraseña WiFi fuerte y fácil de compartir para tu router (WPA2/WPA3). Se genera en tu navegador y nunca se guarda.",
    h1: "Generador de contraseña WiFi",
    intro:
      "Genera una contraseña larga y aleatoria para tu red WiFi y compártela con un código QR. Se crea en tu dispositivo y nunca sale de tu navegador.",
    label: "Contraseña WiFi",
    sections: [
      {
        heading: "Qué contraseña usar en tu router",
        paragraphs: [
          "Para WPA2 y WPA3, usa una contraseña aleatoria de al menos 20 caracteres. Como casi nunca la escribes a mano, puedes hacerla larga sin problema, y compartirla con un código QR desde tu teléfono.",
          "Esta página quita los caracteres que se confunden fácilmente, como l, 1, I, O y 0, para que sea fácil de leer si alguien tiene que escribirla.",
        ],
      },
      ES_BODY_HOW,
    ],
    faq: [
      {
        question: "¿Qué tan larga debe ser una contraseña WiFi?",
        answer: "Al menos 20 caracteres aleatorios. WPA2 y WPA3 aceptan hasta 63.",
      },
      {
        question: "¿Cómo la comparto con mis invitados?",
        answer: "Usa el botón del código QR: tus invitados lo escanean con la cámara del teléfono.",
      },
    ],
    related: ["/es/generador-de-contrasenas", "/es/generador-de-pin", "/es/verificador-de-contrasenas"],
    parent: ES_HUB,
  },
  {
    kind: "checker",
    path: "/es/verificador-de-contrasenas",
    lang: "es",
    alternate: "/password-strength-checker",
    title: `Verificador de Seguridad de Contraseñas${SUFFIX}`,
    description:
      "Comprueba qué tan segura es tu contraseña y si apareció en filtraciones, sin que salga de tu navegador. Gratis y privado.",
    h1: "Verificador de seguridad de contraseñas",
    intro:
      "Escribe una contraseña para ver cuánto tardaría en descifrarse y si apareció en filtraciones conocidas. Todo se calcula en tu navegador.",
    label: "Verificador de contraseñas",
    sections: [
      {
        heading: "Qué revisa este verificador",
        paragraphs: [
          "Calcula la entropía de la contraseña, estima cuánto tardaría un atacante en descifrarla por fuerza bruta y revisa reglas básicas: longitud, mayúsculas y minúsculas, números, símbolos y patrones comunes.",
          "También la compara con Have I Been Pwned usando k-anonimato: solo se envían los primeros cinco caracteres de su hash SHA-1, nunca la contraseña. Si aparece en una filtración, cámbiala en todos los sitios donde la uses.",
        ],
      },
      ES_BODY_MANAGER,
    ],
    faq: [
      {
        question: "¿Es seguro escribir mi contraseña aquí?",
        answer:
          "Sí. El análisis se hace en tu navegador y la contraseña no se envía a ningún servidor. Para la búsqueda de filtraciones solo sale un fragmento de su hash.",
      },
      {
        question: "¿Qué hago si mi contraseña aparece en una filtración?",
        answer: "Cámbiala de inmediato en todos los sitios donde la uses y activa la verificación en dos pasos.",
      },
    ],
    related: ["/es/generador-de-contrasenas", "/es/generador-de-contrasenas-de-16-caracteres", "/es/generador-de-pin"],
    parent: ES_HUB,
  },
];

/* ------------------------------------------------------------------ */
/* Hubs                                                                */
/* ------------------------------------------------------------------ */

const HUB_PAGES: GeneratedPage[] = [
  {
    kind: "hub",
    path: "/password-generators",
    lang: "en",
    title: `Password Generators by Length and Type${SUFFIX}`,
    description:
      "Every SafePass.pro password generator in one place: 8 to 32 characters, no symbols, easy to read, passphrases, PINs and Wi-Fi passwords.",
    h1: "Password generators",
    intro:
      "Pick the generator that matches what the site or device asks for. Every one runs in your browser and never sends your password anywhere.",
    label: "Password generators",
    items: [
      ...LENGTHS.map((n) => `/${n}-character-password-generator`),
      "/password-generator-without-symbols",
      "/easy-to-read-password-generator",
      "/passphrase-generator",
      "/pin-generator",
      "/wifi-password-generator",
      "/password-strength-checker",
    ],
    sections: [
      {
        heading: "Which length should I pick?",
        paragraphs: [
          "Use 16 characters or more for email, banking, cloud storage and your password manager. Twelve to fifteen is fine for everyday accounts protected by two-factor authentication. Go shorter only when a site forces a limit, and longer (20 to 32) for admin accounts, Wi-Fi networks and anything no person types by hand.",
          "If you have to type the password on a TV, console or phone, the easy-to-read generator or a passphrase is easier on your thumbs without giving up much strength.",
        ],
      },
    ],
    faq: [
      {
        question: "Are these generators free?",
        answer: "Yes. There is no sign-up, no limit and nothing is stored.",
      },
      {
        question: "Do the passwords ever leave my device?",
        answer:
          "No. They are generated in your browser. Only the first five characters of a SHA-1 hash are sent to Have I Been Pwned for the breach check.",
      },
    ],
    related: ["/developer-tools", "/best-free-password-managers"],
    parent: { label: "Home", path: "/" },
  },
  {
    kind: "hub",
    path: "/developer-tools",
    lang: "en",
    title: `Secret & Key Generators for Developers${SUFFIX}`,
    description:
      "Generate JWT secrets, AUTH_SECRET, Django and Flask SECRET_KEY, Laravel APP_KEY, WordPress salts and API keys in your browser. Never stored.",
    h1: "Developer secret generators",
    intro:
      "Random secrets for the frameworks you use, in the exact format each one expects, with the matching .env line and CLI command.",
    label: "Developer tools",
    items: SECRET_PAGES.map((p) => p.path),
    sections: [
      {
        heading: "Why generate secrets here",
        paragraphs: [
          "Each tool uses the format and length its framework documents, so you can paste the value straight into .env or your hosting provider's settings. Values come from the Web Crypto API and never leave your browser, and every page also lists the equivalent command if you would rather run it in a terminal.",
          "The same generators are available as a small, dependency-free TypeScript module in the SafePass.pro repository, if you want them in your own scripts.",
        ],
      },
    ],
    faq: [
      {
        question: "Are the secrets logged anywhere?",
        answer: "No. There is no network request that includes them, and no analytics event either.",
      },
    ],
    related: ["/password-generators", "/random-string-generator"],
    parent: { label: "Home", path: "/" },
  },
];

export const GENERATED_PAGES: GeneratedPage[] = [...HUB_PAGES, ...PASSWORD_PAGES, ...SECRET_PAGES, ...ES_PAGES];

export function getGeneratedPage(path: string): GeneratedPage | undefined {
  const normalized = path.endsWith("/") && path.length > 1 ? path.slice(0, -1) : path;
  return GENERATED_PAGES.find((p) => p.path === normalized);
}

/**
 * hreflang twins for pages that are not themselves in GENERATED_PAGES
 * (the existing English tool pages and the homepage).
 */
export const EXTRA_ALTERNATES: Record<string, string> = Object.fromEntries(
  GENERATED_PAGES.filter((p) => p.lang === "es" && p.alternate && !getGeneratedPageRaw(p.alternate)).map((p) => [
    p.alternate!,
    p.path,
  ]),
);

function getGeneratedPageRaw(path: string) {
  return [...HUB_PAGES, ...PASSWORD_PAGES, ...SECRET_PAGES].find((p) => p.path === path);
}

/** Return {en, es} paths for a page that has a twin, else undefined. */
export function getAlternates(path: string): { en: string; es: string } | undefined {
  const normalized = path.endsWith("/") && path.length > 1 ? path.slice(0, -1) : path || "/";
  const page = getGeneratedPage(normalized);
  if (page?.alternate) {
    return page.lang === "es" ? { en: page.alternate, es: page.path } : { en: page.path, es: page.alternate };
  }
  const es = EXTRA_ALTERNATES[normalized];
  return es ? { en: normalized, es } : undefined;
}

export function getPageLang(path: string): Lang {
  const normalized = path.endsWith("/") && path.length > 1 ? path.slice(0, -1) : path;
  return normalized === "/es" || normalized.startsWith("/es/") ? "es" : "en";
}
