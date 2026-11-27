import rawWordlist from "./eff_large_wordlist.txt?raw";

/**
 * EFF "large" diceware wordlist (7,776 words). These words were specifically
 * curated to be easy to read, easy to type, and easy to remember, which makes
 * them ideal for passphrase generation.
 *
 * Source format is "<dice-code>\t<word>" per line; we keep only the word.
 */
export const WORDLIST: readonly string[] = rawWordlist
  .split("\n")
  .map((line) => {
    const parts = line.trim().split(/\s+/);
    return parts[parts.length - 1] ?? "";
  })
  .filter((word) => word.length > 0);
