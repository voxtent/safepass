import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { getPageMeta } from "@/lib/siteRoutes";

const META = getPageMeta("/embed-password-generator")!;

export const EMBED_SNIPPET = `<iframe src="https://safepass.pro/embed/password-generator" title="Password generator" width="100%" height="560" style="border:0;max-width:960px" loading="lazy"></iframe>
<p style="font-size:13px">Password generator by <a href="https://safepass.pro/">SafePass.pro</a></p>`;

function CopySnippet() {
  const [copied, setCopied] = useState(false);
  return (
    <div className="sp-card overflow-hidden w-full max-w-3xl">
      <div className="flex items-center justify-between gap-3 px-5 py-3 border-b border-[#E6E0D6]">
        <span className="text-sm font-semibold text-[#14201A]">Embed code</span>
        <button
          type="button"
          className="sp-btn sp-btn-primary sp-btn-sm"
          onClick={async () => {
            await navigator.clipboard.writeText(EMBED_SNIPPET);
            setCopied(true);
            setTimeout(() => setCopied(false), 1600);
          }}
        >
          {copied ? <Check size={16} /> : <Copy size={16} />}
          {copied ? "Copied" : "Copy code"}
        </button>
      </div>
      <pre className="font-geist-mono text-xs sm:text-sm text-[#14201A] p-5 whitespace-pre-wrap break-all bg-[#FBFAF7]">
        {EMBED_SNIPPET}
      </pre>
    </div>
  );
}

export default function EmbedExplainer() {
  return (
    <PageShell
      path="/embed-password-generator"
      title={META.title}
      description={META.description}
      h1="Add a free password generator to your website"
      intro={
        <p>
          Paste two lines of HTML and your visitors get a strong password generator on your page. It runs in their
          browser, sets no cookies and loads no analytics.
        </p>
      }
      breadcrumbs={[{ label: "Embed the generator" }]}
      faq={[
        {
          question: "Does the widget track my visitors?",
          answer:
            "No. The embedded page loads no analytics, sets no cookies and never sends generated passwords anywhere. The only network request it makes is the optional breach check, which sends a five-character hash prefix to Have I Been Pwned.",
        },
        {
          question: "Can I change the size?",
          answer: "Yes. Change the width and height attributes on the iframe. About 560 pixels high fits the tool on desktop; allow more on narrow screens.",
        },
        {
          question: "Is it really free?",
          answer: "Yes. All we ask is that you keep the small credit link under the widget.",
        },
      ]}
      related={[
        { label: "Strong password generator", href: "/" },
        { label: "Developer secret generators", href: "/developer-tools" },
        { label: "About SafePass.pro", href: "/about" },
      ]}
      body={
        <>
          <h2>Who it is for</h2>
          <p>
            IT help pages, school and library sites, onboarding guides, hosting control panels and blogs that write
            about security. Anywhere you tell people to &quot;use a strong password&quot;, you can now give them one.
          </p>
          <h2>Preview</h2>
          <p>This is exactly what your visitors will see.</p>
          <iframe
            src="/embed/password-generator"
            title="Password generator preview"
            width="100%"
            height="620"
            loading="lazy"
            className="sp-embed-preview"
          />
        </>
      }
    >
      <CopySnippet />
    </PageShell>
  );
}
