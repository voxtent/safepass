import { Link } from "wouter";
import { KeyRound, ArrowRight } from "lucide-react";
import { ui, type Lang } from "@/lib/i18n";

/** Small nudge shown under generated passwords: save it in a password manager. */
export function ManagerTip({ lang = "en" }: { lang?: Lang }) {
  const t = ui(lang);
  return (
    <aside className="sp-tip" aria-label={t.managerTipTitle}>
      <span className="sp-tip-icon" aria-hidden="true">
        <KeyRound size={18} />
      </span>
      <div className="flex-1 min-w-0">
        <p className="font-semibold text-[#14201A]">{t.managerTipTitle}</p>
        <p className="text-sm text-[#5F6B64]">{t.managerTipBody}</p>
      </div>
      <Link href="/best-free-password-managers" className="sp-tip-link" hrefLang={lang === "es" ? "en" : undefined}>
        {t.managerTipLink}
        <ArrowRight size={16} aria-hidden="true" />
      </Link>
    </aside>
  );
}
