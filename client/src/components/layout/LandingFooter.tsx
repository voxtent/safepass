import { Link } from "wouter";
import { Shield } from "lucide-react";
import { FOOTER_LEGAL_LINKS, FOOTER_SITE_LINKS, PRIMARY_NAV } from "@/lib/siteRoutes";
import { TOOL_PAGES } from "@shared/toolPages";
import { SOURCE_REPO_URL } from "@shared/site";
import { GitHubMark } from "@/components/GitHubMark";
import type { Lang } from "@/lib/i18n";

const POPULAR_GENERATORS = [
  { label: "12 character password", href: "/12-character-password-generator" },
  { label: "16 character password", href: "/16-character-password-generator" },
  { label: "Without symbols", href: "/password-generator-without-symbols" },
  ...TOOL_PAGES.filter((t) => t.path !== "/password-strength-checker").map((t) => ({ label: t.label, href: t.path })),
];

export function LandingFooter({ lang = "en" }: { lang?: Lang }) {
  const columns = [
    { heading: lang === "es" ? "Sitio" : "Site", links: PRIMARY_NAV.map(({ label, href }) => ({ label, href })) },
    { heading: lang === "es" ? "Generadores" : "Popular generators", links: POPULAR_GENERATORS },
    { heading: lang === "es" ? "Más" : "More", links: [...FOOTER_SITE_LINKS, ...FOOTER_LEGAL_LINKS] },
  ];

  return (
    <footer className="sp-footer mt-auto" role="contentinfo">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <Link href="/" className="flex items-center gap-2 mb-4 text-white">
              <span className="sp-logo sp-logo-dark" aria-hidden="true">
                <Shield size={18} strokeWidth={2.25} />
              </span>
              <span className="text-lg font-bold tracking-tight">SafePass.pro</span>
            </Link>
            <p className="text-[#9DB3A5] text-sm leading-relaxed max-w-xs">
              {lang === "es"
                ? "Herramientas de contraseñas que funcionan en tu navegador. Nada se envía ni se guarda."
                : "Password tools that run in your browser. Nothing you generate is sent or stored."}{" "}
              Built by Ram at{" "}
              <a href="https://voxtent.com/" target="_blank" rel="noopener noreferrer" className="text-[#E3B79F] hover:underline">
                Voxtent LLC
              </a>
              .
            </p>
            <a
              href={SOURCE_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="sp-footer-github"
            >
              <GitHubMark size={18} />
              {lang === "es" ? "Ver el código en GitHub" : "View the source on GitHub"}
            </a>
          </div>

          {columns.map((col) => (
            <div key={col.heading}>
              <h3 className="text-sm font-semibold text-white mb-4">{col.heading}</h3>
              <ul className="space-y-2.5 text-sm">
                {col.links.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="text-[#9DB3A5] hover:text-white transition-colors">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-white/10 mt-12 pt-6 flex flex-col sm:flex-row justify-between gap-3 text-xs text-[#9DB3A5]">
          <div>© {new Date().getFullYear()} SafePass.pro</div>
          <div>{lang === "es" ? "Privado por diseño" : "Private by design"}</div>
        </div>
      </div>
    </footer>
  );
}
