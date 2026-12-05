import { useEffect, useState } from "react";
import { Link, useLocation } from "wouter";
import { Menu, Shield, X } from "lucide-react";
import { PRIMARY_NAV } from "@/lib/siteRoutes";
import { getAlternates, getPageLang } from "@shared/generatedPages";
import { SECRET_PATHS, PASSWORD_TOOL_PATHS } from "@/lib/navSections";
import { SiteNavLink } from "./SiteNavLink";
import { GitHubMark } from "@/components/GitHubMark";
import { SOURCE_REPO_URL } from "@shared/site";

function isNavActive(href: string, location: string): boolean {
  if (href === "/password-generators") return PASSWORD_TOOL_PATHS.has(location);
  if (href === "/developer-tools") return location === href || SECRET_PATHS.has(location);
  return location === href || location.startsWith(`${href}/`);
}

/** EN/ES switch: links straight to the twin page when one exists. */
function LanguageSwitch({ location }: { location: string }) {
  const twins = getAlternates(location);
  if (!twins) return null;
  const current = getPageLang(location);
  return (
    <div className="sp-lang" role="group" aria-label="Language / Idioma">
      <Link href={twins.en} hrefLang="en" aria-current={current === "en" ? "true" : undefined}>
        EN
      </Link>
      <Link href={twins.es} hrefLang="es" aria-current={current === "es" ? "true" : undefined}>
        ES
      </Link>
    </div>
  );
}

export function LandingNav() {
  const [location] = useLocation();
  const [open, setOpen] = useState(false);
  const isEs = getPageLang(location) === "es";
  const sourceLabel = isEs ? "Ver el código en GitHub" : "View the source on GitHub";

  useEffect(() => setOpen(false), [location]);

  return (
    <header className="sp-header">
      <div className="sp-header-inner">
        <Link
          href={isEs ? "/es/generador-de-contrasenas" : "/"}
          className="flex items-center gap-2 shrink-0 text-[#14201A]"
          aria-label="SafePass.pro home"
        >
          <span className="sp-logo" aria-hidden="true">
            <Shield size={18} strokeWidth={2.25} />
          </span>
          <span className="text-lg font-bold tracking-tight">SafePass.pro</span>
        </Link>

        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-1">
          {PRIMARY_NAV.map((item) => (
            <SiteNavLink
              key={item.href}
              item={item}
              active={isNavActive(item.href, location)}
              className="sp-nav-link"
            />
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={SOURCE_REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="sp-icon-btn"
            aria-label={sourceLabel}
            title={sourceLabel}
          >
            <GitHubMark size={20} />
          </a>
          <LanguageSwitch location={location} />
          <Link href={location === "/" ? "/password-strength-checker" : "/"} className="sp-btn sp-btn-primary sp-btn-sm !hidden sm:!inline-flex">
            {location === "/" ? "Check a password" : "Generate a password"}
          </Link>
          <button
            type="button"
            className="sp-menu-btn lg:!hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <nav
        id="mobile-menu"
        aria-label="Mobile navigation"
        className={`sp-mobile-menu lg:!hidden ${open ? "is-open" : ""}`}
        hidden={!open}
      >
        <ul>
          <li>
            <Link href="/" className="sp-mobile-link" aria-current={location === "/" ? "page" : undefined}>
              Password generator
            </Link>
          </li>
          {PRIMARY_NAV.map((item) => (
            <li key={item.href}>
              <SiteNavLink
                item={item}
                active={isNavActive(item.href, location)}
                className="sp-mobile-link"
              />
            </li>
          ))}
          <li>
            <a
              href={SOURCE_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="sp-mobile-link flex items-center gap-2"
            >
              <GitHubMark size={18} />
              {isEs ? "Código en GitHub" : "Source code on GitHub"}
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
