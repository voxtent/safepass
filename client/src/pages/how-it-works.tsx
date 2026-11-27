import { ContentLayout } from "@/components/layout/ContentLayout";
import { Link } from "wouter";

export default function HowItWorks() {
  return (
    <ContentLayout
      title="How SafePass.pro Works | SafePass.pro"
      description="Learn how SafePass.pro generates passwords locally in your browser, checks breaches via Have I Been Pwned, and keeps your credentials private."
      path="/how-it-works"
      h1="How SafePass.pro Works"
      intro="SafePass.pro is a browser-based password generator that creates random passwords on your device — never on our servers. Here is exactly what happens when you use the tool."
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "How It Works" },
      ]}
    >
      <h2>Local Generation, Zero Storage</h2>
      <p>
        When you open SafePass.pro, the entire generator runs in your web browser using
        JavaScript. Passwords are built with{" "}
        <code>crypto.getRandomValues()</code>, the same cryptographically secure API used by
        password managers and security tools. Your generated password is never transmitted to
        our servers and is never logged.
      </p>

      <h2>Step-by-Step: Using the Generator</h2>
      <ol>
        <li>
          <strong>Choose your settings.</strong> Set password length (8–128 characters) and
          toggle character sets: uppercase, lowercase, numbers, and symbols. Advanced options
          let you exclude similar characters (like <code>l</code> and <code>1</code>),
          duplicates, or sequential patterns.
        </li>
        <li>
          <strong>Generate instantly.</strong> A new random password appears immediately. Click
          regenerate anytime for a fresh credential.
        </li>
        <li>
          <strong>Check the strength meter.</strong> SafePass.pro scores your password based on
          length, character diversity, and common patterns. Aim for &quot;Strong&quot; or
          &quot;Very Strong&quot; before using it.
        </li>
        <li>
          <strong>Run a breach check.</strong> The tool queries the{" "}
          <a
            href="https://haveibeenpwned.com/"
            rel="noopener noreferrer"
            target="_blank"
          >
            Have I Been Pwned
          </a>{" "}
          database to see if your password has appeared in known data breaches.
        </li>
        <li>
          <strong>Copy or export.</strong> Copy the password to your clipboard or export an
          AES-encrypted text file protected by a passphrase you choose.
        </li>
      </ol>

      <h2>How Breach Checking Protects Your Privacy</h2>
      <p>
        SafePass.pro uses the k-anonymity model from Have I Been Pwned. Instead of sending your
        full password to the API, only the first five characters of its SHA-1 hash are
        transmitted. The API returns all matching hash suffixes, and your browser compares them
        locally. Your complete password never leaves your device during a breach check.
      </p>

      <h2>Memorable and Easy-to-Read Modes</h2>
      <p>
        Need a passphrase you can type from memory? Use our{" "}
        <Link href="/passphrase-generator">passphrase generator</Link> to create
        multi-word passwords from the EFF large wordlist. For router credentials, the{" "}
        <Link href="/wifi-password-generator">Wi-Fi password generator</Link> produces
        strong WPA2/WPA3 passwords and includes a{" "}
        <strong>QR code share</strong> so guests scan the password onto their phone instead of
        typing it.
      </p>

      <h2>Dedicated Password Tools</h2>
      <p>
        SafePass.pro includes focused generators for common use cases — each runs entirely
        in your browser:
      </p>
      <ul>
        <li>
          <Link href="/passphrase-generator">Passphrase generator</Link> — diceware-style
          multi-word passphrases
        </li>
        <li>
          <Link href="/wifi-password-generator">Wi-Fi password generator</Link> — random
          router passwords for WPA2/WPA3, with QR share to phone
        </li>
        <li>
          <Link href="/pin-generator">PIN generator</Link> — secure 4, 6, or 8-digit PINs
        </li>
        <li>
          <Link href="/password-strength-checker">Password strength checker</Link> — test an
          existing password and check Have I Been Pwned
        </li>
      </ul>

      <h2>What SafePass.pro Does Not Do</h2>
      <ul>
        <li>Store passwords in a database</li>
        <li>Require an account or email address</li>
        <li>Track which passwords you generate</li>
        <li>Send passwords to third parties (except the partial hash for breach checks)</li>
      </ul>

      <p>
        Ready to create your first password? Head to the{" "}
        <Link href="/">password generator</Link>, try a{" "}
        <Link href="/passphrase-generator">passphrase</Link> or{" "}
        <Link href="/wifi-password-generator">Wi-Fi password</Link>, or read our{" "}
        <Link href="/password-tips">password security tips</Link> for best practices.
      </p>
    </ContentLayout>
  );
}
