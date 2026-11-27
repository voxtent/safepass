// SafePass.pro – unbiased, browser-only generators (Web Crypto).
// No dependencies. Works in browsers and Node 19+. Also published as packages/safepass-generate.

const cryptoObj: Crypto = globalThis.crypto;

export const CHARSETS = {
  upper: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  lower: "abcdefghijklmnopqrstuvwxyz",
  digits: "0123456789",
  symbols: "!@#$%^&*()-_=+[]{};:,.?/~",
  ambiguous: "Il1O0o|`'\"",
} as const;

/** Unbiased random integer in [0, max) using rejection sampling. */
export function randomInt(max: number): number {
  if (max <= 0 || max > 2 ** 32) throw new RangeError("max out of range");
  const limit = Math.floor(2 ** 32 / max) * max;
  const buf = new Uint32Array(1);
  for (;;) {
    cryptoObj.getRandomValues(buf);
    if (buf[0] < limit) return buf[0] % max;
  }
}

export type PasswordOptions = {
  length: number;
  upper?: boolean;
  lower?: boolean;
  digits?: boolean;
  symbols?: boolean;
  excludeAmbiguous?: boolean;
  /** Guarantee at least one char from every enabled set (sites often require this). */
  requireEachSet?: boolean;
};

export function generatePassword(o: PasswordOptions): string {
  const sets: string[] = [];
  const strip = (s: string) =>
    o.excludeAmbiguous ? Array.from(s).filter((c) => !CHARSETS.ambiguous.includes(c)).join("") : s;
  if (o.upper ?? true) sets.push(strip(CHARSETS.upper));
  if (o.lower ?? true) sets.push(strip(CHARSETS.lower));
  if (o.digits ?? true) sets.push(strip(CHARSETS.digits));
  if (o.symbols ?? true) sets.push(strip(CHARSETS.symbols));
  if (!sets.length) throw new Error("Pick at least one character set");
  const all = sets.join("");
  const chars = Array.from({ length: o.length }, () => all[randomInt(all.length)]);
  if ((o.requireEachSet ?? true) && o.length >= sets.length) {
    // Place one char from each set at distinct random positions.
    const positions = shuffle(Array.from({ length: o.length }, (_, i) => i)).slice(0, sets.length);
    sets.forEach((set, i) => (chars[positions[i]] = set[randomInt(set.length)]));
  }
  return chars.join("");
}

export function shuffle<T>(arr: T[]): T[] {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = randomInt(i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/** Entropy in bits for a uniformly random string. */
export const entropyBits = (length: number, poolSize: number) => length * Math.log2(poolSize);

export function randomBytes(n: number): Uint8Array {
  const b = new Uint8Array(n);
  cryptoObj.getRandomValues(b);
  return b;
}

export const toHex = (b: Uint8Array) => Array.from(b, (x) => x.toString(16).padStart(2, "0")).join("");

export function toBase64(b: Uint8Array): string {
  let s = "";
  b.forEach((x) => (s += String.fromCharCode(x)));
  return btoa(s);
}

export const toBase64Url = (b: Uint8Array) =>
  toBase64(b).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");

export type SecretFormat = "hex" | "base64" | "base64url" | "laravel" | "django" | "wordpress";

/** Developer secrets: JWT, Auth.js, Laravel APP_KEY, Django SECRET_KEY, etc. */
export function generateSecret(bytes: number, format: SecretFormat): string {
  switch (format) {
    case "hex":
      return toHex(randomBytes(bytes));
    case "base64":
      return toBase64(randomBytes(bytes));
    case "base64url":
      return toBase64Url(randomBytes(bytes));
    case "laravel":
      return "base64:" + toBase64(randomBytes(32)); // php artisan key:generate equivalent
    case "django": {
      // Same alphabet and length as django.core.management.utils.get_random_secret_key()
      const alphabet = "abcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*(-_=+)";
      return Array.from({ length: 50 }, () => alphabet[randomInt(alphabet.length)]).join("");
    }
    case "wordpress": {
      const alphabet =
        "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()-_[]{}<>~`+=,.;:/?|";
      return Array.from({ length: 64 }, () => alphabet[randomInt(alphabet.length)]).join("");
    }
  }
}

export const uuidV4 = () => cryptoObj.randomUUID();

/** UUID v7 (time-ordered, RFC 9562). */
export function uuidV7(now = Date.now()): string {
  const b = randomBytes(16);
  const ts = BigInt(now);
  for (let i = 0; i < 6; i++) b[i] = Number((ts >> BigInt(8 * (5 - i))) & BigInt(0xff));
  b[6] = (b[6] & 0x0f) | 0x70;
  b[8] = (b[8] & 0x3f) | 0x80;
  const h = toHex(b);
  return `${h.slice(0, 8)}-${h.slice(8, 12)}-${h.slice(12, 16)}-${h.slice(16, 20)}-${h.slice(20)}`;
}

/** Random numeric PIN that avoids the weakest patterns (1234, 0000, 1111, birthdays-like 19xx). */
export function generatePin(length: number, avoidWeak = true): string {
  for (;;) {
    const pin = Array.from({ length }, () => String(randomInt(10))).join("");
    if (!avoidWeak) return pin;
    const allSame = /^(\d)\1+$/.test(pin);
    const seq = "0123456789012345".includes(pin) || "9876543210987654".includes(pin);
    const year = length === 4 && /^(19|20)\d\d$/.test(pin);
    if (!allSame && !seq && !year) return pin;
  }
}

/** All 8 wp-config.php keys/salts, ready to paste. */
export function wordpressSalts(): string {
  const names = ["AUTH_KEY", "SECURE_AUTH_KEY", "LOGGED_IN_KEY", "NONCE_KEY", "AUTH_SALT", "SECURE_AUTH_SALT", "LOGGED_IN_SALT", "NONCE_SALT"];
  return names
    .map((n) => `define('${n}', '${generateSecret(0, "wordpress").replace(/['\\]/g, "")}');`)
    .join("\n");
}
