import { Link } from "wouter";
import { ExternalLink } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { getPageMeta } from "@/lib/siteRoutes";
import { AFFILIATES, AFFILIATE_DISCLOSURE, hasAnyAffiliate } from "@/config/affiliates";
import { AUTHOR } from "@shared/author";

const PATH = "/best-free-password-managers";
const META = getPageMeta(PATH)!;

interface Manager {
  id: string;
  name: string;
  site?: string;
  bestFor: string;
  free: string;
  watchOut: string;
}

/**
 * Plans and limits change. Before publishing, re-check each vendor's pricing
 * page. No prices are quoted here on purpose.
 */
const MANAGERS: Manager[] = [
  {
    id: "bitwarden",
    name: "Bitwarden",
    site: "https://bitwarden.com/",
    bestFor: "Most people who want one free manager on every device.",
    free: "Unlimited passwords on unlimited devices, browser extensions and mobile apps. Open source and independently audited.",
    watchOut: "Storing two-factor codes inside the vault is a paid feature. The interface is plain rather than polished.",
  },
  {
    id: "proton-pass",
    name: "Proton Pass",
    site: "https://proton.me/pass",
    bestFor: "Privacy-minded people, especially if you already use Proton Mail.",
    free: "Unlimited logins and devices, plus a limited number of hide-my-email aliases so you can sign up without your real address.",
    watchOut: "Some features, such as more aliases and vault sharing, need a paid plan.",
  },
  {
    id: "keepassxc",
    name: "KeePassXC",
    site: "https://keepassxc.org/",
    bestFor: "People who want everything offline in a file they control.",
    free: "Completely free and open source. Your vault is an encrypted file on your own computer.",
    watchOut: "No built-in sync. You move the file yourself (or with a cloud drive), and phones need a separate KeePass-compatible app.",
  },
  {
    id: "apple",
    name: "Apple Passwords",
    bestFor: "Households that are all-in on iPhone, iPad and Mac.",
    free: "Built in and free, synced through iCloud Keychain, with passkeys, Wi-Fi passwords and two-factor codes.",
    watchOut: "No Android app. On Windows it works through iCloud for Windows.",
  },
  {
    id: "google",
    name: "Google Password Manager",
    site: "https://passwords.google.com/",
    bestFor: "Android and Chrome users who want zero setup.",
    free: "Built into Chrome and Android, synced to your Google account, with breach alerts.",
    watchOut: "Works best inside Chrome. Anyone who gets into your Google account gets your passwords, so protect it with a passkey or two-factor sign-in.",
  },
  {
    id: "microsoft",
    name: "Microsoft Edge",
    bestFor: "Windows users who already browse with Edge.",
    free: "Built into Edge and synced with your Microsoft account, with password health and breach monitoring.",
    watchOut: "Tied to Edge. If you switch browsers, export your passwords first.",
  },
];

function ManagerLink({ manager }: { manager: Manager }) {
  const affiliate = AFFILIATES[manager.id];
  if (affiliate?.url) {
    return (
      <a href={affiliate.url} target="_blank" rel="sponsored noopener" className="sp-btn sp-btn-primary sp-btn-sm">
        {affiliate.label ?? `Visit ${manager.name}`}
        <ExternalLink size={14} aria-hidden="true" />
      </a>
    );
  }
  if (!manager.site) return null;
  return (
    <a href={manager.site} target="_blank" rel="noopener noreferrer" className="sp-btn sp-btn-ghost sp-btn-sm">
      {manager.name} website
      <ExternalLink size={14} aria-hidden="true" />
    </a>
  );
}

export default function BestPasswordManagers() {
  const showDisclosure = hasAnyAffiliate();

  return (
    <PageShell
      path={PATH}
      title={META.title}
      description={META.description}
      h1="The best free password managers"
      eyebrow={`Guide · by ${AUTHOR.name} · updated ${META.lastmod}`}
      intro={
        <p>
          A password manager is the one habit that makes strong, unique passwords practical. All of these have a
          genuinely useful free option. Our pick for most people is <strong>Bitwarden</strong>; if you never leave
          Apple or Google&apos;s world, the built-in manager is a fine start.
        </p>
      }
      breadcrumbs={[{ label: "Best free password managers" }]}
      faq={[
        {
          question: "Is a free password manager safe?",
          answer:
            "The ones on this page encrypt your vault on your device before it syncs, so the company cannot read it. What matters most is a strong master password and two-factor sign-in on the account.",
        },
        {
          question: "Is the password manager in my browser good enough?",
          answer:
            "For many people, yes. The trade-off is lock-in: it works best in that browser and on that company's devices. A standalone manager such as Bitwarden works everywhere.",
        },
        {
          question: "How do I move to a new password manager?",
          answer:
            "Export your passwords from the old one as a CSV file, import it into the new one, check it worked, then delete the CSV file. It contains every password in plain text.",
        },
      ]}
      related={[
        { label: "Strong password generator", href: "/" },
        { label: "Passphrase generator (for your master password)", href: "/passphrase-generator" },
        { label: "Password strength checker", href: "/password-strength-checker" },
      ]}
      body={
        <>
          <h2>How we chose</h2>
          <p>
            We looked only at what you get for free, on your own devices, without a trial that runs out. We favoured
            managers that encrypt your vault on your device, publish security audits or source code, and make it easy
            to leave by exporting your data. We don&apos;t quote prices because they change; check each vendor&apos;s
            pricing page before you pay for anything.
          </p>
          <h2>Pick a master password you can remember</h2>
          <p>
            Your master password is the one password you still have to remember, so make it a long passphrase rather
            than a short jumble. Five or six random words is a good target. The{" "}
            <Link href="/passphrase-generator">passphrase generator</Link> will make one for you, in your browser.
          </p>
        </>
      }
    >
      <div className="w-full max-w-5xl space-y-4">
        {showDisclosure && <p className="sp-note">{AFFILIATE_DISCLOSURE}</p>}
        <ol className="grid gap-4 md:grid-cols-2">
          {MANAGERS.map((m, i) => (
            <li key={m.id} className="sp-card p-6 flex flex-col gap-4">
              <div className="flex items-start justify-between gap-3">
                <h2 className="text-xl font-semibold text-[#14201A]">
                  <span className="text-[#B8653F] mr-2">{i + 1}.</span>
                  {m.name}
                </h2>
                {i === 0 && <span className="sp-badge">Our pick</span>}
              </div>
              <p className="text-[#14201A] font-medium">{m.bestFor}</p>
              <dl className="space-y-3 text-sm">
                <div>
                  <dt className="sp-label">What&apos;s free</dt>
                  <dd className="text-[#5F6B64] mt-1">{m.free}</dd>
                </div>
                <div>
                  <dt className="sp-label">Watch out for</dt>
                  <dd className="text-[#5F6B64] mt-1">{m.watchOut}</dd>
                </div>
              </dl>
              <div className="mt-auto">
                <ManagerLink manager={m} />
              </div>
            </li>
          ))}
        </ol>
      </div>
    </PageShell>
  );
}
