export interface PasswordCheck {
  label: string;
  ok: boolean;
}

export interface PasswordAnalysis {
  verdict: string;
  entropy: number;
  crackTime: string;
  color: string;
  checks: PasswordCheck[];
  segments: number;
}

function humanizeCrackTime(seconds: number): string {
  if (!isFinite(seconds) || seconds > 3.15e25) return "uncrackable";
  if (seconds < 1) return "instantly";
  if (seconds < 60) return `${Math.floor(seconds)} sec`;
  if (seconds < 3600) return `${Math.floor(seconds / 60)} min`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)} hours`;
  if (seconds < 2592000) return `${Math.floor(seconds / 86400)} days`;
  if (seconds < 31536000) return `${Math.floor(seconds / 2592000)} months`;
  const years = seconds / 31536000;
  const tiers: [number, string][] = [
    [1e15, "Qa"],
    [1e12, "T"],
    [1e9, "B"],
    [1e6, "M"],
    [1e3, "K"],
  ];
  for (const [v, suffix] of tiers) {
    if (years >= v) {
      const n = years / v;
      return `${n >= 100 ? Math.floor(n) : n.toFixed(1)}${suffix} years`;
    }
  }
  return `${Math.floor(years)} years`;
}

/** Client-side strength analysis for the landing-page password tester. */
export function analyzePassword(pw: string): PasswordAnalysis {
  const checks: PasswordCheck[] = [
    { label: "12+ characters", ok: pw.length >= 12 },
    { label: "Mix of upper & lowercase", ok: /[A-Z]/.test(pw) && /[a-z]/.test(pw) },
    { label: "Contains numbers", ok: /[0-9]/.test(pw) },
    { label: "Contains symbols", ok: /[^A-Za-z0-9]/.test(pw) },
    {
      label: "No common patterns",
      ok: !!pw && !/123|password|qwerty|abc|admin|letmein|(.)\1{2,}/i.test(pw),
    },
  ];

  if (!pw) {
    return {
      verdict: "None",
      entropy: 0,
      crackTime: "—",
      color: "bg-[#1C3626]",
      checks,
      segments: 0,
    };
  }

  let poolSize = 0;
  if (/[A-Z]/.test(pw)) poolSize += 26;
  if (/[a-z]/.test(pw)) poolSize += 26;
  if (/[0-9]/.test(pw)) poolSize += 10;
  if (/[^A-Za-z0-9]/.test(pw)) poolSize += 32;

  const ent = poolSize === 0 ? 0 : pw.length * Math.log2(poolSize);
  const seconds = Math.pow(2, ent) / 2 / 1e10;
  const crackTime = humanizeCrackTime(seconds);

  let verdict = "Very Weak";
  let color = "bg-red-500";
  let segments = 1;
  if (ent > 100) {
    verdict = "Very Strong";
    color = "bg-[#4CAF50]";
    segments = 5;
  } else if (ent > 80) {
    verdict = "Strong";
    color = "bg-[#A5D6A7]";
    segments = 4;
  } else if (ent > 60) {
    verdict = "Fair";
    color = "bg-[#FFD54F]";
    segments = 3;
  } else if (ent > 40) {
    verdict = "Weak";
    color = "bg-[#C17D5A]";
    segments = 2;
  }

  if (!checks[4].ok && segments > 2) {
    verdict = "Weak";
    color = "bg-[#C17D5A]";
    segments = 2;
  }

  return { verdict, entropy: Math.floor(ent), crackTime, color, checks, segments };
}

export function estimateEntropyBits(
  mode: "random" | "memorable" | "pin",
  opts: {
    length: number;
    uppercase: boolean;
    lowercase: boolean;
    numbers: boolean;
    symbols: boolean;
    wordCount: number;
    pinLength: number;
    wordListSize?: number;
    addNumber?: boolean;
  },
): number {
  if (mode === "random") {
    let poolSize = 0;
    if (opts.uppercase) poolSize += 26;
    if (opts.lowercase) poolSize += 26;
    if (opts.numbers) poolSize += 10;
    if (opts.symbols) poolSize += 32;
    if (poolSize === 0 || opts.length === 0) return 0;
    return Math.floor(opts.length * Math.log2(poolSize));
  }
  if (mode === "memorable") {
    const listSize = opts.wordListSize ?? 7776;
    let bits = opts.wordCount * Math.log2(listSize);
    if (opts.addNumber) bits += Math.log2(90);
    return Math.floor(bits);
  }
  return Math.floor(opts.pinLength * Math.log2(10));
}

export function entropyToStrengthLabel(entropy: number): { label: string; segments: number } {
  if (entropy > 120) return { label: "Very Strong", segments: 4 };
  if (entropy > 80) return { label: "Strong", segments: 3 };
  if (entropy > 50) return { label: "Moderate", segments: 2 };
  if (entropy === 0) return { label: "None", segments: 0 };
  return { label: "Weak", segments: 1 };
}
