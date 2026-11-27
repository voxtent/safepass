import { AlertCircle } from "lucide-react";
import { SEO } from "@/components/SEO";
import { Link } from "wouter";
import { LandingNav } from "@/components/layout/LandingNav";
import { LandingFooter } from "@/components/layout/LandingFooter";
import { PRIMARY_NAV } from "@/lib/siteRoutes";
import { TOOL_PAGES } from "@shared/toolPages";

export default function NotFound() {
  return (
    <div className="safepass-page landing-page">
      <SEO
        title="Page Not Found | SafePass.pro"
        description="The requested page could not be found. Return to SafePass.pro to create strong, unique passwords."
        robots="noindex, follow"
      />

      <LandingNav />

      <main className="safepass-main flex items-center justify-center">
        <div className="safepass-card max-w-md w-full p-8 text-center">
          <div className="flex justify-center mb-4">
            <AlertCircle className="h-12 w-12 text-[#B8653F]" aria-hidden="true" />
          </div>
          <h1 className="text-2xl font-bold text-[#14201A] mb-4">404 Page Not Found</h1>
          <p className="text-[#5F6B64] mb-8">
            The page you&apos;re looking for doesn&apos;t exist or has been moved.
          </p>
          <Link href="/" className="safepass-btn-primary w-full">
            Return to SafePass.pro
          </Link>

          <nav aria-label="Popular pages" className="mt-10 text-left">
            <h2 className="text-sm font-bold text-[#14201A] mb-3">
              Popular pages
            </h2>
            <ul className="space-y-2 text-sm">
              {PRIMARY_NAV.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-[#B8653F] hover:underline">
                    {item.label}
                  </Link>
                </li>
              ))}
              {TOOL_PAGES.map((tool) => (
                <li key={tool.path}>
                  <Link href={tool.path} className="text-[#8B9B90] hover:text-[#B8653F] hover:underline">
                    {tool.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </main>

      <LandingFooter />
    </div>
  );
}
