import { type ReactNode } from "react";
import { Link } from "wouter";
import { ArrowRight, ChevronDown } from "lucide-react";
import { LandingNav } from "./LandingNav";
import { LandingFooter } from "./LandingFooter";
import { SEO } from "@/components/SEO";
import { canonicalUrl } from "@/lib/siteRoutes";
import { ui, type Lang } from "@/lib/i18n";

export interface ShellLink {
  label: string;
  href: string;
}

export interface PageShellProps {
  path: string;
  title: string;
  description: string;
  h1: string;
  intro: ReactNode;
  /** Breadcrumb trail after "Home"; the last item is the current page. */
  breadcrumbs: { label: string; href?: string }[];
  faq?: ReadonlyArray<{ question: string; answer: string }>;
  related?: ShellLink[];
  lang?: Lang;
  /** The interactive tool (rendered right under the intro). */
  children?: ReactNode;
  /** Server-rendered explanatory copy under the tool. */
  body?: ReactNode;
  /** Optional small label above the H1. */
  eyebrow?: string;
}

/** Shared layout for every tool, hub and guide page. */
export function PageShell({
  path,
  title,
  description,
  h1,
  intro,
  breadcrumbs,
  faq = [],
  related = [],
  lang = "en",
  children,
  body,
  eyebrow,
}: PageShellProps) {
  const t = ui(lang);

  return (
    <div className="safepass-page landing-page" lang={lang}>
      <SEO title={title} description={description} canonical={canonicalUrl(path)} />

      <LandingNav />

      <main id="main-content" className="safepass-main flex flex-col gap-10 lg:gap-14">
        <div className="space-y-5">
          <nav aria-label="Breadcrumb" className="safepass-breadcrumb">
            <ol className="flex flex-wrap items-center gap-1.5">
              <li className="flex items-center gap-1.5">
                <Link href={lang === "es" ? "/es/generador-de-contrasenas" : "/"}>{t.home}</Link>
                <span aria-hidden="true">/</span>
              </li>
              {breadcrumbs.map((crumb, i) => {
                const last = i === breadcrumbs.length - 1;
                return (
                  <li key={crumb.label} className="flex items-center gap-1.5" aria-current={last ? "page" : undefined}>
                    {crumb.href && !last ? <Link href={crumb.href}>{crumb.label}</Link> : crumb.label}
                    {!last && <span aria-hidden="true">/</span>}
                  </li>
                );
              })}
            </ol>
          </nav>

          <header className="space-y-4 max-w-3xl">
            {eyebrow && <p className="sp-eyebrow">{eyebrow}</p>}
            <h1 className="sp-h1">{h1}</h1>
            <div className="text-lg text-[#5F6B64] leading-relaxed">{intro}</div>
          </header>
        </div>

        {children}

        {body && <section className="safepass-prose max-w-3xl">{body}</section>}

        {faq.length > 0 && (
          <section className="w-full max-w-3xl" aria-labelledby="page-faq-heading">
            <h2 id="page-faq-heading" className="sp-h2 mb-5">
              {t.faqHeading}
            </h2>
            <div className="safepass-faq space-y-3">
              {faq.map((item) => (
                <details key={item.question}>
                  <summary>
                    {item.question}
                    <ChevronDown className="sp-faq-chevron h-5 w-5 shrink-0" aria-hidden="true" />
                  </summary>
                  <p className="text-[#5F6B64] leading-relaxed mt-3">{item.answer}</p>
                </details>
              ))}
            </div>
          </section>
        )}

        {related.length > 0 && (
          <section className="w-full max-w-5xl space-y-5" aria-labelledby="related-heading">
            <h2 id="related-heading" className="sp-h2">
              {t.relatedHeading}
            </h2>
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="safepass-link-card">
                    <span>{item.label}</span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </main>

      <LandingFooter lang={lang} />
    </div>
  );
}
