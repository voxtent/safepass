import { Link } from "wouter";
import { ContentLayout } from "@/components/layout/ContentLayout";
import { CONTACT } from "@shared/site";

export default function Terms() {
  return (
    <ContentLayout
      title="Terms of Service | SafePass.pro - Secure Password Generator"
      description="Read the Terms of Service for SafePass.pro, a free secure password generator. Learn about your rights and responsibilities when using our service."
      path="/terms"
      h1="Terms of Service"
      intro="Last updated: December 21, 2025"
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Terms of Service" },
      ]}
    >
      <section>
        <h2>Acceptance of Terms</h2>
        <p>
          By accessing and using SafePass.pro (&quot;the Service&quot;), you accept and agree to be bound by
          these Terms of Service. If you do not agree to these terms, please do not use the Service.
        </p>
      </section>

      <section>
        <h2>Description of Service</h2>
        <p>
          SafePass.pro is a free, web-based password generator that creates secure, customizable
          passwords directly in your browser. The Service includes password generation, strength
          analysis, breach checking, and export functionality.
        </p>
      </section>

      <section>
        <h2>Use of the Service</h2>
        <p>You may use SafePass.pro for lawful purposes only. You agree not to:</p>
        <ul>
          <li>Use the Service for any illegal or unauthorized purpose</li>
          <li>Attempt to gain unauthorized access to our systems or networks</li>
          <li>Interfere with or disrupt the Service or servers</li>
          <li>
            Use automated systems to access the Service in a manner that sends more requests than a
            human could reasonably produce
          </li>
          <li>Reverse engineer, decompile, or disassemble any part of the Service</li>
        </ul>
      </section>

      <section>
        <h2>Password Security Disclaimer</h2>
        <p>
          While SafePass.pro uses cryptographically secure methods to generate passwords, we cannot
          guarantee absolute security. The security of your passwords ultimately depends on how you
          use and store them. We recommend using a reputable password manager to store your passwords
          securely.
        </p>
      </section>

      <section>
        <h2>Breach Checking Service</h2>
        <p>
          Our breach checking feature uses the Have I Been Pwned API to check if passwords appear in
          known data breaches. This service is provided &quot;as-is&quot; and we cannot guarantee that all
          breaches are included in the database. A password not found in breaches does not guarantee it
          has never been compromised.
        </p>
      </section>

      <section>
        <h2>Intellectual Property</h2>
        <p>
          The Service and its original content, features, and functionality are owned by SafePass.pro
          and are protected by international copyright, trademark, and other intellectual property laws.
          The passwords you generate are yours to use as you see fit.
        </p>
      </section>

      <section>
        <h2>Limitation of Liability</h2>
        <p>
          SafePass.pro is provided &quot;as is&quot; without any warranties, express or implied. We shall not
          be liable for any indirect, incidental, special, consequential, or punitive damages resulting
          from your use of or inability to use the Service.
        </p>
      </section>

      <section>
        <h2>Disclaimer of Warranties</h2>
        <p>We do not warrant that:</p>
        <ul>
          <li>The Service will be uninterrupted, secure, or error-free</li>
          <li>The results obtained from using the Service will be accurate or reliable</li>
          <li>Any errors in the Service will be corrected</li>
        </ul>
      </section>

      <section>
        <h2>Indemnification</h2>
        <p>
          You agree to indemnify and hold harmless SafePass.pro and its operators from any claims,
          damages, losses, liabilities, and expenses arising out of your use of the Service or
          violation of these Terms.
        </p>
      </section>

      <section>
        <h2>Changes to Terms</h2>
        <p>
          We reserve the right to modify these Terms at any time. We will notify users of any
          significant changes by updating the &quot;Last updated&quot; date at the top of this page. Your
          continued use of the Service after changes constitutes acceptance of the new Terms.
        </p>
      </section>

      <section>
        <h2>Governing Law</h2>
        <p>
          These Terms shall be governed by and construed in accordance with applicable laws, without
          regard to conflict of law principles.
        </p>
      </section>

      <section>
        <h2>Contact</h2>
        <p>
          For questions about these Terms of Service, email{" "}
          <a href={`mailto:${CONTACT.security}`}>{CONTACT.security}</a> or visit{" "}
          <a href="https://voxtent.com" target="_blank" rel="noopener noreferrer">
            Voxtent.com
          </a>
          .
        </p>
        <p className="not-prose text-sm">
          <Link href="/privacy" className="text-[#B8653F] font-medium hover:underline">
            Privacy Policy
          </Link>
        </p>
      </section>
    </ContentLayout>
  );
}
