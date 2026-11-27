import { useState, useEffect, useRef } from "react";
import { useToast } from "@/hooks/use-toast";
import { Copy, Check, RefreshCw, ChevronDown, QrCode } from "lucide-react";
import { ColoredPassword } from "@/components/landing/landingUtils";
import { QrModal } from "@/components/landing/QrModal";
import {
  PasswordOptions,
  generatePassword,
  calculatePasswordStrength,
  ensureWordlist,
} from "@/lib/password";
import { ExportDialog } from "@/components/ExportDialog";
import { checkPasswordBreach, type BreachResult } from "@/lib/passwordBreach";
import { estimateEntropyBits, entropyToStrengthLabel } from "@/lib/passwordAnalysis";
import { ui, type Lang } from "@/lib/i18n";
import { ManagerTip } from "@/components/ManagerTip";

type AdvancedOptionId = "noSimilarCharacters" | "noDuplicates" | "noSequential";


interface PasswordGeneratorWidgetProps {
  initialOptions: PasswordOptions;
  showLength?: boolean;
  lengthMin?: number;
  lengthMax?: number;
  lengthHelp?: string;
  showWordCount?: boolean;
  showCharacterSets?: boolean;
  advancedOptions?: AdvancedOptionId[];
  showExport?: boolean;
  /** Show QR code button to share the generated value to a phone (default: true). */
  showQrCode?: boolean;
  qrModalTitle?: string;
  qrModalDescription?: string;
  qrValueLabel?: string;
  /** Short hint shown under the output when QR is enabled (e.g. Wi-Fi sharing). */
  qrHint?: string;
  outputLabel?: string;
  ctaLabel?: string;
  /** UI language for labels (default English). */
  lang?: Lang;
  /** Show the "save it in a password manager" tip under the tool (default true). */
  showManagerTip?: boolean;
}

export function PasswordGeneratorWidget({
  initialOptions,
  showLength = true,
  lengthMin = 8,
  lengthMax = 128,
  lengthHelp,
  showWordCount = false,
  showCharacterSets = false,
  advancedOptions = [],
  showExport = false,
  showQrCode = true,
  qrModalTitle,
  qrModalDescription,
  qrValueLabel,
  qrHint,
  outputLabel,
  ctaLabel,
  lang = "en",
  showManagerTip = true,
}: PasswordGeneratorWidgetProps) {
  const t = ui(lang);
  outputLabel ??= t.generatedPassword;
  ctaLabel ??= t.generateNew;
  lengthHelp ??= t.lengthHelp;
  const fmt = (n: number) => n.toLocaleString(lang === "es" ? "es" : "en-US");
  const { toast } = useToast();
  const [copied, setCopied] = useState(false);
  const [password, setPassword] = useState("");
  const [isCheckingBreach, setIsCheckingBreach] = useState(false);
  const [breachResult, setBreachResult] = useState<BreachResult | null>(null);
  const breachToastKeys = useRef(new Set<string>());
  const [options, setOptions] = useState<PasswordOptions>(initialOptions);
  const [advancedOpen, setAdvancedOpen] = useState(false);
  const [qrModalOpen, setQrModalOpen] = useState(false);

  const isPassphraseMode = options.easyToRead || options.memorable;
  const strength = calculatePasswordStrength(password);

  const entropy = estimateEntropyBits(
    isPassphraseMode ? "memorable" : options.numbers && !options.uppercase && !options.lowercase && !options.symbols ? "pin" : "random",
    {
      length: options.length,
      uppercase: options.uppercase,
      lowercase: options.lowercase,
      numbers: options.numbers,
      symbols: options.symbols,
      wordCount: options.wordCount ?? 4,
      pinLength: options.length,
      addNumber: true,
    },
  );
  const { label: strengthKey, segments: segmentsLit } = entropyToStrengthLabel(entropy);
  const strengthLabel = t.strength[strengthKey] ?? strengthKey;

  const checkBreaches = async (pwd: string) => {
    setIsCheckingBreach(true);
    setBreachResult(null);
    try {
      const result = await checkPasswordBreach(pwd);
      setBreachResult(result);
      if (result.status === "breached") {
        const key = `${pwd}:${result.occurences}`;
        if (!breachToastKeys.current.has(key)) {
          breachToastKeys.current.add(key);
          toast({
            title: t.breachedToastTitle,
            description: t.breachedToast(fmt(result.occurences)),
            variant: "destructive",
          });
        }
      }
    } catch {
      setBreachResult({ status: "unavailable" });
    } finally {
      setIsCheckingBreach(false);
    }
  };

  useEffect(() => {
    let cancelled = false;
    (async () => {
      if (options.easyToRead || options.memorable) {
        await ensureWordlist();
        if (cancelled) return;
      }
      const newPassword = generatePassword(options);
      setPassword(newPassword);
      checkBreaches(newPassword);
    })();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [options]);

  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(password);
    setCopied(true);
    toast({ title: t.copied, description: t.copiedDescription(outputLabel!) });
    setTimeout(() => setCopied(false), 2000);
  };

  const regenerate = async () => {
    if (options.easyToRead || options.memorable) await ensureWordlist();
    const newPassword = generatePassword(options);
    setPassword(newPassword);
    checkBreaches(newPassword);
  };

  const breachLine = isCheckingBreach
    ? t.checking
    : breachResult?.status === "breached"
      ? t.breachedShort(fmt(breachResult.occurences))
      : breachResult?.status === "unavailable"
        ? t.breachUnavailable
        : breachResult?.status === "safe"
          ? t.noBreaches(strengthLabel)
          : t.entropyLine(strengthLabel, entropy);

  const characterSets = [
    { id: "uppercase" as const, label: t.uppercase },
    { id: "lowercase" as const, label: t.lowercase },
    { id: "numbers" as const, label: t.numbers },
    { id: "symbols" as const, label: t.symbols },
  ];

  return (
    <div className="w-full max-w-5xl space-y-4">
      <div className="sp-tool flex flex-col lg:flex-row">
        {/* Output panel */}
        <div className="sp-tool-output relative flex flex-col p-6 sm:p-8 lg:w-[56%] min-h-[240px]">
          <div className="flex items-start justify-between gap-4 mb-5">
            <p className="text-sm font-medium text-[#9DB3A5]">{outputLabel}</p>
            <div className="flex items-center gap-1 -mr-2 -mt-2">
              <button type="button" onClick={copyToClipboard} className="sp-icon-btn" aria-label={t.copy} title={t.copy}>
                {copied ? <Check size={20} /> : <Copy size={20} strokeWidth={1.75} />}
              </button>
              <button type="button" onClick={regenerate} className="sp-icon-btn" aria-label={t.regenerate} title={t.regenerate}>
                <RefreshCw size={20} strokeWidth={1.75} />
              </button>
              {showQrCode && (
                <button
                  type="button"
                  onClick={() => setQrModalOpen(true)}
                  className="sp-icon-btn"
                  aria-label={t.sendToPhone}
                  title={t.sendToPhone}
                >
                  <QrCode size={20} strokeWidth={1.75} />
                </button>
              )}
              {showExport && (
                <ExportDialog
                  password={password}
                  triggerClassName="sp-icon-btn h-10 w-10 border-0 bg-transparent shadow-none hover:bg-white/10"
                />
              )}
            </div>
          </div>

          <div
            className="font-geist-mono leading-snug break-all mb-6"
            style={{ fontSize: "clamp(1.35rem, 3vw, 2.1rem)" }}
            aria-live="polite"
          >
            <ColoredPassword password={password} />
          </div>
          {showQrCode && qrHint && <p className="text-[#E3B79F] text-sm mb-6 leading-relaxed">{qrHint}</p>}
          <div className="space-y-3 mt-auto">
            <div className="flex gap-1.5" aria-hidden="true">
              {[0, 1, 2, 3].map((i) => (
                <div
                  key={i}
                  className={`h-1.5 flex-1 max-w-16 rounded-full transition-colors ${i < segmentsLit ? "bg-[#4CC27A]" : "bg-white/10"}`}
                />
              ))}
            </div>
            <p className="text-[#9DB3A5] text-sm flex items-center gap-2">
              <span className={breachResult?.status === "breached" ? "text-red-400" : "text-[#4CC27A]"}>
                {breachResult?.status === "breached" ? "⚠" : "✓"}
              </span>
              {breachLine}
            </p>
          </div>
        </div>

        {/* Options panel */}
        <div className="flex flex-col lg:w-[44%] bg-white">
          <div className="flex-1 p-6 sm:p-8 space-y-6">
            <h2 className="text-base font-semibold text-[#14201A]">{t.configure}</h2>

            {showWordCount && (
              <div className="space-y-3">
                <div className="flex justify-between items-baseline">
                  <span className="sp-label">{t.words}</span>
                  <span className="font-geist-mono text-xl text-[#B8653F]">{options.wordCount ?? 4}</span>
                </div>
                <input
                  type="range"
                  min={3}
                  max={10}
                  value={options.wordCount ?? 4}
                  onChange={(e) => setOptions((p) => ({ ...p, wordCount: Number(e.target.value) }))}
                  className="slider-custom"
                  aria-label={t.words}
                />
              </div>
            )}

            {showLength && !isPassphraseMode && (
              <div className="space-y-3">
                <div className="flex justify-between items-baseline">
                  <span className="sp-label">{t.length}</span>
                  <span className="font-geist-mono text-xl text-[#B8653F]">{options.length}</span>
                </div>
                <input
                  type="range"
                  min={lengthMin}
                  max={lengthMax}
                  value={options.length}
                  onChange={(e) => setOptions((p) => ({ ...p, length: Number(e.target.value) }))}
                  className="slider-custom"
                  aria-label={t.length}
                />
                <p className="text-[#5F6B64] text-xs">{lengthHelp}</p>
              </div>
            )}

            {showCharacterSets && (
              <div className="grid grid-cols-2 gap-2">
                {characterSets.map((opt) => (
                  <label key={opt.id} className="sp-check">
                    <input
                      type="checkbox"
                      checked={options[opt.id]}
                      onChange={() => setOptions((p) => ({ ...p, [opt.id]: !p[opt.id] }))}
                    />
                    <span>{opt.label}</span>
                  </label>
                ))}
              </div>
            )}

            {advancedOptions.length > 0 && (
              <div>
                <button
                  type="button"
                  onClick={() => setAdvancedOpen(!advancedOpen)}
                  className="flex items-center gap-1.5 text-sm font-medium text-[#5F6B64] hover:text-[#14201A]"
                  aria-expanded={advancedOpen}
                >
                  {t.advanced} <ChevronDown size={16} className={advancedOpen ? "rotate-180 transition-transform" : "transition-transform"} />
                </button>
                {advancedOpen && (
                  <div className="mt-3 grid gap-2">
                    {advancedOptions.map((id) => (
                      <label key={id} className="sp-check">
                        <input
                          type="checkbox"
                          checked={Boolean(options[id])}
                          onChange={() => setOptions((p) => ({ ...p, [id]: !p[id] }))}
                        />
                        <span>{t[id]}</span>
                      </label>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="p-6 sm:p-8 pt-0">
            <button type="button" onClick={regenerate} className="sp-btn sp-btn-primary w-full">
              <RefreshCw size={18} aria-hidden="true" />
              {ctaLabel}
            </button>
          </div>
        </div>
      </div>

      {showManagerTip && <ManagerTip lang={lang} />}

      {showQrCode && (
        <QrModal
          password={password}
          open={qrModalOpen}
          onClose={() => setQrModalOpen(false)}
          title={qrModalTitle}
          description={qrModalDescription}
          valueLabel={qrValueLabel}
        />
      )}
    </div>
  );
}
