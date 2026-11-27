import { useCallback, useEffect, useState } from "react";
import { Check, Copy, RefreshCw } from "lucide-react";
import { generateSecret, wordpressSalts, type SecretFormat } from "@shared/generators";

interface SecretGeneratorProps {
  bytes: number;
  format: SecretFormat;
  envVar?: string;
  cli: { label: string; cmd: string }[];
}

const FORMAT_LABELS: Partial<Record<SecretFormat, string>> = {
  hex: "Hex",
  base64: "Base64",
  base64url: "Base64url",
};

/** Byte-length choices for the encodings where length is adjustable. */
const BYTE_CHOICES = [16, 32, 48, 64];

function makeSecret(bytes: number, format: SecretFormat) {
  return format === "wordpress" ? wordpressSalts() : generateSecret(bytes, format);
}

function CopyButton({ text, label }: { text: string; label: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      className="sp-btn sp-btn-ghost shrink-0"
      onClick={async () => {
        await navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 1600);
      }}
      aria-label={label}
    >
      {copied ? <Check size={16} /> : <Copy size={16} />}
      {copied ? "Copied" : "Copy"}
    </button>
  );
}

/** Developer secret generator: value, .env line, CLI equivalents. Runs entirely in the browser. */
export function SecretGenerator({ bytes: initialBytes, format: initialFormat, envVar, cli }: SecretGeneratorProps) {
  const adjustable = initialFormat === "hex" || initialFormat === "base64" || initialFormat === "base64url";
  const [bytes, setBytes] = useState(initialBytes);
  const [format, setFormat] = useState<SecretFormat>(initialFormat);
  const [prefix, setPrefix] = useState("");
  // Render a stable placeholder on the server; the real secret only ever exists in the browser.
  const [secret, setSecret] = useState("");

  const regenerate = useCallback(() => setSecret(makeSecret(bytes, format)), [bytes, format]);
  useEffect(regenerate, [regenerate]);

  const value = prefix + secret;
  const envLine = envVar ? `${envVar}=${format === "django" || format === "base64" ? `"${value}"` : value}` : "";
  const multiline = format === "wordpress";

  return (
    <div className="w-full max-w-5xl space-y-4">
      <div className="sp-tool">
        <div className="sp-tool-output p-6 sm:p-8 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm font-medium text-[#9DB3A5]">
              {multiline ? "wp-config.php keys and salts" : envVar ? envVar : "Your secret"}
            </p>
            <div className="flex gap-2">
              <button type="button" className="sp-btn sp-btn-on-dark" onClick={regenerate}>
                <RefreshCw size={16} aria-hidden="true" />
                Regenerate
              </button>
              <CopyButton text={value} label="Copy secret" />
            </div>
          </div>
          {multiline ? (
            <pre className="font-geist-mono text-xs sm:text-sm text-[#E8F5E9] whitespace-pre-wrap break-all leading-relaxed min-h-[12rem]">
              {value || "Generating in your browser…"}
            </pre>
          ) : (
            <p
              className="font-geist-mono text-lg sm:text-2xl text-[#E8F5E9] break-all leading-snug min-h-[3.5rem]"
              aria-live="polite"
            >
              {value || "Generating in your browser…"}
            </p>
          )}
          <p className="text-sm text-[#9DB3A5]">Generated on your device with the Web Crypto API. Never sent or stored.</p>
        </div>

        {(adjustable || envLine) && (
          <div className="bg-white p-6 sm:p-8 space-y-6 border-t border-[#E6E0D6]">
            {adjustable && (
              <div className="grid gap-5 sm:grid-cols-3">
                <label className="space-y-2 block">
                  <span className="sp-label">Encoding</span>
                  <select
                    className="sp-input"
                    value={format}
                    onChange={(e) => setFormat(e.target.value as SecretFormat)}
                  >
                    {(["hex", "base64", "base64url"] as const).map((f) => (
                      <option key={f} value={f}>
                        {FORMAT_LABELS[f]}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="space-y-2 block">
                  <span className="sp-label">Random bytes</span>
                  <select className="sp-input" value={bytes} onChange={(e) => setBytes(Number(e.target.value))}>
                    {BYTE_CHOICES.map((b) => (
                      <option key={b} value={b}>
                        {b} bytes ({b * 8} bits)
                      </option>
                    ))}
                  </select>
                </label>
                <label className="space-y-2 block">
                  <span className="sp-label">Prefix (optional)</span>
                  <input
                    className="sp-input"
                    value={prefix}
                    maxLength={24}
                    placeholder="e.g. sk_live_"
                    onChange={(e) => setPrefix(e.target.value.replace(/\s/g, ""))}
                  />
                </label>
              </div>
            )}
            {envLine && (
              <div className="space-y-2">
                <span className="sp-label">.env line</span>
                <div className="flex items-center gap-2">
                  <code className="sp-code flex-1 min-w-0 truncate">{envLine}</code>
                  <CopyButton text={envLine} label="Copy .env line" />
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {cli.length > 0 && (
        <div className="sp-card p-6 sm:p-8 space-y-4">
          <h2 className="text-base font-semibold text-[#14201A]">Prefer the terminal?</h2>
          <ul className="space-y-3">
            {cli.map((c) => (
              <li key={c.label} className="space-y-1.5">
                <span className="sp-label">{c.label}</span>
                <div className="flex items-center gap-2">
                  <code className="sp-code flex-1 min-w-0 overflow-x-auto whitespace-nowrap">{c.cmd}</code>
                  <CopyButton text={c.cmd} label={`Copy ${c.label} command`} />
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
