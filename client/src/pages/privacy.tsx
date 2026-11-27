import { Link } from "wouter";
import { ContentLayout } from "@/components/layout/ContentLayout";
import { CONTACT } from "@shared/site";

export default function Privacy() {
  return (
    <ContentLayout
      title="Privacy Policy | SafePass.pro - Secure Password Generator"
      description="Learn how SafePass.pro works as a non-server password generator: passwords are created in your browser—nothing is stored on our servers."
      path="/privacy"
      h1="Privacy Policy"
      intro="Last updated: December 21, 2025"
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Privacy Policy" },
      ]}
    >
      <section>
        <h2>Introduction</h2>
        <p>
          At SafePass.pro, we take your privacy seriously. This Privacy Policy explains how we handle
          information when you use our secure password generator service. The key principle behind
          SafePass.pro is simple: <strong>your passwords never leave your browser</strong>.
        </p>
      </section>

      <section>
        <h2>Information We Don&apos;t Collect</h2>
        <p>SafePass.pro is designed with privacy-first principles. We do NOT collect, store, or transmit:</p>
        <ul>
          <li>Any passwords you generate</li>
          <li>Your password preferences or settings</li>
          <li>Personal identification information</li>
          <li>Cookies for tracking purposes</li>
          <li>User accounts or login credentials</li>
        </ul>
      </section>

      <section>
        <h2>How Password Generation Works</h2>
        <p>
          All password generation happens entirely within your web browser using JavaScript. We use
          cryptographically secure random number generation (Web Crypto API) to create passwords. No
          passwords are ever sent to our servers or stored anywhere outside your device.
        </p>
      </section>

      <section>
        <h2>Password Breach Checking</h2>
        <p>When you use our breach checking feature, we use the Have I Been Pwned API with k-Anonymity:</p>
        <ul>
          <li>Your password is hashed locally in your browser using SHA-1</li>
          <li>Only the first 5 characters of the hash are sent to the API</li>
          <li>The API returns all matching hashes, and the comparison happens locally</li>
          <li>Your actual password is never transmitted over the network</li>
        </ul>
      </section>

      <section>
        <h2>Analytics</h2>
        <p>
          We use Google Analytics to understand how visitors use our site. This includes anonymous
          information such as page views, browser type, and general geographic location. This data
          helps us improve our service but does not include any password-related information.
        </p>
      </section>

      <section>
        <h2>Third-Party Services</h2>
        <p>SafePass.pro uses the following third-party services:</p>
        <ul>
          <li>
            <strong>Have I Been Pwned API</strong> — For breach checking (privacy-preserving k-Anonymity)
          </li>
          <li>
            <strong>Google Analytics</strong> — For anonymous usage statistics
          </li>
        </ul>
      </section>

      <section>
        <h2>Data Security</h2>
        <p>
          Our website is served over HTTPS to ensure all communications between your browser and our
          servers are encrypted. Since passwords are generated locally and never transmitted, they
          cannot be intercepted or compromised through our service.
        </p>
      </section>

      <section>
        <h2>Children&apos;s Privacy</h2>
        <p>
          SafePass.pro does not knowingly collect any information from children under 13 years of age.
          Our service is designed to be used by anyone who needs to generate secure passwords.
        </p>
      </section>

      <section>
        <h2>Changes to This Policy</h2>
        <p>
          We may update this Privacy Policy from time to time. Any changes will be posted on this page
          with an updated revision date. We encourage you to review this policy periodically.
        </p>
      </section>

      <section>
        <h2>Contact Us</h2>
        <p>
          If you have any questions about this Privacy Policy, email{" "}
          <a href={`mailto:${CONTACT.security}`}>{CONTACT.security}</a> or visit{" "}
          <a href="https://voxtent.com" target="_blank" rel="noopener noreferrer">
            Voxtent.com
          </a>
          .
        </p>
        <p className="not-prose text-sm">
          <Link href="/terms" className="text-[#B8653F] font-medium hover:underline">
            Terms of Service
          </Link>
        </p>
      </section>
    </ContentLayout>
  );
}
