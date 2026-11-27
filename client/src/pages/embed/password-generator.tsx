import { PasswordGeneratorWidget } from "@/components/PasswordGeneratorWidget";
import { SEO } from "@/components/SEO";

/**
 * Bare generator for <iframe> embedding on other sites. No nav, footer or
 * analytics (the server strips the analytics block and allows framing for
 * this path only). The attribution link is the point: it's how the widget
 * earns links back to SafePass.pro.
 */
export default function EmbedPasswordGenerator() {
  return (
    <div className="sp-embed">
      <SEO
        title="Password Generator Widget | SafePass.pro"
        description="Embeddable password generator by SafePass.pro."
        canonical="https://safepass.pro/embed-password-generator"
        robots="noindex, follow"
      />
      <PasswordGeneratorWidget
        initialOptions={{
          length: 16,
          uppercase: true,
          lowercase: true,
          numbers: true,
          symbols: true,
          noSimilarCharacters: false,
          noDuplicates: false,
          noSequential: false,
          easyToRead: false,
          memorable: false,
          wordCount: 4,
        }}
        showCharacterSets
        showQrCode={false}
        showManagerTip={false}
        lengthMin={8}
        lengthMax={64}
      />
      <p className="sp-embed-credit">
        Generated in your browser, never stored ·{" "}
        <a href="https://safepass.pro/" target="_blank" rel="noopener">
          Password generator by SafePass.pro
        </a>
      </p>
    </div>
  );
}
