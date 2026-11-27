import { ReactNode } from "react";
import { Link } from "wouter";
import { ArrowLeft } from "lucide-react";
import { LandingNav } from "./LandingNav";
import { LandingFooter } from "./LandingFooter";
import { SEO } from "@/components/SEO";
import { StructuredData } from "@/components/StructuredData";
import { canonicalUrl } from "@/lib/siteRoutes";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface ContentLayoutProps {
  title: string;
  description: string;
  path: string;
  h1: string;
  intro?: string;
  breadcrumbs?: BreadcrumbItem[];
  schema?: { type: string; data: Record<string, unknown> };
  injectClientSchema?: boolean;
  children: ReactNode;
}

export function ContentLayout({
  title,
  description,
  path,
  h1,
  intro,
  breadcrumbs,
  schema,
  injectClientSchema = true,
  children,
}: ContentLayoutProps) {
  const canonical = canonicalUrl(path);

  const breadcrumbSchema =
    injectClientSchema && breadcrumbs?.length
      ? {
          itemListElement: breadcrumbs.map((item, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: item.label,
            ...(item.href ? { item: canonicalUrl(item.href) } : {}),
          })),
        }
      : null;

  return (
    <div className="safepass-page landing-page">
      <SEO title={title} description={description} canonical={canonical} />
      {injectClientSchema && schema && (
        <StructuredData type={schema.type} data={schema.data} />
      )}
      {breadcrumbSchema && <StructuredData type="BreadcrumbList" data={breadcrumbSchema} />}

      <LandingNav />

      <main className="safepass-main">
        <article className="max-w-4xl mx-auto">
          {breadcrumbs && breadcrumbs.length > 0 && (
            <nav aria-label="Breadcrumb" className="safepass-breadcrumb">
              <ol className="flex flex-wrap items-center gap-1">
                {breadcrumbs.map((item, index) => (
                  <li key={item.label} className="flex items-center gap-1">
                    {index > 0 && <span aria-hidden="true">/</span>}
                    {item.href ? (
                      <Link href={item.href}>{item.label}</Link>
                    ) : (
                      <span aria-current="page">{item.label}</span>
                    )}
                  </li>
                ))}
              </ol>
            </nav>
          )}

          <header className="mb-10 space-y-4">
            <h1 className="sp-h1">{h1}</h1>
            {intro && <p className="text-lg text-[#5F6B64] leading-relaxed max-w-3xl">{intro}</p>}
          </header>

          <div className="safepass-prose">{children}</div>

          <div className="mt-12 pt-8 border-t border-[#E6E0D6]">
            <Link href="/" className="safepass-btn-outline inline-flex">
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              Generate a secure password
            </Link>
          </div>
        </article>
      </main>

      <LandingFooter />
    </div>
  );
}
