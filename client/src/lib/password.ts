// Lazily-loaded EFF wordlist. Kept out of the main bundle (~46 KB gzip) and
// fetched on demand the first time a passphrase mode (easyToRead/memorable) is
// used. Call `ensureWordlist()` before generating a passphrase.
let WORDLIST: readonly string[] = [];

// Minimal fallback so passphrase generation never breaks if the wordlist chunk
// has not loaded yet (it is always preloaded by the UI before generating).
const FALLBACK_WORDS = [
  'apple', 'river', 'tiger', 'cloud', 'maple', 'stone', 'ember', 'frost',
  'meadow', 'harbor', 'lantern', 'pepper', 'violet', 'cobalt', 'walnut', 'breeze',
] as const;

/** Load the full EFF wordlist chunk on demand and cache it. */
export async function ensureWordlist(): Promise<void> {
  if (WORDLIST.length > 0) return;
  const module = await import("./wordlist");
  WORDLIST = module.WORDLIST;
}

// Function to generate cryptographically secure random values
function getRandomValues(length: number): Uint32Array {
  return crypto.getRandomValues(new Uint32Array(length));
}

/**
 * Unbiased random integer in [0, maxExclusive) using rejection sampling on the
 * crypto RNG. Avoids the modulo bias of `random % n`.
 */
function secureRandomInt(maxExclusive: number): number {
  if (maxExclusive <= 0) return 0;
  const maxUint = 0xffffffff;
  const limit = maxUint - (maxUint % maxExclusive);
  let value: number;
  do {
    value = getRandomValues(1)[0];
  } while (value >= limit);
  return value % maxExclusive;
}

const CHAR_SETS = {
  uppercase: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
  lowercase: 'abcdefghijklmnopqrstuvwxyz',
  numbers: '0123456789',
  symbols: '!@#$%^&*()_+-=[]{}|;:,.<>?',
  easyToRead: 'abcdefghijkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789', // Removed similar looking characters
  memorable: 'aeiouAEIOUbcdfghjklmnpqrstvwxyzBCDFGHJKLMNPQRSTVWXYZ23456789'
} as const;

// Characters that look similar
const SIMILAR_CHARS = ['i', 'l', '1', 'L', 'o', '0', 'O'];

// Characters that are sequential
const SEQUENTIAL_PATTERNS = [
  'abcdefghijklmnopqrstuvwxyz',
  'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
  '0123456789'
];

// Passphrase tuning
const PASSPHRASE_SEPARATOR = '-';
const DEFAULT_WORD_COUNT = 4;
const MIN_WORD_COUNT = 3;
const MAX_WORD_COUNT = 10;

export type PasswordOptions = {
  length: number;
  uppercase: boolean;
  lowercase: boolean;
  numbers: boolean;
  symbols: boolean;
  noSimilarCharacters: boolean;
  noDuplicates: boolean;
  noSequential: boolean;
  easyToRead: boolean;
  memorable: boolean;
  /** Number of words used when generating a passphrase (easyToRead/memorable modes). */
  wordCount?: number;
  /** Guarantee at least one character from every enabled set (default true). */
  requireEachSet?: boolean;
};

function hasSequentialCharacters(password: string): boolean {
  for (const pattern of SEQUENTIAL_PATTERNS) {
    for (let i = 0; i < password.length - 2; i++) {
      const slice = password.slice(i, i + 3);
      if (pattern.includes(slice)) return true;
    }
  }
  return false;
}

function removeSimilarCharacters(chars: string): string {
  return chars.split('').filter(char => !SIMILAR_CHARS.includes(char)).join('');
}

function capitalize(word: string): string {
  return word.charAt(0).toUpperCase() + word.slice(1);
}

/**
 * Generate a word-based passphrase from the EFF wordlist. Used for the
 * "memorable" and "easy to read" modes, where the goal is something a human
 * can actually remember rather than a dense character string.
 *
 * - easy to read: lowercase words (simplest to read aloud and type)
 * - memorable:    Capitalized words (Title-Case reads naturally)
 *
 * A trailing two-digit number is appended so the passphrase still satisfies
 * sites that require a digit, without meaningfully hurting memorability.
 */
export function generatePassphrase(options: PasswordOptions): string {
  const requested = options.wordCount ?? DEFAULT_WORD_COUNT;
  const count = Math.max(MIN_WORD_COUNT, Math.min(requested, MAX_WORD_COUNT));

  const list = WORDLIST.length > 0 ? WORDLIST : FALLBACK_WORDS;

  const words: string[] = [];
  for (let i = 0; i < count; i++) {
    const word = list[secureRandomInt(list.length)] ?? 'correct';
    words.push(options.memorable ? capitalize(word) : word);
  }

  const trailingNumber = secureRandomInt(90) + 10; // 10–99
  return words.join(PASSPHRASE_SEPARATOR) + PASSPHRASE_SEPARATOR + trailingNumber;
}

/** True when the password has at least one character from each enabled set. */
function containsEveryEnabledSet(password: string, options: PasswordOptions): boolean {
  const enabled = (["uppercase", "lowercase", "numbers", "symbols"] as const).filter((k) => options[k]);
  if (password.length < enabled.length) return true;
  return enabled.every((k) => Array.from(password).some((c) => CHAR_SETS[k].includes(c)));
}

export function generatePassword(options: PasswordOptions): string {
  // Word-based modes produce a memorable passphrase instead of a character soup.
  if (options.easyToRead || options.memorable) {
    return generatePassphrase(options);
  }

  let chars = '';

  if (options.uppercase) chars += CHAR_SETS.uppercase;
  if (options.lowercase) chars += CHAR_SETS.lowercase;
  if (options.numbers) chars += CHAR_SETS.numbers;
  if (options.symbols) chars += CHAR_SETS.symbols;

  if (chars.length === 0) {
    chars = CHAR_SETS.lowercase + CHAR_SETS.numbers;
  }

  if (options.noSimilarCharacters) {
    chars = removeSimilarCharacters(chars);
  }

  let password: string;
  let attempts = 0;
  const maxAttempts = 100;

  do {
    const charArray: string[] = [];

    for (let i = 0; i < options.length; i++) {
      const randomIndex = secureRandomInt(chars.length);
      const char = chars[randomIndex];

      if (options.noDuplicates && charArray.includes(char)) {
        // If we need unique characters and this one is already used,
        // try to find another one
        for (let j = 0; j < chars.length; j++) {
          const newChar = chars[(randomIndex + j) % chars.length];
          if (!charArray.includes(newChar)) {
            charArray.push(newChar);
            break;
          }
        }
      } else {
        charArray.push(char);
      }
    }

    password = charArray.join('');
    attempts++;
  } while (
    attempts < maxAttempts &&
    ((options.noSequential && hasSequentialCharacters(password)) ||
    (options.noDuplicates && new Set(password).size !== password.length) ||
    ((options.requireEachSet ?? true) && !containsEveryEnabledSet(password, options)))
  );

  return password;
}

export function calculatePasswordStrength(password: string): {
  score: number;
  label: 'weak' | 'medium' | 'strong' | 'very-strong';
  color: string;
} {
  let score = 0;

  // A passphrase (multiple separated words) is strong by construction: each
  // extra word from the 7,776-word list adds ~12.9 bits of entropy. Detect it
  // as 3+ purely-alphabetic word tokens so random character strings that happen
  // to contain a hyphen are not misclassified.
  const wordTokens = password.split(/[-_\s]+/).filter((w) => /^[A-Za-z]{3,}$/.test(w));
  if (wordTokens.length >= 3) {
    const normalized = (wordTokens.length >= 5 ? 4 : wordTokens.length >= 4 ? 3 : 2) as 2 | 3 | 4;
    const strengthMap = {
      2: { label: 'medium' as const, color: 'bg-yellow-500' },
      3: { label: 'strong' as const, color: 'bg-green-500' },
      4: { label: 'very-strong' as const, color: 'bg-emerald-500' },
    };
    return { score: normalized, ...strengthMap[normalized] };
  }

  // Length
  if (password.length >= 8) score += 1;
  if (password.length >= 12) score += 1;
  if (password.length >= 16) score += 1;

  // Character types
  if (/[A-Z]/.test(password)) score += 1;
  if (/[a-z]/.test(password)) score += 1;
  if (/[0-9]/.test(password)) score += 1;
  if (/[^A-Za-z0-9]/.test(password)) score += 1;

  // Variety of characters
  const uniqueChars = new Set(password).size;
  if (uniqueChars >= password.length * 0.8) score += 1;

  const strengthMap = {
    0: { label: 'weak' as const, color: 'bg-red-500' },
    1: { label: 'weak' as const, color: 'bg-red-500' },
    2: { label: 'medium' as const, color: 'bg-yellow-500' },
    3: { label: 'strong' as const, color: 'bg-green-500' },
    4: { label: 'very-strong' as const, color: 'bg-emerald-500' }
  };

  const normalized = Math.min(Math.floor(score / 2), 4) as 0 | 1 | 2 | 3 | 4;
  return {
    score: normalized,
    ...strengthMap[normalized]
  };
}
