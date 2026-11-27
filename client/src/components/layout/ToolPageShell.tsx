import { type ReactNode } from "react";
import { PageShell } from "./PageShell";
import { TOOLS_BREADCRUMB } from "@/lib/siteRoutes";
import { TOOL_PAGES, type ToolPage } from "@shared/toolPages";

interface ToolPageShellProps {
  tool: ToolPage;
  children: ReactNode;
  body?: ReactNode;
}

/** Layout for the original hand-written tool pages (passphrase, Wi-Fi, PIN, strength checker). */
export function ToolPageShell({ tool, children, body }: ToolPageShellProps) {
  const related = [
    { label: "Strong password generator", href: "/" },
    ...TOOL_PAGES.filter((t) => t.path !== tool.path).map((t) => ({ label: t.label, href: t.path })),
    { label: "Password generators by length", href: "/password-generators" },
    { label: "Developer secret generators", href: "/developer-tools" },
  ];

  return (
    <PageShell
      path={tool.path}
      title={tool.title}
      description={tool.description}
      h1={tool.h1}
      intro={tool.intro}
      breadcrumbs={[{ label: TOOLS_BREADCRUMB.label, href: "/password-generators" }, { label: tool.breadcrumbLabel }]}
      faq={tool.faq}
      related={related}
      body={body}
    >
      {children}
    </PageShell>
  );
}
