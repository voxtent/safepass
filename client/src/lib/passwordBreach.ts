/**
 * Utilities for checking if a password has been exposed in data breaches
 * Using the "Have I Been Pwned" API with k-anonymity
 */

async function sha1Hash(str: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(str);
  const buffer = await crypto.subtle.digest("SHA-1", data);
  return Array.from(new Uint8Array(buffer))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("")
    .toUpperCase();
}

export type BreachResult =
  | { status: "safe" }
  | { status: "breached"; occurences: number }
  /** Network/API failure — breach status is unknown (not the same as "safe") */
  | { status: "unavailable" };

export async function checkPasswordBreach(password: string): Promise<BreachResult> {
  try {
    const hash = await sha1Hash(password);

    const prefix = hash.substring(0, 5);
    const suffix = hash.substring(5);

    const response = await fetch(`https://api.pwnedpasswords.com/range/${prefix}`, {
      headers: {
        "Add-Padding": "true",
      },
    });

    if (!response.ok) {
      return { status: "unavailable" };
    }

    const text = await response.text();

    const match = text
      .split("\n")
      .map((line) => line.split(":"))
      .find(([hashSuffix]) => hashSuffix.trim() === suffix);

    if (match) {
      return {
        status: "breached",
        occurences: parseInt(match[1].trim(), 10),
      };
    }

    return { status: "safe" };
  } catch (error) {
    console.error("Error checking password breach:", error);
    return { status: "unavailable" };
  }
}
