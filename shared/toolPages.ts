/**
 * Single source of truth for the dedicated tool landing pages (password
 * generators with specific presets, plus the strength checker). Used by:
 *   - client/src/lib/siteRoutes.ts  -> sitemap.xml + llms.txt + SSR meta
 *   - server/ssr.tsx                -> per-route JSON-LD (SoftwareApplication,
 *                                      FAQPage, BreadcrumbList)
 *   - client/src/pages/tools/*      -> on-page H1, intro, FAQ (so visible
 *                                      content matches the structured data)
 *
 * Each page reuses the same client-side generator/strength logic as the
 * homepage, so nothing here changes the non-server, privacy-first behavior.
 */

export interface ToolFaq {
  question: string;
  answer: string;
}

export interface ToolPage {
  /** Route path, e.g. "/passphrase-generator". */
  path: string;
  /** Full <title> including the " | SafePass.pro" suffix. */
  title: string;
  /** On-page H1. */
  h1: string;
  /** Meta description (120-160 chars). */
  description: string;
  /** Short answer-first paragraph shown under the H1 (BLUF). */
  intro: string;
  /** Short label for nav/sitemap/llms link text. */
  label: string;
  /** Breadcrumb leaf label. */
  breadcrumbLabel: string;
  /** schema.org SoftwareApplication.applicationSubCategory. */
  applicationSubCategory: string;
  /** SoftwareApplication.name (the tool's product name). */
  appName: string;
  /** Feature bullets for SoftwareApplication.featureList. */
  featureList: string[];
  keywords: string[];
  /** Visible FAQ + FAQPage JSON-LD (kept in sync by construction). */
  faq: ToolFaq[];
}

const PASSPHRASE_GENERATOR: ToolPage = {
  path: "/passphrase-generator",
  title: "Passphrase Generator – Random Memorable Passphrases | SafePass.pro",
  h1: "Passphrase Generator",
  description:
    "Free passphrase generator: create strong, memorable multi-word passphrases (diceware style) in your browser. Easy to type, hard to crack, never stored.",
  intro:
    "Generate a strong, memorable passphrase like maple-river-cobalt-frost-42 right in your browser. Each word is picked with cryptographically secure randomness from the EFF wordlist, so the result is easy to remember but hard to crack — and it never touches our servers.",
  label: "Passphrase Generator",
  breadcrumbLabel: "Passphrase Generator",
  applicationSubCategory: "PasswordManagementApplication",
  appName: "SafePass.pro Passphrase Generator",
  featureList: [
    "Diceware-style multi-word passphrase generation",
    "Cryptographically secure word selection from the EFF wordlist",
    "Adjustable word count (3-10 words)",
    "Memorable and easy-to-read styles",
    "Real-time strength analysis and breach checking",
    "Runs entirely in your browser — nothing is stored",
  ],
  keywords: [
    "passphrase generator",
    "diceware generator",
    "random passphrase",
    "memorable password generator",
    "word password generator",
  ],
  faq: [
    {
      question: "What is a passphrase and why is it more secure?",
      answer:
        "A passphrase is a password made of several random words, such as maple-river-cobalt-frost. Because each extra word from a large wordlist adds roughly 12-13 bits of entropy, a four- or five-word passphrase is extremely hard to crack while still being far easier to type and remember than a random character string.",
    },
    {
      question: "How many words should my passphrase have?",
      answer:
        "Four words is a strong baseline for most accounts; use five or six words for high-value logins like email, banking, or your password manager master password. SafePass.pro lets you choose between 3 and 10 words.",
    },
    {
      question: "Is this passphrase generator really non-server?",
      answer:
        "Yes. Passphrases are generated locally in your browser using the device's secure random number generator. The plain-text passphrase is never sent to or stored on SafePass.pro servers. Only a privacy-preserving k-anonymity hash is used for the optional breach check.",
    },
    {
      question: "Can I type a passphrase faster than a random password?",
      answer:
        "Usually yes. Whole words are easier to read aloud, remember, and type on phones and TVs than a dense string of symbols, which is why passphrases are ideal for devices where typing is awkward.",
    },
  ],
};

const WIFI_PASSWORD_GENERATOR: ToolPage = {
  path: "/wifi-password-generator",
  title: "Wi-Fi Password Generator – Strong Router Passwords | SafePass.pro",
  h1: "Wi-Fi Password Generator",
  description:
    "Free Wi-Fi password generator with QR share to phone: create a strong WPA2/WPA3 router password in your browser and scan it onto guest devices—never stored.",
  intro:
    "Create a strong, random Wi-Fi password for your router or hotspot — generated entirely in your browser and never stored. Tap the QR icon to send the password to a guest's phone in seconds (no typing a 20-character key on a tiny keyboard). WPA2 and WPA3 accept up to 63 characters.",
  label: "Wi-Fi Password Generator",
  breadcrumbLabel: "Wi-Fi Password Generator",
  applicationSubCategory: "PasswordManagementApplication",
  appName: "SafePass.pro Wi-Fi Password Generator",
  featureList: [
    "Strong random Wi-Fi (WPA2/WPA3) password generation",
    "QR code share to phone — scan instead of typing the password",
    "Adjustable length up to 63 characters",
    "Optional no-similar-characters mode for easy typing on TVs and consoles",
    "Cryptographically secure randomness in the browser",
    "Real-time strength analysis and breach checking",
    "Nothing is stored on our servers",
  ],
  keywords: [
    "wifi password generator",
    "share wifi password qr code",
    "send wifi password to phone",
    "router password generator",
    "wpa2 password generator",
    "strong wifi password",
    "network password generator",
  ],
  faq: [
    {
      question: "How do I share my Wi-Fi password with guests without typing it?",
      answer:
        "Generate a password on this page, then tap the QR code icon above the result. Your guest opens their phone camera, scans the code, and copies the password — no one reads a long random string aloud or pecks it in character by character. The QR is built locally in your browser and is never uploaded to our servers.",
    },
    {
      question: "How long should a Wi-Fi password be?",
      answer:
        "Use at least 20 characters for a home network; WPA2 and WPA3 support up to 63 characters. A long, random Wi-Fi key is effectively impossible to brute-force, so length is the most important factor.",
    },
    {
      question: "What characters can I use in a Wi-Fi password?",
      answer:
        "WPA2/WPA3 passphrases accept printable ASCII characters, including letters, numbers, and symbols. If you'll type the key on a TV, console, or smart device, enable the no-similar-characters option to avoid confusing 0/O and 1/l/I.",
    },
    {
      question: "Is this Wi-Fi password generator safe to use?",
      answer:
        "Yes. The password is generated locally in your browser with a cryptographically secure random number generator and is never transmitted to or stored on SafePass.pro servers.",
    },
    {
      question: "How do I change my router's Wi-Fi password?",
      answer:
        "Sign in to your router's admin page (often 192.168.0.1 or 192.168.1.1), open the wireless or Wi-Fi settings, paste the generated password into the WPA2/WPA3 key field, and save. You'll need to reconnect your devices with the new password.",
    },
  ],
};

const PIN_GENERATOR: ToolPage = {
  path: "/pin-generator",
  title: "Random PIN Generator – 4, 6 & 8 Digit PIN Codes | SafePass.pro",
  h1: "Random PIN Generator",
  description:
    "Free random PIN generator: create secure 4, 6, or 8-digit PIN codes in your browser. Cryptographically random, no patterns, never stored.",
  intro:
    "Generate a secure, truly random PIN code — 4, 6, 8 digits or more — right in your browser. Unlike a memorable date or 1234, these PINs use cryptographically secure randomness with no predictable patterns, and nothing is ever stored on our servers.",
  label: "PIN Generator",
  breadcrumbLabel: "PIN Generator",
  applicationSubCategory: "AuthenticationApplication",
  appName: "SafePass.pro PIN Generator",
  featureList: [
    "Random numeric PIN generation (3-12 digits)",
    "Cryptographically secure randomness with no predictable patterns",
    "One-click copy and regenerate",
    "Optional no-sequential and no-duplicate digits",
    "Runs entirely in the browser — nothing is stored",
  ],
  keywords: [
    "pin generator",
    "random pin generator",
    "4 digit pin generator",
    "6 digit pin generator",
    "random number pin",
  ],
  faq: [
    {
      question: "Why not just pick my own PIN?",
      answer:
        "People tend to choose predictable PINs — birthdays, 1234, or 0000 — which attackers try first. A randomly generated PIN has no link to your personal information, making it far harder to guess.",
    },
    {
      question: "How many digits should my PIN have?",
      answer:
        "Use at least 6 digits where the device or service allows it. A 6-digit PIN has a million combinations versus only ten thousand for 4 digits, which meaningfully slows down guessing attacks.",
    },
    {
      question: "Is a random PIN actually secure?",
      answer:
        "A random PIN is only as strong as its length, since the digit set is small. Pair a longer PIN with a device lockout (which limits guesses) and never reuse the same PIN across your phone, cards, and accounts.",
    },
    {
      question: "Does SafePass.pro store the PIN I generate?",
      answer:
        "No. Every PIN is generated locally in your browser and is never sent to or stored on our servers.",
    },
  ],
};

const PASSWORD_STRENGTH_CHECKER: ToolPage = {
  path: "/password-strength-checker",
  title: "Password Strength Checker – Test Your Password | SafePass.pro",
  h1: "Password Strength Checker",
  description:
    "Free password strength checker: test how strong your password is and whether it has been exposed in a data breach — all in your browser, nothing stored.",
  intro:
    "Test how strong your password is and whether it has appeared in a known data breach — instantly and privately. The check runs entirely in your browser; your password is never sent to or stored on our servers, and the optional breach lookup only sends a partial, anonymized hash.",
  label: "Strength Checker",
  breadcrumbLabel: "Password Strength Checker",
  applicationSubCategory: "PasswordManagementApplication",
  appName: "SafePass.pro Password Strength Checker",
  featureList: [
    "Instant password strength scoring",
    "Have I Been Pwned breach check using k-anonymity",
    "Entropy-aware analysis of passwords and passphrases",
    "Runs entirely in the browser — your password is never uploaded",
    "Actionable tips to improve weak passwords",
  ],
  keywords: [
    "password strength checker",
    "test password strength",
    "how strong is my password",
    "password checker",
    "password security test",
  ],
  faq: [
    {
      question: "Is it safe to type my real password into this checker?",
      answer:
        "Yes. The strength analysis happens entirely in your browser and your password is never sent to or stored on SafePass.pro servers. For the breach check, only the first five characters of your password's SHA-1 hash are sent to Have I Been Pwned using the k-anonymity model, so the full password and even its full hash never leave your device.",
    },
    {
      question: "What makes a password strong?",
      answer:
        "Length is the biggest factor: aim for at least 16 characters, or a passphrase of four or more random words. Combine multiple character types, avoid dictionary words and personal information, and never reuse a password across accounts.",
    },
    {
      question: "My password was found in a breach — what should I do?",
      answer:
        "Stop using it immediately and replace it with a freshly generated, unique password on every account where you used it. A password found in a breach is actively used in credential-stuffing attacks, regardless of how complex it looks.",
    },
    {
      question: "What does the strength score mean?",
      answer:
        "The score reflects estimated resistance to guessing based on length, character variety, and structure. A 'strong' or 'very strong' result means the password is hard to crack, but you should still confirm it has not appeared in a breach.",
    },
  ],
};

export const TOOL_PAGES: ToolPage[] = [
  PASSPHRASE_GENERATOR,
  WIFI_PASSWORD_GENERATOR,
  PIN_GENERATOR,
  PASSWORD_STRENGTH_CHECKER,
];

export function getToolPage(path: string): ToolPage | undefined {
  const normalized =
    path.endsWith("/") && path.length > 1 ? path.slice(0, -1) : path;
  return TOOL_PAGES.find((tool) => tool.path === normalized);
}
