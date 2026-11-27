import { Link } from "wouter";
import { ToolPageShell } from "@/components/layout/ToolPageShell";
import { PasswordGeneratorWidget } from "@/components/PasswordGeneratorWidget";
import { getToolPage } from "@shared/toolPages";

const TOOL = getToolPage("/wifi-password-generator")!;

export default function WifiPasswordGenerator() {
  return (
    <ToolPageShell
      tool={TOOL}
      body={
        <>
          <h2>How to share your Wi-Fi password with a QR code</h2>
          <p>
            Long Wi-Fi passwords are secure, but painful to share. Reading{" "}
            <code>bVGyU3SzKoBxDx4W</code> over the phone or typing it on a guest&apos;s phone
            keyboard invites mistakes. SafePass.pro fixes that with a one-tap QR code — generated
            entirely in your browser, never sent to our servers.
          </p>
          <ol>
            <li>
              <strong>Generate a strong password</strong> using the tool above (20+ characters
              recommended).
            </li>
            <li>
              <strong>Tap the QR icon</strong> in the top-right of the password panel and choose{" "}
              <em>Send to phone</em>.
            </li>
            <li>
              <strong>Ask your guest to scan</strong> the code with their phone camera (iPhone and
              Android both support this natively).
            </li>
            <li>
              <strong>They copy the password</strong> from the scan result and paste it into Wi-Fi
              settings — or you paste it into your router admin page first, then they connect.
            </li>
          </ol>
          <p>
            Works for house guests, Airbnb visitors, office visitors, and family devices. Prefer
            typing on a TV or game console? Enable <strong>no similar characters</strong> in
            Advanced options so <code>0</code>/<code>O</code> and <code>1</code>/<code>l</code>{" "}
            never appear.
          </p>
          <p>
            Need a general password instead? Use the{" "}
            <Link href="/">main password generator</Link> — it includes the same QR share feature.
            Read the full guide:{" "}
            <Link href="/blog/share-wifi-password-qr-code">
              how to share a Wi-Fi password with a QR code
            </Link>
            .
          </p>
        </>
      }
    >
      <PasswordGeneratorWidget
        initialOptions={{
          length: 20,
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
        showLength
        lengthMin={12}
        lengthMax={63}
        lengthHelp="WPA2/WPA3 supports up to 63 characters — 20+ is recommended for a home network."
        showCharacterSets
        advancedOptions={["noSimilarCharacters", "noDuplicates"]}
        showExport
        showQrCode
        outputLabel="Wi-Fi password"
        ctaLabel="Generate New Wi-Fi Password"
        qrModalTitle="Send Wi-Fi password to phone"
        qrModalDescription="Have your guest scan this code with their phone camera. The password is encoded locally in your browser — it never touches our servers."
        qrValueLabel="Wi-Fi password"
        qrHint="Sharing with guests? Tap the QR icon above to send this password to a phone — no typing required."
      />
    </ToolPageShell>
  );
}
