import { useState, useEffect, useRef, useCallback, useMemo } from "react";
import {
  Copy,
  Check,
  RefreshCw,
  Download,
  ChevronDown,
  ArrowRight,
  Eye,
  EyeOff,
  QrCode,
  X,
} from "lucide-react";
import { Link, useLocation } from "wouter";
import { SEO } from "@/components/SEO";
import { ManagerTip } from "@/components/ManagerTip";
import { LandingNav } from "@/components/layout/LandingNav";
import { LandingFooter } from "@/components/layout/LandingFooter";
import { ExportDialog } from "@/components/ExportDialog";
import { QrModal } from "@/components/landing/QrModal";
import { ColoredPassword, scrollToSection } from "@/components/landing/landingUtils";
import {
  PasswordOptions,
  generatePassword,
  ensureWordlist,
} from "@/lib/password";
import { checkPasswordBreach, type BreachResult } from "@/lib/passwordBreach";
import {
  analyzePassword,
  entropyToStrengthLabel,
  estimateEntropyBits,
} from "@/lib/passwordAnalysis";
import { FAQ_ITEMS } from "@shared/faq";
import { TOOL_PAGES } from "@shared/toolPages";
import { BLOG_POSTS } from "@/lib/blogPosts";
import { HOME_DESCRIPTION, HOME_TITLE } from "@shared/homeMeta";
import { useToast } from "@/hooks/use-toast";

type GeneratorMode = "random" | "memorable" | "pin";

function buildOptions(
  mode: GeneratorMode,
  length: number,
  charOpts: { uppercase: boolean; lowercase: boolean; numbers: boolean; symbols: boolean },
  wordCount: number,
  pinLength: number,
  advanced: { noSimilarCharacters: boolean; noDuplicates: boolean; noSequential: boolean },
): PasswordOptions {
  if (mode === "memorable") {
    return {
      length: 16,
      uppercase: false,
      lowercase: false,
      numbers: false,
      symbols: false,
      easyToRead: false,
      memorable: true,
      wordCount,
      ...advanced,
    };
  }
  if (mode === "pin") {
    return {
      length: pinLength,
      uppercase: false,
      lowercase: false,
      numbers: true,
      symbols: false,
      easyToRead: false,
      memorable: false,
      wordCount: 4,
      noSimilarCharacters: false,
      noDuplicates: advanced.noDuplicates,
      noSequential: advanced.noSequential,
    };
  }
  return {
    length,
    ...charOpts,
    easyToRead: false,
    memorable: false,
    wordCount: 4,
    ...advanced,
  };
}

export default function Home() {
  const [location] = useLocation();
  const { toast } = useToast();
  const [mode, setMode] = useState<GeneratorMode>("random");
  const [password, setPassword] = useState("");
  const [copied, setCopied] = useState(false);
  const [copiedDev, setCopiedDev] = useState<string | null>(null);
  const [advancedOpen, setAdvancedOpen] = useState(false);
  const [qrModalOpen, setQrModalOpen] = useState(false);
  const [isCheckingBreach, setIsCheckingBreach] = useState(false);
  const [breachResult, setBreachResult] = useState<BreachResult | null>(null);

  const [length, setLength] = useState(16);
  const [charOpts, setCharOpts] = useState({
    uppercase: true,
    lowercase: true,
    numbers: true,
    symbols: true,
  });
  const [wordCount, setWordCount] = useState(4);
  const [pinLength, setPinLength] = useState(6);
  const [advanced, setAdvanced] = useState({
    noSimilarCharacters: false,
    noDuplicates: false,
    noSequential: false,
  });

  const [isBulk, setIsBulk] = useState(false);
  const [bulkCount, setBulkCount] = useState(10);
  const [bulkPasswords, setBulkPasswords] = useState<string[]>([]);

  const [testPassword, setTestPassword] = useState("");
  const [showTestPassword, setShowTestPassword] = useState(false);
  const [testBreachResult, setTestBreachResult] = useState<BreachResult | null>(null);
  const [isCheckingTestBreach, setIsCheckingTestBreach] = useState(false);
  const testDebounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [devUuid, setDevUuid] = useState("");
  const [devHex, setDevHex] = useState("");
  const [devApiKey, setDevApiKey] = useState("");

  const options = useMemo(
    () => buildOptions(mode, length, charOpts, wordCount, pinLength, advanced),
    [mode, length, charOpts, wordCount, pinLength, advanced],
  );

  useEffect(() => {
    const id = window.location.hash.replace(/^#/, "");
    if (id) {
      requestAnimationFrame(() => scrollToSection(id));
    }
  }, [location]);

  const checkBreaches = useCallback(async (pwd: string) => {
    if (!pwd) return;
    setIsCheckingBreach(true);
    setBreachResult(null);
    try {
      setBreachResult(await checkPasswordBreach(pwd));
    } catch {
      setBreachResult({ status: "unavailable" });
    } finally {
      setIsCheckingBreach(false);
    }
  }, []);

  const generateOne = useCallback(async () => {
    if (options.memorable) await ensureWordlist();
    return generatePassword(options);
  }, [options]);

  const regenerate = useCallback(async () => {
    if (mode === "random" && isBulk) {
      if (options.memorable) await ensureWordlist();
      const list: string[] = [];
      for (let i = 0; i < bulkCount; i++) {
        list.push(generatePassword(options));
      }
      setBulkPasswords(list);
      setPassword(list[0] ?? "");
      if (list[0]) checkBreaches(list[0]);
    } else {
      const pwd = await generateOne();
      setPassword(pwd);
      setBulkPasswords([]);
      checkBreaches(pwd);
    }
    setCopied(false);
  }, [mode, isBulk, bulkCount, options, generateOne, checkBreaches]);

  useEffect(() => {
    regenerate();
  }, [options, mode, isBulk, bulkCount]);

  useEffect(() => {
    if (testDebounceRef.current) clearTimeout(testDebounceRef.current);
    if (!testPassword) {
      setTestBreachResult(null);
      setIsCheckingTestBreach(false);
      return;
    }
    setIsCheckingTestBreach(true);
    setTestBreachResult(null);
    testDebounceRef.current = setTimeout(async () => {
      try {
        setTestBreachResult(await checkPasswordBreach(testPassword));
      } catch {
        setTestBreachResult({ status: "unavailable" });
      } finally {
        setIsCheckingTestBreach(false);
      }
    }, 600);
    return () => {
      if (testDebounceRef.current) clearTimeout(testDebounceRef.current);
    };
  }, [testPassword]);

  const generateDevUuid = useCallback(() => setDevUuid(crypto.randomUUID()), []);
  const generateDevHex = useCallback(() => {
    const arr = new Uint8Array(16);
    crypto.getRandomValues(arr);
    setDevHex(Array.from(arr, (b) => b.toString(16).padStart(2, "0")).join(""));
  }, []);
  const generateDevApiKey = useCallback(() => {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    const arr = new Uint8Array(32);
    crypto.getRandomValues(arr);
    setDevApiKey("sk_live_" + Array.from(arr, (b) => chars[b % chars.length]).join(""));
  }, []);

  useEffect(() => {
    generateDevUuid();
    generateDevHex();
    generateDevApiKey();
  }, [generateDevUuid, generateDevHex, generateDevApiKey]);

  const entropy = estimateEntropyBits(mode, {
    length,
    ...charOpts,
    wordCount,
    pinLength,
    addNumber: true,
  });
  const { label: strengthLabel, segments: segmentsLit } = entropyToStrengthLabel(entropy);
  const analysis = analyzePassword(testPassword);

  const breachStatusText = useMemo(() => {
    if (isCheckingBreach) return "Checking Have I Been Pwned…";
    if (breachResult?.status === "breached")
      return `Found in ${breachResult.occurences.toLocaleString()} breaches — regenerate`;
    if (breachResult?.status === "unavailable") return "Breach check unavailable";
    if (breachResult?.status === "safe") return "No breaches found";
    return mode === "memorable"
      ? `Easy to remember, hard to crack — Entropy: ~${entropy} bits — ${strengthLabel}`
      : `Entropy: ${entropy} bits — ${strengthLabel}`;
  }, [isCheckingBreach, breachResult, mode, entropy, strengthLabel]);

  const handleCopy = async () => {
    if (!password) return;
    await navigator.clipboard.writeText(password);
    setCopied(true);
    toast({ title: "Copied!", description: "Password copied to clipboard" });
    setTimeout(() => setCopied(false), 2000);
  };

  const handleCopyBulk = async () => {
    if (bulkPasswords.length === 0) return;
    await navigator.clipboard.writeText(bulkPasswords.join("\n"));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadBulk = () => {
    if (bulkPasswords.length === 0) return;
    const blob = new Blob([bulkPasswords.join("\n")], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "passwords.txt";
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleCopyItem = async (text: string, id: string) => {
    await navigator.clipboard.writeText(text);
    setCopiedDev(id);
    setTimeout(() => setCopiedDev(null), 2000);
  };

  const applyPreset = (preset: string) => {
    if (preset === "max") {
      setMode("random");
      setLength(32);
      setCharOpts({ uppercase: true, lowercase: true, numbers: true, symbols: true });
    } else if (preset === "standard") {
      setMode("random");
      setLength(16);
      setCharOpts({ uppercase: true, lowercase: true, numbers: true, symbols: true });
    } else if (preset === "easy") {
      setMode("random");
      setLength(16);
      setCharOpts({ uppercase: true, lowercase: true, numbers: true, symbols: false });
    } else if (preset === "pin") {
      setMode("pin");
      setPinLength(6);
    }
  };

  const blogPreview = BLOG_POSTS.slice(0, 3);
  const tagColors = ["#0A1F13", "#1a2744", "#2d1b14"];

  return (
    <div className="landing-page w-full font-space-grotesk overflow-x-hidden bg-[#FAF8F4]">
      <SEO
        title={HOME_TITLE}
        description={HOME_DESCRIPTION}
        canonical="https://safepass.pro/"
        ogImage="https://safepass.pro/og-image.png"
      />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-md focus:bg-[#B8653F] focus:px-4 focus:py-2 focus:text-[#FAF8F4]"
      >
        Skip to generator
      </a>

      <LandingNav />

      <main id="main-content">
        {/* Hero + Generator */}
        <section id="generator" className="w-full px-5 sm:px-8 pt-10 sm:pt-16 pb-14 sm:pb-20">
          <div className="max-w-6xl mx-auto">
          <div className="max-w-3xl mb-8 sm:mb-10 space-y-4">
            <p className="sp-eyebrow">Free · runs in your browser · nothing is stored</p>
            <h1 className="sp-h1">Strong password generator</h1>
            <p className="text-lg text-[#5F6B64] leading-relaxed">
              Make a random password, a memorable passphrase or a PIN in one click. Each one is created on your
              device and checked against known breaches without ever leaving it.
            </p>
          </div>
          <div className="sp-tool flex flex-col md:flex-row">
          {/* Left: output */}
          <div className="w-full md:w-[58%] md:min-h-[380px] sp-tool-output relative flex flex-col p-6 sm:p-8 lg:p-10">
            <div className="flex justify-end items-center gap-3 mb-4 lg:mb-0 lg:absolute lg:top-8 lg:right-8">
              {mode === "random" && isBulk ? (
                <>
                  <button
                    type="button"
                    onClick={handleCopyBulk}
                    className="text-[#4CAF50] hover:text-[#A5D6A7] transition-colors flex items-center gap-2 text-sm font-bold"
                  >
                    {copied ? <Check size={20} /> : <Copy size={20} strokeWidth={1.5} />} Copy All
                  </button>
                  <button
                    type="button"
                    onClick={handleDownloadBulk}
                    className="text-[#4CAF50] hover:text-[#A5D6A7] transition-colors flex items-center gap-2 text-sm font-bold"
                  >
                    <Download size={20} strokeWidth={1.5} /> Save
                  </button>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="text-[#4CAF50] hover:text-[#A5D6A7] transition-colors"
                    aria-label="Copy password"
                  >
                    {copied ? <Check size={24} /> : <Copy size={24} strokeWidth={1.5} />}
                  </button>
                  <button
                    type="button"
                    onClick={regenerate}
                    className="text-[#4CAF50] hover:text-[#A5D6A7] transition-colors"
                    aria-label="Regenerate password"
                  >
                    <RefreshCw size={24} strokeWidth={1.5} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setQrModalOpen(true)}
                    className="text-[#4CAF50] hover:text-[#A5D6A7] transition-colors"
                    aria-label="Send password to phone via QR code"
                    title="Send to phone (QR code)"
                  >
                    <QrCode size={24} strokeWidth={1.5} />
                  </button>
                  <ExportDialog
                    password={password}
                    triggerClassName="h-10 w-10 border-0 bg-transparent text-[#4CAF50] hover:text-[#A5D6A7] hover:bg-transparent shadow-none"
                  />
                </>
              )}
            </div>

            <div className="w-full flex flex-col h-full">
              <div className="flex bg-white/10 rounded-full p-1 mb-8 w-fit shrink-0" role="tablist" aria-label="Password type">
                {(["random", "memorable", "pin"] as const).map((m) => (
                  <button
                    key={m}
                    type="button"
                    role="tab"
                    aria-selected={mode === m}
                    onClick={() => setMode(m)}
                    className={`px-4 sm:px-5 py-2 rounded-full text-sm font-semibold transition-all ${
                      mode === m
                        ? "bg-white text-[#0A1F13] shadow-sm"
                        : "text-[#9DB3A5] hover:text-white"
                    }`}
                  >
                    {m === "pin" ? "PIN" : m === "random" ? "Random" : "Memorable"}
                  </button>
                ))}
              </div>

              <p className="text-[#9DB3A5] text-sm font-medium mb-4 shrink-0">
                {mode === "pin" ? "Your PIN" : mode === "memorable" ? "Your passphrase" : "Your password"}
              </p>

              {mode === "random" && isBulk ? (
                <div className="flex-1 overflow-y-auto pr-4 space-y-3 max-h-[40vh] custom-scrollbar mb-8">
                  {bulkPasswords.map((pw, i) => (
                    <div
                      key={i}
                      className="flex items-center justify-between group py-2 border-b border-white/5"
                    >
                      <div className="font-geist-mono text-lg text-[#E8F5E9] break-all">
                        <ColoredPassword password={pw} />
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCopyItem(pw, `bulk-${i}`)}
                        className="text-[#8B9B90] hover:text-[#4CAF50] opacity-0 group-hover:opacity-100 transition-all p-2"
                        aria-label={`Copy password ${i + 1}`}
                      >
                        {copiedDev === `bulk-${i}` ? <Check size={16} /> : <Copy size={16} />}
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <div
                  className="font-geist-mono leading-snug break-all mb-10 selection:bg-[#4CAF50] selection:text-[#0A1F13] shrink-0"
                  style={{ fontSize: "clamp(1.6rem, 3.2vw, 2.75rem)" }}
                  aria-live="polite"
                >
                  <ColoredPassword password={password} />
                </div>
              )}

              <div className="space-y-6 shrink-0 mt-auto">
                <div className="text-[#8B9B90] text-sm md:text-base flex items-center gap-3 font-geist-mono">
                  <span
                    className={
                      breachResult?.status === "breached"
                        ? "text-red-400"
                        : breachResult?.status === "safe"
                          ? "text-[#4CAF50]"
                          : "text-[#4CAF50]"
                    }
                  >
                    {breachResult?.status === "breached" ? "⚠" : "✓"}
                  </span>
                  {breachStatusText}
                </div>
                <div className="flex gap-2" aria-hidden="true">
                  {[0, 1, 2, 3].map((i) => (
                    <div
                      key={i}
                      className={`h-1.5 w-14 md:w-16 rounded-full transition-colors duration-300 ${
                        i < segmentsLit ? "bg-[#4CC27A]" : "bg-white/10"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right: configure */}
          <div className="w-full md:w-[42%] bg-white flex flex-col">
            <div className="flex-1 p-6 sm:p-8">
              <h2 className="text-base font-semibold text-[#14201A] mb-5">
                Options
              </h2>

              {mode === "random" && (
                <div className="mb-6 flex flex-wrap gap-2">
                  {[
                    { id: "max", label: "Max security (32)" },
                    { id: "standard", label: "Standard (16)" },
                    { id: "easy", label: "Easy type" },
                    { id: "pin", label: "PIN code" },
                  ].map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => applyPreset(p.id)}
                      className="text-sm font-medium text-[#14201A] border border-[#E6E0D6] hover:border-[#B8653F] bg-white px-3 py-1.5 rounded-full transition-colors"
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              )}

              <div className="space-y-6">
                {mode === "random" && (
                  <>
                    <div className="space-y-6">
                      <div className="flex justify-between items-end">
                        <span className="sp-label">
                          Length
                        </span>
                        <span className="font-geist-mono text-2xl text-[#B8653F]">{length}</span>
                      </div>
                      <input
                        type="range"
                        min={8}
                        max={64}
                        value={length}
                        onChange={(e) => setLength(Number(e.target.value))}
                        className="slider-custom"
                        aria-label="Password length"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      {[
                        { id: "uppercase" as const, label: "Uppercase A–Z" },
                        { id: "lowercase" as const, label: "Lowercase a–z" },
                        { id: "numbers" as const, label: "Numbers 0–9" },
                        { id: "symbols" as const, label: "Symbols !@#$" },
                      ].map((opt) => (
                        <label key={opt.id} className="sp-check">
                          <input
                            type="checkbox"
                            checked={charOpts[opt.id]}
                            onChange={() =>
                              setCharOpts((prev) => ({ ...prev, [opt.id]: !prev[opt.id] }))
                            }
                          />
                          <span>{opt.label}</span>
                        </label>
                      ))}
                    </div>

                    <div className="pt-5 border-t border-[#E6E0D6]">
                      <div className="flex items-center justify-between mb-4">
                        <span className="sp-label">Generate several at once</span>
                        <button
                          type="button"
                          onClick={() => setIsBulk(!isBulk)}
                          className={`w-12 h-6 rounded-full relative transition-colors ${isBulk ? "bg-[#B8653F]" : "bg-[#D1C8BA]"}`}
                          aria-pressed={isBulk}
                          aria-label="Toggle bulk generation"
                        >
                          <div
                            className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-transform ${isBulk ? "left-7" : "left-1"}`}
                          />
                        </button>
                      </div>
                      {isBulk && (
                        <div className="flex gap-2">
                          {[5, 10, 25].map((n) => (
                            <button
                              key={n}
                              type="button"
                              onClick={() => setBulkCount(n)}
                              className={`flex-1 py-2 rounded-full text-sm font-semibold border ${
                                bulkCount === n
                                  ? "bg-[#14201A] text-[#FAF8F4] border-[#14201A]"
                                  : "bg-transparent text-[#5F6B64] border-[#E6E0D6]"
                              }`}
                            >
                              {n}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>

                    <div>
                      <button
                        type="button"
                        onClick={() => setAdvancedOpen(!advancedOpen)}
                        className="flex items-center gap-1.5 text-[#5F6B64] text-sm font-medium hover:text-[#14201A]"
                        aria-expanded={advancedOpen}
                      >
                        Advanced{" "}
                        <ChevronDown
                          size={14}
                          className={`transition-transform ${advancedOpen ? "rotate-180" : ""}`}
                        />
                      </button>
                      {advancedOpen && (
                        <div className="mt-3 grid gap-2">
                          {[
                            {
                              id: "noSimilarCharacters" as const,
                              label: "Exclude similar characters (i, l, 1, L, o, 0, O)",
                            },
                            {
                              id: "noDuplicates" as const,
                              label: "No duplicate characters",
                            },
                            {
                              id: "noSequential" as const,
                              label: "No sequential characters",
                            },
                          ].map((opt) => (
                            <label key={opt.id} className="sp-check">
                              <input
                                type="checkbox"
                                checked={advanced[opt.id]}
                                onChange={() =>
                                  setAdvanced((prev) => ({
                                    ...prev,
                                    [opt.id]: !prev[opt.id],
                                  }))
                                }
                              />
                              <span>{opt.label}</span>
                            </label>
                          ))}
                        </div>
                      )}
                    </div>
                  </>
                )}

                {mode === "memorable" && (
                  <div className="space-y-6">
                    <div className="flex justify-between items-end">
                      <span className="sp-label">
                        Word Count
                      </span>
                      <span className="font-geist-mono text-2xl text-[#B8653F]">{wordCount}</span>
                    </div>
                    <input
                      type="range"
                      min={3}
                      max={10}
                      value={wordCount}
                      onChange={(e) => setWordCount(Number(e.target.value))}
                      className="slider-custom"
                      aria-label="Passphrase word count"
                    />
                  </div>
                )}

                {mode === "pin" && (
                  <div className="space-y-6">
                    <div className="flex justify-between items-end">
                      <span className="sp-label">
                        Digit Count
                      </span>
                      <span className="font-geist-mono text-2xl text-[#B8653F]">{pinLength}</span>
                    </div>
                    <input
                      type="range"
                      min={3}
                      max={12}
                      value={pinLength}
                      onChange={(e) => setPinLength(Number(e.target.value))}
                      className="slider-custom"
                      aria-label="PIN length"
                    />
                  </div>
                )}
              </div>
            </div>

            <div className="p-6 sm:p-8 pt-0">
            <button type="button" onClick={regenerate} className="sp-btn sp-btn-primary w-full">
              <RefreshCw size={18} aria-hidden="true" />
              Generate password{isBulk && mode === "random" ? "s" : ""}
            </button>
            </div>
          </div>
          </div>
          <div className="mt-4">
            <ManagerTip />
          </div>
          </div>
        </section>

        {/* Strength test */}
        <section id="strength-test" className="py-24 md:py-32 px-6 md:px-12 bg-[#FAF8F4] border-t border-[#E6E0D6]">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-[#14201A] text-3xl md:text-5xl font-bold mb-6">
                Test Your Own Password
              </h2>
              <p className="text-[#5F6B64] text-lg max-w-2xl mx-auto leading-relaxed">
                Paste a password to see how strong it really is. Checked entirely in your browser —
                nothing is sent to our servers.
              </p>
            </div>

            <div className="bg-[#0A1F13] rounded-2xl p-8 md:p-12 shadow-2xl">
              <div className="relative mb-12">
                <label htmlFor="test-password" className="sr-only">
                  Password to test
                </label>
                <input
                  id="test-password"
                  type={showTestPassword ? "text" : "password"}
                  value={testPassword}
                  onChange={(e) => setTestPassword(e.target.value)}
                  placeholder="Type a password..."
                  autoComplete="off"
                  className="w-full bg-transparent border-b-2 border-white/20 text-[#E8F5E9] font-geist-mono text-2xl md:text-4xl py-4 pr-12 focus:outline-none focus:border-[#B8653F] placeholder:text-white/20"
                />
                <button
                  type="button"
                  onClick={() => setShowTestPassword(!showTestPassword)}
                  className="absolute right-0 top-1/2 -translate-y-1/2 text-white/50 hover:text-white p-2"
                  aria-label={showTestPassword ? "Hide password" : "Show password"}
                >
                  {showTestPassword ? <EyeOff size={24} /> : <Eye size={24} />}
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div className="space-y-8">
                  <div>
                    <div className="flex justify-between items-end mb-4">
                      <span className="text-[#8B9B90] text-sm font-bold">
                        Strength
                      </span>
                      <span className={`text-xl font-bold ${testPassword ? "text-[#E8F5E9]" : "text-white/30"}`}>
                        {testPassword ? analysis.verdict : "Awaiting input"}
                      </span>
                    </div>
                    <div className="flex gap-2 h-2">
                      {[1, 2, 3, 4, 5].map((i) => (
                        <div
                          key={i}
                          className={`flex-1 rounded-full transition-all duration-500 ${
                            testPassword && i <= analysis.segments ? analysis.color : "bg-white/10"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  <div>
                    <span className="text-[#8B9B90] text-sm font-bold block mb-2">
                      Estimated Crack Time
                    </span>
                    <div
                      className={`font-geist-mono text-3xl md:text-5xl font-light ${testPassword ? "text-[#B8653F]" : "text-white/20"}`}
                    >
                      {testPassword ? analysis.crackTime : "—"}
                    </div>
                  </div>
                  <div>
                    <span className="text-[#8B9B90] text-sm font-bold block mb-2">
                      Breach check
                    </span>
                    <div className="text-[#E8F5E9] font-geist-mono text-sm">
                      {isCheckingTestBreach
                        ? "Checking Have I Been Pwned…"
                        : !testPassword
                          ? "—"
                          : testBreachResult?.status === "breached"
                            ? `Found in ${testBreachResult.occurences.toLocaleString()} breaches`
                            : testBreachResult?.status === "safe"
                              ? "Not in any known breach"
                              : "Could not reach breach database"}
                    </div>
                  </div>
                </div>

                <div className="space-y-4 bg-[#13301F] p-6 rounded-xl border border-white/5">
                  <span className="text-[#E8F5E9] font-bold block mb-4">Security Checklist</span>
                  {analysis.checks.map((chk, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div
                        className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                          !testPassword
                            ? "bg-white/10"
                            : chk.ok
                              ? "bg-[#4CAF50]/20 text-[#4CAF50]"
                              : "bg-red-500/20 text-red-500"
                        }`}
                      >
                        {testPassword && chk.ok ? (
                          <Check size={12} strokeWidth={3} />
                        ) : testPassword ? (
                          <X size={12} strokeWidth={3} />
                        ) : null}
                      </div>
                      <span
                        className={`text-sm ${!testPassword ? "text-[#8B9B90]" : chk.ok ? "text-[#E8F5E9]" : "text-red-300"}`}
                      >
                        {chk.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Trust bar */}
        <div className="bg-[#FFFFFF] py-8 border-y border-[#E6E0D6]">
          <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="flex flex-wrap gap-6 text-[#5F6B64] text-sm font-medium justify-center lg:justify-start">
              <span className="flex items-center gap-2">
                <Check size={16} className="text-[#4CAF50]" /> 256-bit entropy max
              </span>
              <span className="flex items-center gap-2">
                <Check size={16} className="text-[#4CAF50]" /> 0 passwords stored
              </span>
              <span className="flex items-center gap-2">
                <Check size={16} className="text-[#4CAF50]" /> 100% browser-side
              </span>
            </div>
            <p className="text-[#5F6B64] text-sm text-center lg:text-right max-w-md">
              Non-server by design — passwords are created with{" "}
              <code className="text-[#14201A]">crypto.getRandomValues</code> and checked via
              Have I Been Pwned k-anonymity.
            </p>
          </div>
        </div>

        {/* How it works */}
        <section id="how-it-works" className="py-24 md:py-32 px-6 md:px-12 max-w-7xl mx-auto">
          <h2 className="text-[#14201A] text-3xl md:text-5xl font-bold mb-20 text-center">
            How It Works
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                num: "01",
                title: "Your Browser Does the Work",
                desc: "Passwords are generated entirely in your browser using the Web Crypto API. Nothing leaves your device.",
              },
              {
                num: "02",
                title: "Breach Database Check",
                desc: "Each password is anonymously checked against Have I Been Pwned using k-anonymity. Only a 5-character hash prefix is sent.",
              },
              {
                num: "03",
                title: "Copy & Go",
                desc: "Copy your password with one click. We don't store it, log it, or remember it in any way.",
              },
            ].map((item) => (
              <div key={item.num} className="relative pt-12">
                <div className="absolute top-0 left-0 text-8xl font-bold text-[#14201A]/5 -z-10 -ml-4 leading-none select-none">
                  {item.num}
                </div>
                <h3 className="text-xl font-bold text-[#14201A] mb-4">{item.title}</h3>
                <p className="text-[#5F6B64] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
          <p className="text-center mt-12">
            <Link href="/how-it-works" className="text-[#B8653F] font-semibold hover:underline">
              Read the full how-it-works guide
            </Link>
          </p>
        </section>

        {/* Password tips */}
        <section id="password-tips" className="py-24 md:py-32 px-6 md:px-12 bg-[#0A1F13] text-[#E8F5E9]">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-bold mb-20 text-center">Password Tips</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
              {[
                {
                  title: "Length beats complexity",
                  desc: "A 20-character random string is stronger than a 10-character complex one. Aim for 16+ characters for sensitive accounts.",
                },
                {
                  title: "Never reuse passwords",
                  desc: "If one site is breached, reused passwords expose all your other accounts. Use a unique password for every service.",
                },
                {
                  title: "Use a password manager",
                  desc: "You only need to remember one strong master password. Let the manager handle the rest.",
                },
                {
                  title: "Enable two-factor authentication",
                  desc: "A strong password plus 2FA is exponentially more secure. Even if your password leaks, your account stays protected.",
                },
              ].map((tip) => (
                <div key={tip.title} className="pl-6 border-l-2 border-[#B8653F] py-2">
                  <h3 className="text-xl font-bold mb-3 text-[#E8F5E9]">{tip.title}</h3>
                  <p className="text-[#8B9B90] leading-relaxed">{tip.desc}</p>
                </div>
              ))}
            </div>
            <p className="text-center mt-12">
              <Link href="/password-tips" className="text-[#B8653F] font-semibold hover:underline">
                View all password security tips
              </Link>
            </p>
          </div>
        </section>

        {/* More tools */}
        <section id="password-tools" className="py-24 px-6 md:px-12 max-w-7xl mx-auto border-b border-[#E6E0D6]">
          <h2 className="text-[#14201A] text-3xl font-bold mb-12 text-center">More Password Tools</h2>
          <ul className="grid gap-4 sm:grid-cols-2">
            {TOOL_PAGES.map((tool) => (
              <li key={tool.path}>
                <Link
                  href={tool.path}
                  className="block rounded-lg border border-[#E6E0D6] bg-[#FFFFFF] px-5 py-4 hover:border-[#B8653F] transition-colors"
                >
                  <span className="font-semibold text-[#14201A]">{tool.label}</span>
                  {tool.path === "/wifi-password-generator" && (
                    <span className="ml-2 text-xs font-bold text-[#B8653F]">
                      QR share
                    </span>
                  )}
                  <span className="block text-sm text-[#5F6B64] mt-1">
                    {tool.path === "/wifi-password-generator"
                      ? "Generate a router password and scan it to a guest's phone — no typing."
                      : tool.description}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {/* Blog */}
        <section id="blog" className="py-24 md:py-32 px-6 md:px-12 max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-[#14201A]">From the Blog</h2>
            <Link
              href="/blog"
              className="text-[#B8653F] font-semibold hover:text-[#14201A] transition-colors flex items-center gap-2"
            >
              View All <ArrowRight size={18} />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {blogPreview.map((post, i) => (
              <article key={post.slug} className="group flex flex-col h-full">
                <div
                  className="h-48 md:h-56 p-6 flex items-end"
                  style={{ backgroundColor: tagColors[i % tagColors.length] }}
                >
                  <span className="text-[#FAF8F4] text-xs font-bold border border-[#FAF8F4]/30 px-3 py-1">
                    Security
                  </span>
                </div>
                <div className="pt-6 flex flex-col flex-1">
                  <h3 className="text-xl font-bold text-[#14201A] mb-3 group-hover:text-[#B8653F] transition-colors">
                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                  </h3>
                  <p className="text-[#5F6B64] leading-relaxed text-sm mb-6 flex-1">
                    {post.description}
                  </p>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="text-[#B8653F] font-semibold text-sm flex items-center gap-2"
                    aria-label={`Read article: ${post.title}`}
                  >
                    Read more <ArrowRight size={14} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Dev tools */}
        <section id="developer-tools" className="py-24 md:py-32 px-6 md:px-12 bg-[#FFFFFF] border-t border-[#E6E0D6]">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-[#14201A] text-3xl md:text-5xl font-bold mb-4">Developer Tools</h2>
            <p className="text-[#5F6B64] text-lg mb-16">Generators for the things you build.</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { id: "uuid", label: "UUID v4", value: devUuid, regen: generateDevUuid },
                { id: "hex", label: "32-char Hex Token", value: devHex, regen: generateDevHex },
                { id: "api", label: "Mock API Key", value: devApiKey, regen: generateDevApiKey },
              ].map((tool) => (
                <div
                  key={tool.id}
                  className="bg-[#FAF8F4] p-6 rounded-xl border border-[#E6E0D6] shadow-sm flex flex-col"
                >
                  <div className="flex justify-between items-center mb-6">
                    <span className="text-[#14201A] font-bold text-xs">
                      {tool.label}
                    </span>
                    <button
                      type="button"
                      onClick={tool.regen}
                      className="text-[#B8653F] hover:text-[#14201A]"
                      aria-label={`Regenerate ${tool.label}`}
                    >
                      <RefreshCw size={16} />
                    </button>
                  </div>
                  <div className="flex items-center justify-between gap-4 mt-auto">
                    <div className="font-geist-mono text-[#0A1F13] truncate flex-1 text-sm bg-black/5 p-3 rounded">
                      {tool.value}
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopyItem(tool.value, tool.id)}
                      className="w-10 h-10 shrink-0 bg-[#0A1F13] text-[#FAF8F4] flex items-center justify-center rounded hover:bg-[#13301F]"
                      aria-label={`Copy ${tool.label}`}
                    >
                      {copiedDev === tool.id ? (
                        <Check size={16} className="text-[#4CAF50]" />
                      ) : (
                        <Copy size={16} />
                      )}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="py-24 px-6 md:px-12 max-w-3xl mx-auto">
          <h2 className="text-[#14201A] text-3xl font-bold mb-12 text-center">Common Questions</h2>
          <div className="space-y-4">
            {FAQ_ITEMS.map((item) => (
              <details
                key={item.question}
                className="border border-[#E6E0D6] rounded-lg bg-[#FFFFFF] px-5 py-4 group"
              >
                <summary className="font-semibold text-[#14201A] cursor-pointer list-none flex justify-between items-center">
                  {item.question}
                  <ChevronDown
                    size={18}
                    className="text-[#5F6B64] group-open:rotate-180 transition-transform shrink-0 ml-4"
                  />
                </summary>
                <p className="text-[#5F6B64] text-sm leading-relaxed mt-4">{item.answer}</p>
              </details>
            ))}
          </div>
        </section>
      </main>

      <LandingFooter />

      <QrModal
        password={password}
        open={qrModalOpen}
        onClose={() => setQrModalOpen(false)}
        title="Send to phone"
        description="Scan with your phone camera to copy the password — ideal for sharing Wi-Fi with guests. Generated locally; never uploaded."
        valueLabel="Current password"
      />
    </div>
  );
}
