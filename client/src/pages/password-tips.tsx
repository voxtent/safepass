import { ContentLayout } from "@/components/layout/ContentLayout";
import { Link } from "wouter";

export default function PasswordTips() {
  return (
    <ContentLayout
      title="Password Security Tips – Stay Safe Online | SafePass.pro"
      description="Expert password security tips: length, uniqueness, password managers, 2FA, and what to do after a breach. Protect every account you own."
      path="/password-tips"
      h1="Password Security Tips"
      intro="Strong passwords are your first line of defense against account takeover. Follow these evidence-based practices to protect every login you have."
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Password Tips" },
      ]}
    >
      <h2>Use a Unique Password for Every Account</h2>
      <p>
        Credential stuffing — trying a leaked email/password pair on other sites — is one of the
        most common attack methods. If you reuse passwords, a breach on one shopping site can
        compromise your email, bank, and social accounts. Generate a unique password for every
        service with the{" "}
        <Link href="/">SafePass.pro generator</Link>.
      </p>

      <h2>Length Beats Complexity</h2>
      <p>
        A 16-character random password with mixed character types would take centuries to crack
        with current hardware. An 8-character password with symbols can fall in hours. Use at
        least 16 characters for everyday accounts and 20 or more for email, banking, and your
        password manager master password. Use the{" "}
        <Link href="/">SafePass.pro generator</Link> to create one instantly.
      </p>

      <h2>Use a Password Manager</h2>
      <p>
        Remembering dozens of unique passwords is impossible without help. A password manager
        stores credentials in an encrypted vault, auto-fills logins, and generates strong
        passwords on demand. Read our guide:{" "}
        <Link href="/blog/why-use-a-password-manager">
          Why You Need a Password Manager
        </Link>.
      </p>

      <h2>Enable Two-Factor Authentication (2FA)</h2>
      <p>
        Even a strong password can be phished or leaked. Two-factor authentication requires a
        second proof of identity — a code from an app, a hardware key, or a biometric check.
        Enable 2FA on email, banking, cloud storage, and social accounts first. See our{" "}
        <Link href="/blog/two-factor-authentication-guide">2FA guide</Link> for method
        comparisons.
      </p>

      <h2>Avoid Predictable Patterns</h2>
      <ul>
        <li>Never use personal info: names, birthdays, pet names, or addresses</li>
        <li>Avoid keyboard patterns: <code>qwerty</code>, <code>123456</code>, <code>abc123</code></li>
        <li>Do not append <code>!</code> or <code>1</code> to a dictionary word — bots try these first</li>
        <li>Skip common substitutions like <code>@</code> for <code>a</code> — they are in every cracking dictionary</li>
      </ul>

      <h2>Check Passwords Against Breach Databases</h2>
      <p>
        A password that looks random may already be compromised if it appeared in a past breach.
        SafePass.pro checks every generated password against Have I Been Pwned automatically. To
        test a password you already use, open the{" "}
        <Link href="/password-strength-checker">password strength checker</Link>. If a password
        is flagged, regenerate immediately — never use a known-leaked credential.
      </p>

      <h2>What to Do After a Breach</h2>
      <ol>
        <li>Change the affected password immediately using a newly generated one</li>
        <li>Change the same password on any other site where you reused it</li>
        <li>Enable 2FA if you have not already</li>
        <li>Review recent account activity for unauthorized logins or transactions</li>
        <li>Consider a credit freeze if financial data was exposed</li>
      </ol>

      <h2>Watch Out for Phishing</h2>
      <p>
        Attackers do not always need to crack passwords — they trick you into handing them over.
        Learn to identify suspicious emails in our{" "}
        <Link href="/blog/how-to-spot-phishing-emails">phishing detection guide</Link>.
      </p>

      <h2>Free Tools to Help</h2>
      <ul>
        <li>
          <Link href="/">Strong password generator</Link> — random passwords with breach checks
        </li>
        <li>
          <Link href="/passphrase-generator">Passphrase generator</Link> — memorable
          multi-word passwords
        </li>
        <li>
          <Link href="/wifi-password-generator">Wi-Fi generator</Link> — strong router
          passwords with QR share to guest phones
        </li>
        <li>
          <Link href="/pin-generator">PIN generator</Link> — random numeric PINs
        </li>
        <li>
          <Link href="/password-strength-checker">Strength checker</Link> — test passwords
          against Have I Been Pwned
        </li>
      </ul>
    </ContentLayout>
  );
}
