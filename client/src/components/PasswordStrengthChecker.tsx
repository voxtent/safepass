import { useState, useEffect, useRef } from "react";
import { Eye, EyeOff, Check, X } from "lucide-react";
import { analyzePassword } from "@/lib/passwordAnalysis";
import { checkPasswordBreach, type BreachResult } from "@/lib/passwordBreach";
import { translateCheck, translateCrackTime, ui, type Lang } from "@/lib/i18n";

export function PasswordStrengthChecker({ lang = "en" }: { lang?: Lang }) {
  const t = ui(lang);
  const fmt = (n: number) => n.toLocaleString(lang === "es" ? "es" : "en-US");
  const [value, setValue] = useState("");
  const [show, setShow] = useState(false);
  const [isChecking, setIsChecking] = useState(false);
  const [breachResult, setBreachResult] = useState<BreachResult | null>(null);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const analysis = analyzePassword(value);

  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    if (!value) {
      setBreachResult(null);
      setIsChecking(false);
      return;
    }
    setIsChecking(true);
    setBreachResult(null);
    debounceRef.current = setTimeout(async () => {
      try {
        setBreachResult(await checkPasswordBreach(value));
      } catch {
        setBreachResult({ status: "unavailable" });
      } finally {
        setIsChecking(false);
      }
    }, 600);
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [value]);

  return (
    <div className="safepass-card-dark p-8 md:p-12 max-w-4xl w-full">
      <div className="relative mb-12">
        <label htmlFor="password-to-check" className="sr-only">
          {t.passwordToTest}
        </label>
        <input
          id="password-to-check"
          type={show ? "text" : "password"}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder={t.typePassword}
          autoComplete="off"
          className="w-full bg-transparent border-b-2 border-white/20 text-[#E8F5E9] font-geist-mono text-2xl md:text-4xl py-4 pr-12 focus:outline-none focus:border-[#B8653F] placeholder:text-white/20"
        />
        <button
          type="button"
          onClick={() => setShow(!show)}
          className="absolute right-0 top-1/2 -translate-y-1/2 text-white/50 hover:text-white p-2"
          aria-label={show ? t.hide : t.show}
        >
          {show ? <EyeOff size={24} /> : <Eye size={24} />}
        </button>
      </div>

      <p className="text-[#8B9B90] text-xs mb-10">
        {t.checkerPrivacy}
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="space-y-8">
          <div>
            <div className="flex justify-between items-end mb-4">
              <span className="text-[#8B9B90] text-sm font-bold">{t.strengthHeading}</span>
              <span className={`text-xl font-bold ${value ? "text-[#E8F5E9]" : "text-white/30"}`}>
                {value ? (t.strength[analysis.verdict] ?? analysis.verdict) : t.awaiting}
              </span>
            </div>
            <div className="flex gap-2 h-2">
              {[1, 2, 3, 4, 5].map((i) => (
                <div
                  key={i}
                  className={`flex-1 rounded-full transition-all duration-500 ${
                    value && i <= analysis.segments ? analysis.color : "bg-white/10"
                  }`}
                />
              ))}
            </div>
          </div>

          <div>
            <span className="text-[#8B9B90] text-sm font-bold block mb-2">
              {t.crackTimeHeading}
            </span>
            <div
              className={`font-geist-mono text-3xl md:text-4xl font-light ${value ? "text-[#B8653F]" : "text-white/20"}`}
            >
              {value ? translateCrackTime(analysis.crackTime, lang) : "—"}
            </div>
          </div>

          <div>
            <span className="text-[#8B9B90] text-sm font-bold block mb-2">
              {t.breachHeading}
            </span>
            <div className="font-geist-mono text-sm text-[#E8F5E9]">
              {isChecking
                ? t.checking
                : !value
                  ? "—"
                  : breachResult?.status === "breached"
                    ? t.foundIn(fmt(breachResult.occurences))
                    : breachResult?.status === "safe"
                      ? t.notFound
                      : t.unreachable}
            </div>
          </div>
        </div>

        <div className="space-y-4 bg-[#13301F] p-6 rounded-xl border border-white/5">
          <span className="text-[#E8F5E9] font-bold block mb-4">{t.checklist}</span>
          {analysis.checks.map((chk, i) => (
            <div key={i} className="flex items-center gap-3">
              <div
                className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                  !value
                    ? "bg-white/10"
                    : chk.ok
                      ? "bg-[#4CAF50]/20 text-[#4CAF50]"
                      : "bg-red-500/20 text-red-500"
                }`}
              >
                {value && chk.ok ? (
                  <Check size={12} strokeWidth={3} />
                ) : value ? (
                  <X size={12} strokeWidth={3} />
                ) : null}
              </div>
              <span
                className={`text-sm ${!value ? "text-[#8B9B90]" : chk.ok ? "text-[#E8F5E9]" : "text-red-300"}`}
              >
                {translateCheck(chk.label, lang)}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
