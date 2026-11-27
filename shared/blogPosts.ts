import { AUTHOR } from "./author";

export interface BlogSource {
  label: string;
  url: string;
}

export interface BlogFaq {
  question: string;
  answer: string;
}

export interface BlogHowToStep {
  name: string;
  text: string;
}

export interface BlogHowTo {
  name: string;
  description: string;
  steps: BlogHowToStep[];
}

export interface BlogPost {
  slug: string;
  /** Page <title> base (the " | SafePass.pro" suffix is added downstream). */
  title: string;
  /** On-page H1. */
  h1: string;
  /** Meta description (<= ~155 chars). */
  description: string;
  /** Short intro shown under the H1. */
  intro: string;
  datePublished: string;
  dateModified: string;
  author: string;
  readTime: string;
  keywords: string[];
  /** Markdown body: answer-first intro + question-style H2/H3 sections. */
  body: string;
  /** Visible FAQ section + FAQPage JSON-LD (kept in sync by construction). */
  faq: BlogFaq[];
  /** Optional step-by-step procedure rendered in the body; powers HowTo JSON-LD. */
  howTo?: BlogHowTo;
  /** Cited primary sources, rendered as a visible list. */
  sources: BlogSource[];
}

const DENTAQUEST_BREACH: BlogPost = {
  slug: "dentaquest-data-breach",
  title: "DentaQuest Breach: Is Your Password Exposed?",
  h1: "DentaQuest just exposed 2.6M people's healthcare data — is your password in the breach?",
  description:
    "2.6M DentaQuest members' data is now public. Here's what leaked, what didn't, and how to lock down your accounts in minutes with a fresh password.",
  intro:
    "Breaking: roughly 2.6 million DentaQuest members' records are now public. Here's what leaked, what didn't, and how to protect your accounts fast.",
  datePublished: "2026-06-07",
  dateModified: "2026-08-10",
  author: AUTHOR.name,
  readTime: "5 min read",
  keywords: [
    "DentaQuest data breach",
    "dentaquest data breach",
    "healthcare data breach",
    "Have I Been Pwned",
    "credential stuffing",
    "password breach check",
  ],
  body: `On June 3, 2026, the dental benefits administrator DentaQuest was [added to Have I Been Pwned](https://haveibeenpwned.com/Breach/DentaQuest) after the records of roughly 2.6 million people were leaked online. The exposed data includes names, contact details, dates of birth, government-issued IDs, and health insurance information — and for some records, Medicaid IDs. The leak did **not** include account passwords, but if your email is in it, you're now a prime target for phishing and credential-stuffing. The fastest way to protect yourself is to replace any reused passwords with fresh, unique ones.

## What happened in the DentaQuest data breach?

DentaQuest, one of the largest U.S. dental benefits administrators and part of Sun Life, was hit by a "pay or leak" extortion campaign from the group ShinyHunters in May 2026. After negotiations reportedly failed, the attackers [published roughly 234 GB of stolen data](https://www.bleepingcomputer.com/news/security/dentaquest-data-breach-exposed-info-of-26-million-accounts/).

Have I Been Pwned analyzed the dataset and listed the breach on June 3, 2026, confirming about 2.6 million unique email addresses alongside names, addresses, phone numbers, dates of birth, genders, government-issued IDs, and health insurance information. Much of it came from healthcare enrollment files, some containing Medicaid IDs.

DentaQuest has [acknowledged "unauthorized access to a limited portion"](https://www.techrepublic.com/article/news-dentaquest-breach-health-data-2-6m-accounts/) of its network and says it contained the incident.

## Was my password exposed in the DentaQuest breach?

Almost certainly not directly — the published DentaQuest data exposed identity and healthcare information, not account passwords. The real danger is what attackers do with your leaked email address next.

Tellingly, Have I Been Pwned found that about 66% of the DentaQuest records had already appeared in earlier breaches. That overlap is a reminder of how widely the same email addresses — and the passwords people reuse with them — already circulate among attackers.

## Why are healthcare data breaches especially dangerous?

Because the data is permanent and uniquely valuable. You can cancel a credit card, but you can't change your date of birth, medical history, or Medicaid ID.

- **It can't be reset.** Identity and health details stay valid for years, fueling fraud long after the breach.
- **It powers convincing phishing.** Attackers who know your insurer and personal details can craft messages you're far more likely to trust.
- **It enables medical and insurance fraud.** Government-issued and Medicaid IDs can be abused to file fraudulent claims.
- **It chains into your other accounts.** If you reused your email's password elsewhere, one leak becomes a key to your inbox, bank, and shopping accounts.

## How does password reuse turn one breach into many?

Through an automated attack called *credential stuffing*. When one site is breached, attackers take the leaked email-and-password pairs and try them on hundreds of other services, betting that people reuse the same password.

The 66% of DentaQuest records already seen in prior breaches shows how effective this is — the same identities resurface again and again. Verizon's [Data Breach Investigations Report](https://www.verizon.com/business/resources/reports/dbir/) consistently finds stolen credentials among the most common ways attackers get in.

## How do I check whether my passwords are compromised?

Assume any password you've reused or kept for years is already exposed, and replace it. SafePass.pro makes the replacement safe automatically: every password it generates is checked against Have I Been Pwned's Pwned Passwords database using k-anonymity, so you instantly know your new password has never appeared in a known breach.

K-anonymity means your password never leaves your device in readable form — only a short, hashed prefix is sent, and the final matching happens locally. You can read exactly how this works in our [how-it-works guide](/how-it-works).

## What should I do right now if you might be affected?

Take these steps in order — they take only a few minutes:

1. **Generate a fresh, unique password** for your important accounts at [SafePass.pro](/), and never reuse it.
2. **Replace reused passwords first**, starting with email, banking, and your insurance or health portals.
3. **Turn on two-factor authentication** so a stolen password alone can't unlock an account — see our [2FA guide](/blog/two-factor-authentication-guide).
4. **Expect targeted phishing** about your dental or health benefits, and learn the [warning signs](/blog/how-to-spot-phishing-emails).
5. **Monitor your accounts and identity**, and because government-issued IDs were exposed, watch your statements and consider a credit freeze.

## Why is generating a fresh, unique password the fastest fix?

Because a brand-new random password breaks credential-stuffing instantly. It has never appeared in any past breach, it isn't shared with any other account, and SafePass confirms it's clean the moment it's created.

It takes seconds: open [SafePass.pro](/), generate a strong password, watch the breach check pass, and save it in your [password manager](/blog/why-use-a-password-manager). Repeat for every account that shared an old password.`,
  howTo: {
    name: "What to do after the DentaQuest data breach",
    description:
      "Steps to protect your accounts after the DentaQuest healthcare data breach exposed millions of members' personal information.",
    steps: [
      {
        name: "Generate a fresh, unique password",
        text: "Create a new password for your important accounts at SafePass.pro and never reuse it.",
      },
      {
        name: "Replace reused passwords first",
        text: "Start with email, banking, and your insurance or health portals.",
      },
      {
        name: "Turn on two-factor authentication",
        text: "Add a second factor so a stolen password alone can't unlock an account.",
      },
      {
        name: "Expect targeted phishing",
        text: "Be skeptical of calls, texts, or emails about your dental or health benefits.",
      },
      {
        name: "Monitor your accounts and identity",
        text: "Watch your statements and consider a credit freeze, since government-issued IDs were exposed.",
      },
    ],
  },
  faq: [
    {
      question: "Did the DentaQuest breach expose passwords or just personal data?",
      answer:
        "The leaked dataset contained personal and healthcare data — names, contact details, dates of birth, government-issued IDs, and health insurance information — not account passwords. The main risk is targeted phishing and credential-stuffing against your exposed email address. See our guide on [what credential stuffing is](/blog/what-is-credential-stuffing).",
    },
    {
      question: "How do I know if I was affected by the DentaQuest breach?",
      answer:
        "Enter your email address at Have I Been Pwned to see whether it appears in the DentaQuest breach or other incidents. Have I Been Pwned added the DentaQuest breach on June 3, 2026.",
    },
    {
      question: "Does SafePass store or send the passwords I generate?",
      answer:
        "No. Passwords are generated locally in your browser and are never stored on our servers. Breach checks use k-anonymity, so only a short hashed prefix is sent to Have I Been Pwned — never your full password.",
    },
    {
      question: "I reused one password across several sites — what should I do?",
      answer:
        "Change it everywhere it was used, starting with email and financial accounts, and give each account its own unique password. A password manager makes keeping them all unique practical.",
    },
  ],
  sources: [
    {
      label: "Have I Been Pwned — DentaQuest Data Breach",
      url: "https://haveibeenpwned.com/Breach/DentaQuest",
    },
    {
      label: "BleepingComputer — DentaQuest data breach exposed info of 2.6 million accounts",
      url: "https://www.bleepingcomputer.com/news/security/dentaquest-data-breach-exposed-info-of-26-million-accounts/",
    },
    {
      label: "TechRepublic — DentaQuest Cyberattack Tied to 2.6M Exposed Accounts",
      url: "https://www.techrepublic.com/article/news-dentaquest-breach-health-data-2-6m-accounts/",
    },
    {
      label: "BankInfoSecurity — ShinyHunters Leaks 234GB DentaQuest Data Trove",
      url: "https://www.bankinfosecurity.com/shinyhunters-leaks-234gb-dentaquest-data-trove-a-31883",
    },
  ],
};

const PASSWORD_MANAGER: BlogPost = {
  slug: "why-use-a-password-manager",
  title: "Why You Need a Password Manager in 2026",
  h1: "Why you need a password manager in 2026",
  description:
    "A password manager creates and stores a unique, strong password for every account, so one breach can't cascade. Here's how it works and how to pick one.",
  intro:
    "If you reuse passwords, a single leaked site can unlock your whole digital life. A password manager fixes that for you.",
  datePublished: "2026-03-15",
  dateModified: "2026-06-07",
  author: AUTHOR.name,
  readTime: "6 min read",
  keywords: [
    "password manager",
    "credential stuffing",
    "password reuse",
    "zero-knowledge encryption",
    "online account security",
  ],
  body: `Yes — if you have more than a handful of online accounts, you need a password manager. It generates a long, random, unique password for every site and remembers them for you, so a leak at one company can't be used to break into your other accounts. The only password you memorize is the single master password that unlocks the vault.

## What is a password manager?

A password manager is an encrypted vault that creates, stores, and auto-fills a unique password for every account you own. You unlock it with one master password — ideally protected by a second factor — and it handles everything else.

## Do I really need a password manager?

Almost certainly yes. The typical person now has dozens to hundreds of online accounts, and no one can memorize a strong, unique password for each. Without a manager, people reuse passwords, and reuse is the single biggest cause of account takeover.

Verizon's annual [Data Breach Investigations Report](https://www.verizon.com/business/resources/reports/dbir/) has repeatedly found that stolen credentials are among the most common ways attackers break into accounts.

## Why is reusing passwords so dangerous?

Reuse turns one company's breach into your problem everywhere. When a site is hacked, attackers take the leaked email-and-password pairs and automatically try them on banks, email, and shopping sites — an attack called *credential stuffing*.

You can check whether your own credentials have already appeared in a known breach with [Have I Been Pwned](https://haveibeenpwned.com/).

## What does a password manager actually do?

- **Generates strong passwords** — long random strings you would never invent or remember on your own.
- **Stores them encrypted** — locked behind one master password and an optional second factor.
- **Auto-fills logins** — no copy-paste and no typos, which also helps you avoid fake login pages.
- **Syncs across devices** — your phone, laptop, and tablet share the same vault.
- **Alerts on breaches** — many managers warn you when a saved site is compromised or a password is reused.

## Is a password manager safer than my browser's saved passwords?

Usually, yes. Browsers can store passwords, but dedicated managers add stronger encryption, cross-browser support, secure sharing, and breach monitoring. For anything beyond casual browsing, a dedicated manager is worth it — and several reputable options have free tiers.

## Are password managers safe if the company gets hacked?

Reputable managers use *zero-knowledge* (end-to-end) encryption: your vault is encrypted with a key derived from your master password that the provider never sees. Even if their servers are breached, attackers get encrypted blobs, not your passwords.

The trade-off is that your master password protects everything, so it must be strong. [NIST's password guidance](https://pages.nist.gov/800-63-3/sp800-63b.html) recommends long [passphrases](/passphrase-generator) over short, complex strings — length beats complexity.

## How do I choose a password manager?

- **Zero-knowledge encryption** so the provider can't read your vault.
- **Two-factor authentication** on the account itself.
- **Independent security audits** published by the vendor.
- **Cross-platform apps and browser extensions** for the devices you use.
- **Built-in breach monitoring** and a password health report.

## How does SafePass.pro fit in?

Use [SafePass.pro](/) to generate a strong, unique password instantly — then save it in your manager. It's ideal for one-off needs like a new signup, rotating a leaked credential, or creating a [Wi-Fi password](/wifi-password-generator). For memorable master passwords, try the [passphrase generator](/passphrase-generator). Pair it with a manager for long-term storage, and add [two-factor authentication](/blog/two-factor-authentication-guide) on your most important accounts.`,
  faq: [
    {
      question: "Do I need a password manager if I have a good memory?",
      answer:
        "Yes. Even with a great memory, you can't realistically create and recall a long, random, unique password for every one of your dozens of accounts. A password manager removes the temptation to reuse passwords, which is the main cause of account takeover.",
    },
    {
      question: "What happens if I forget my master password?",
      answer:
        "Because reputable managers use zero-knowledge encryption, the provider cannot see or reset your master password for you. Recovery depends on the tool's own options, such as saved recovery codes or an emergency kit, so set those up when you first create the vault.",
    },
    {
      question: "Are free password managers safe?",
      answer:
        "Many free password managers are safe if they use zero-knowledge encryption, support two-factor authentication, and publish independent security audits. Check those three things before trusting any manager, free or paid.",
    },
    {
      question: "Is it risky to keep all my passwords in one place?",
      answer:
        "The vault is encrypted end-to-end, so even a breach of the provider exposes only unreadable data. The bigger real-world risk is reusing weak passwords across sites, which a manager eliminates.",
    },
  ],
  sources: [
    {
      label: "Verizon Data Breach Investigations Report (DBIR)",
      url: "https://www.verizon.com/business/resources/reports/dbir/",
    },
    {
      label: "NIST SP 800-63B — Digital Identity Guidelines",
      url: "https://pages.nist.gov/800-63-3/sp800-63b.html",
    },
    { label: "Have I Been Pwned", url: "https://haveibeenpwned.com/" },
    {
      label: "CISA — Require Strong Passwords",
      url: "https://www.cisa.gov/secure-our-world",
    },
  ],
};

const PHISHING: BlogPost = {
  slug: "how-to-spot-phishing-emails",
  title: "How to Spot Phishing Emails Before You Click",
  h1: "How to spot phishing emails before you click",
  description:
    "Phishing emails impersonate people you trust to steal passwords and payments. Check the sender, the real link, and any false urgency before you act.",
  intro:
    "Most phishing is caught with three quick checks. Here's what to look for and what to do if you slip.",
  datePublished: "2026-04-02",
  dateModified: "2026-08-10",
  author: AUTHOR.name,
  readTime: "6 min read",
  keywords: [
    "phishing emails",
    "spear phishing",
    "phishing red flags",
    "spoofed sender",
    "credential theft",
    "report phishing",
  ],
  body: `A phishing email is a fake message that impersonates a company or person you trust to trick you into handing over passwords, payment details, or access. You can usually spot one by checking three things: the real sender address, the true destination of any link, and whether the message manufactures urgency. When in doubt, don't click — go to the site directly instead.

## What is a phishing email?

Phishing is a social-engineering attack that uses a convincing fake message to steal credentials or money, or to install malware. The [Cybersecurity and Infrastructure Security Agency (CISA)](https://www.cisa.gov/news-events/news/avoiding-social-engineering-and-phishing-attacks) describes it as attackers posing as a trusted source to manipulate you into acting.

When the lure is personalized to you or your job — names your boss, invoice, or project — that is [spear phishing](/blog/what-is-spear-phishing), a higher-success variant of the same idea.

## How can I tell if an email is phishing?

Run three fast checks before you trust any unexpected email:

- **The sender** — does the address (not just the display name) match the company's real domain?
- **The links** — when you hover, does the URL go where it claims, or to a look-alike domain?
- **The pressure** — is the message rushing you with threats, deadlines, or "verify now" demands?

If any check fails, treat the message as hostile.

## What are the most common phishing red flags?

- Look-alike sender domains, such as \`paypa1.com\` instead of \`paypal.com\`, or extra subdomains like \`paypal.security-verify.com\`.
- Generic greetings ("Dear Customer") instead of your name.
- Urgency and fear: "Your account will be closed," "unauthorized login detected," or "payment failed."
- Unexpected attachments, especially \`.zip\`, \`.exe\`, or \`.html\` files.
- Requests to confirm a password, one-time code, or payment details.
- Links whose visible text doesn't match the real destination URL.

## How do I check if a link is safe before clicking?

Hover over the link on a computer, or long-press it on a phone, to preview the real URL without opening it. Compare the domain carefully against the official one, and watch for look-alike characters and extra words bolted onto a trusted brand name.

When you genuinely need to act, type the company's address into your browser yourself — never use the link in the email.

## What should I do if I clicked a phishing link or entered my password?

Act quickly to limit the damage. Follow these steps in order:

1. **Stop and disconnect.** Don't enter any more information, and close the page.
2. **Change the password on the real site.** Go directly to the legitimate site and reset it — and change it anywhere you reused that password.
3. **Turn on two-factor authentication.** Add a second factor so a stolen password alone can't grant access.
4. **Check for exposure.** Look up your email on [Have I Been Pwned](https://haveibeenpwned.com/) to see related breaches.
5. **Report it and watch for fraud.** Report the message (below) and monitor your accounts and statements.

## How do I report a phishing email?

Mark the message as phishing in your email client so the provider can filter similar attacks. In the U.S., report scams to the FTC at [reportfraud.ftc.gov](https://reportfraud.ftc.gov/) and forward phishing to the Anti-Phishing Working Group at \`reportphishing@apwg.org\`. The [FTC's guide](https://consumer.ftc.gov/articles/how-recognize-and-avoid-phishing-scams) walks through recognizing and reporting these scams.

Strong, unique passwords and 2FA limit the blast radius if you ever do slip. Generate credentials with [SafePass.pro](/) and review our [password security tips](/password-tips).`,
  howTo: {
    name: "What to do if you clicked a phishing link",
    description:
      "Steps to limit the damage after clicking a phishing link or entering your password on a fake site.",
    steps: [
      {
        name: "Stop and disconnect",
        text: "Don't enter any more information, and close the page immediately.",
      },
      {
        name: "Change the password on the real site",
        text: "Go directly to the legitimate site, reset the password, and change it anywhere you reused it.",
      },
      {
        name: "Turn on two-factor authentication",
        text: "Add a second factor so a stolen password alone can't grant access.",
      },
      {
        name: "Check for exposure",
        text: "Look up your email on Have I Been Pwned to see related breaches.",
      },
      {
        name: "Report it and watch for fraud",
        text: "Report the phishing message and monitor your accounts and statements for suspicious activity.",
      },
    ],
  },
  faq: [
    {
      question: "What is spear phishing?",
      answer:
        "Spear phishing is targeted phishing aimed at a specific person or role, customized with names, jobs, or real events so the message looks like it came from a trusted colleague or vendor. See SafePass.pro's spear phishing guide for spotting tips and recovery steps.",
    },
    {
      question: "Can opening a phishing email infect my device?",
      answer:
        "Simply reading the text of an email is usually safe. The danger comes from clicking links, opening attachments, or enabling content, so avoid interacting with anything in a suspicious message.",
    },
    {
      question: "How did attackers get my email address?",
      answer:
        "Email addresses are commonly exposed in data breaches, scraped from websites, or bought from data brokers. You can check whether your address has appeared in a known breach using Have I Been Pwned.",
    },
    {
      question: "Are phishing text messages (smishing) the same thing?",
      answer:
        "Yes. Smishing is phishing delivered by SMS, and vishing is phishing by phone call. The same red flags apply: an unexpected sender, a link or request, and pressure to act fast.",
    },
    {
      question: "Does two-factor authentication protect me from phishing?",
      answer:
        "It helps a lot, because a stolen password alone is no longer enough. For the strongest protection, use phishing-resistant methods such as passkeys or hardware security keys, which can't be replayed on a fake site.",
    },
  ],
  sources: [
    {
      label: "CISA — Avoiding Social Engineering and Phishing Attacks",
      url: "https://www.cisa.gov/news-events/news/avoiding-social-engineering-and-phishing-attacks",
    },
    {
      label: "FTC — How to Recognize and Avoid Phishing Scams",
      url: "https://consumer.ftc.gov/articles/how-recognize-and-avoid-phishing-scams",
    },
    {
      label: "Anti-Phishing Working Group (APWG)",
      url: "https://apwg.org/",
    },
    { label: "Have I Been Pwned", url: "https://haveibeenpwned.com/" },
  ],
};

const TWO_FACTOR: BlogPost = {
  slug: "two-factor-authentication-guide",
  title: "Two-Factor Authentication: A Practical Guide",
  h1: "Two-factor authentication: a practical guide",
  description:
    "Two-factor authentication blocks most account takeovers even if your password leaks. Learn how 2FA works and which method to choose.",
  intro:
    "A password can be stolen; a second factor stops the attacker anyway. Here's how to set it up the right way.",
  datePublished: "2026-05-10",
  dateModified: "2026-06-07",
  author: AUTHOR.name,
  readTime: "7 min read",
  keywords: [
    "two-factor authentication",
    "2FA",
    "multi-factor authentication",
    "authenticator app",
    "passkeys",
  ],
  body: `Two-factor authentication (2FA) adds a second proof of identity on top of your password — something you have, like a phone or security key, or something you are, like a fingerprint. Even if an attacker steals your password, they can't log in without that second factor. Turn it on for your email, password manager, and financial accounts first.

## What is two-factor authentication?

Two-factor authentication requires two independent proofs of identity before granting access: usually something you know (your password) plus something you have (a phone or security key) or something you are (a fingerprint or face). It's a specific form of multi-factor authentication (MFA) that uses exactly two factors.

## How does 2FA work?

After you enter your password, the service asks for a second proof — a one-time code, an app approval, or a tap of a security key. Because that factor lives on a device only you control, a stolen password by itself is no longer enough to get in.

## Is 2FA really necessary?

Yes, for any account that matters. Passwords get phished, guessed, and leaked in breaches, and 2FA blocks the overwhelming majority of automated account-takeover attempts. [CISA urges turning on MFA everywhere it's offered](https://www.cisa.gov/MFA) as one of the highest-impact security steps you can take.

## Which type of 2FA is most secure?

Not all second factors are equal. Here's how the common methods compare:

| Method | Security | Notes |
| --- | --- | --- |
| Passkey / hardware security key (FIDO2) | Highest | Phishing-resistant; can't be replayed on a fake site |
| Authenticator app (TOTP) | High | 6-digit codes refresh every 30 seconds; works offline |
| Push-approval app | Medium-high | Convenient, but risky if you approve prompts blindly |
| SMS text codes | Low-medium | Vulnerable to SIM-swap attacks; better than nothing |
| Email codes | Low | Use only when no better option exists |

## Is SMS 2FA safe?

SMS is better than no second factor, but it's the weakest option because attackers can intercept codes through SIM-swap fraud. [NIST's digital identity guidance](https://pages.nist.gov/800-63-3/sp800-63b.html) discourages relying on SMS for sensitive accounts — use an authenticator app or a security key where you can.

## What are passkeys, and are they better than 2FA?

Passkeys are a phishing-resistant login standard built on FIDO2/WebAuthn that can replace passwords entirely, using your device's biometrics or PIN. Backed by the [FIDO Alliance](https://fidoalliance.org/passkeys/), they can't be phished or reused on a fake site, which makes them the strongest mainstream option available today.

## How do I set up an authenticator app?

Setting up an authenticator app takes a couple of minutes:

1. **Install a reputable authenticator** such as Google Authenticator, Microsoft Authenticator, or Authy.
2. **Open your account's security settings** and choose "Authenticator app" as the 2FA method.
3. **Scan the on-screen QR code** with the app to link your account.
4. **Enter the 6-digit code** the app shows to confirm the pairing.
5. **Save your backup codes** in your password manager so you can still get in if you lose your phone.

## Where should I enable 2FA first?

Protect the accounts that can unlock everything else, in this order:

1. Email (Gmail, Outlook, iCloud) — password resets flow through it.
2. Your password manager — it guards every other credential.
3. Banking and financial apps.
4. Cloud storage (Google Drive, Dropbox, iCloud).
5. Social media accounts.

Pair 2FA with unique passwords from [SafePass.pro](/) and store them in a [password manager](/blog/why-use-a-password-manager) for defense in depth.`,
  howTo: {
    name: "How to set up an authenticator app for 2FA",
    description:
      "Set up time-based one-time password (TOTP) two-factor authentication with an authenticator app.",
    steps: [
      {
        name: "Install a reputable authenticator",
        text: "Install an app such as Google Authenticator, Microsoft Authenticator, or Authy.",
      },
      {
        name: "Open your account's security settings",
        text: "In the account you want to protect, choose 'Authenticator app' as the 2FA method.",
      },
      {
        name: "Scan the QR code",
        text: "Use the authenticator app to scan the on-screen QR code and link your account.",
      },
      {
        name: "Confirm the pairing",
        text: "Enter the 6-digit code the app displays to verify the setup.",
      },
      {
        name: "Save your backup codes",
        text: "Store the account's backup codes in your password manager in case you lose your phone.",
      },
    ],
  },
  faq: [
    {
      question: "What happens if I lose the phone with my authenticator app?",
      answer:
        "Use the backup or recovery codes you saved when enabling 2FA to regain access, then re-enroll a new device. This is why saving backup codes in your password manager is essential.",
    },
    {
      question: "Is 2FA the same as MFA?",
      answer:
        "Two-factor authentication is multi-factor authentication that uses exactly two factors. MFA is the broader term for requiring two or more independent proofs of identity.",
    },
    {
      question: "Can 2FA be hacked or bypassed?",
      answer:
        "Weaker methods can be attacked: SMS codes via SIM-swap and push prompts via approval fatigue. Phishing-resistant options like passkeys and hardware security keys are far harder to bypass.",
    },
    {
      question: "Does a password manager replace 2FA?",
      answer:
        "No. A password manager creates and stores strong, unique passwords, while 2FA adds a second factor at login. They are complementary, and you should use both.",
    },
  ],
  sources: [
    {
      label: "CISA — More Than a Password (MFA)",
      url: "https://www.cisa.gov/MFA",
    },
    {
      label: "NIST SP 800-63B — Digital Identity Guidelines",
      url: "https://pages.nist.gov/800-63-3/sp800-63b.html",
    },
    {
      label: "FIDO Alliance — Passkeys",
      url: "https://fidoalliance.org/passkeys/",
    },
  ],
};

const META_AI_INSTAGRAM: BlogPost = {
  slug: "meta-ai-instagram-hack-password-security",
  title: "Meta AI Instagram Hack: Password Risk in 2026",
  h1: "Hackers tricked Meta's AI to hijack Instagram — are your passwords putting you at risk?",
  description:
    "Meta's AI support bot was tricked into resetting Instagram passwords — no database breach required. Here's who was hit, who was safe, and how to check your passwords.",
  intro:
    "If you use MFA on Instagram, you're largely protected from this exploit. If you reuse passwords anywhere else, you still need to act — here's why.",
  datePublished: "2026-06-08",
  dateModified: "2026-06-08",
  author: AUTHOR.name,
  readTime: "7 min read",
  keywords: [
    "Instagram account hijack 2026",
    "Meta AI bot password hack",
    "how to protect Instagram accounts",
    "password security 2026",
    "is Meta AI hack real",
    "Have I Been Pwned",
    "password breach check",
  ],
  body: `**No — Meta's AI hijack does not put you at serious risk if Instagram multi-factor authentication (MFA) is turned on and every account uses a unique password.** Over the first weekend of June 2026, attackers tricked Meta's automated support chatbot into linking attacker-controlled email addresses to victim Instagram accounts and completing password resets — without stealing Meta's databases or installing malware. Accounts protected by MFA or passkeys were largely spared; the real danger for everyone else is password reuse and leaked credentials attackers can pair with social-engineering tricks like this one.

## How did the Meta AI hack work?

Attackers exploited a logic flaw in Meta's AI-powered account-recovery assistant — not a traditional data breach. [Krebs on Security reported](https://krebsonsecurity.com/2026/06/hackers-used-metas-ai-support-bot-to-seize-instagram-accounts/) that instructions spread on Telegram showing how to chat with Meta's support bot, claim ownership of a target account, and ask it to link a **new email address** the attacker controlled. The bot sent a verification code to that email; the attacker entered it, reset the password, and took over the profile.

The attack typically also used a VPN with an IP near the victim's usual location to avoid tripping automated fraud checks. High-profile victims included the dormant [Obama-era White House Instagram account](https://techcrunch.com/2026/06/01/hackers-hijacked-instagram-accounts-by-tricking-meta-ai-support-chatbot-into-granting-access/) and the U.S. Space Force chief master sergeant's account. Meta pushed an emergency patch and [said the issue was resolved](https://techcrunch.com/2026/06/03/instagram-is-alerting-users-who-were-targeted-by-hackers-during-ai-chatbot-attacks/); Instagram began notifying users who were targeted.

Security researchers describe this as a classic **confused deputy** problem: the AI agent had legitimate power to reset passwords, but insufficient guardrails to verify who was asking.

## Is the Meta AI Instagram hack real?

Yes. Multiple independent outlets verified the exploit, and [TechCrunch confirmed](https://techcrunch.com/2026/06/01/hackers-hijacked-instagram-accounts-by-tricking-meta-ai-support-chatbot-into-granting-access/) that a hacker's mailbox shown in a demonstration video received Meta's verification codes. Krebs on Security published step-by-step details on June 1, 2026. This was not a hoax or rumor — it was a real flaw in Meta's automated support tooling, now patched.

## Does this affect my email?

Not directly — this incident did **not** leak Meta's user database or your email provider's passwords. Attackers never needed access to the email already on your Instagram account; they added their own.

Indirectly, it still matters for your email security:

- **Password reuse:** If your Instagram password matches your Gmail, Outlook, or iCloud password, a hijacked Instagram account is a clue that the same password may work on your inbox — the account that controls every other password reset.
- **Other breaches:** Millions of emails are leaking in separate incidents. Carnival Corporation's April 2026 breach alone exposed [7.5 million unique email addresses on Have I Been Pwned](https://haveibeenpwned.com/Breach/Carnival) — fuel for targeted phishing and credential-stuffing long after the headlines fade.
- **Reset chains:** Whoever controls your email can reset most of your other accounts. Treat inbox security as non-negotiable.

## Why did password-only Instagram accounts get hijacked?

Because the entire exploit rode Meta's **password-reset flow**. The AI bot was designed to help users who lost access — link a new email, verify it, set a new password. Attackers simply posed as the legitimate owner.

No malware was required. No stolen password list was required (though attackers often combine both). The lesson: **platform-side recovery tools are now attack surface**, and a password alone is only as strong as the weakest link in that platform's support stack.

## Who was protected — and who wasn't?

Accounts with **multi-factor authentication (MFA)** or **passkeys** fared far better. [Krebs noted](https://krebsonsecurity.com/2026/06/hackers-used-metas-ai-support-bot-to-seize-instagram-accounts/) that taking full advantage of MFA offered by services is critical in cases like this. [CISA recommends enabling MFA everywhere it's offered](https://www.cisa.gov/MFA) as one of the highest-impact steps individuals can take.

Some victims reported gaps in notification and edge-case bypasses in early reporting — which is why **defense in depth** matters: MFA **plus** unique passwords **plus** breach monitoring, not any single control alone.

## How do I check if my passwords are leaked?

Test whether passwords you use (or have reused) already appear in known breach compilations before an attacker tries them on Instagram, email, or banking sites.

1. Open [SafePass.pro's password strength checker](/password-strength-checker) and type a password you want to test.
2. The check runs **entirely in your browser** — your password is never sent to our servers.
3. For the breach lookup, only a **k-anonymity hash prefix** goes to [Have I Been Pwned's Pwned Passwords API](https://haveibeenpwned.com/Passwords) — never the full password.
4. If the password is flagged, **stop using it everywhere** and generate a fresh, unique replacement at [SafePass.pro](/) or the [passphrase generator](/passphrase-generator).

Have I Been Pwned tracks **billions** of compromised passwords from hundreds of breaches. A password that looks strong but appeared in an old leak is still dangerous — attackers automate those lists at scale.

## How do I protect my Instagram account now?

Take these steps in order:

1. **Turn on Instagram two-factor authentication** — Settings → Accounts Center → Password and security → Two-factor authentication. Prefer an authenticator app over SMS where possible. See our [2FA guide](/blog/two-factor-authentication-guide) for method comparisons.
2. **Use a password unique to Instagram** — generate one at [SafePass.pro](/) and confirm it passes the breach check before you save it.
3. **Review linked emails and login activity** in Instagram's security settings; remove anything you don't recognize.
4. **Store credentials in a [password manager](/blog/why-use-a-password-manager)** so uniqueness is practical across dozens of accounts.
5. **Watch for Instagram notifications** about suspicious activity — Meta began alerting targeted users in early June 2026.

## What does this mean for password security in 2026?

This hack is a reminder that **account takeover is not only about stolen databases**. AI support agents, password-reset flows, and SIM swaps can bypass a "strong" password if the platform's recovery logic fails — which is why MFA and passkeys exist.

It also shows why **breach checking matters before you reuse a password**: attackers don't need your Instagram password from this incident if they already have it from an unrelated 2025 or 2026 leak. Pair platform MFA with unique, breach-clean passwords generated locally — exactly what [SafePass.pro](/how-it-works) is built for.`,
  howTo: {
    name: "How to protect your Instagram account after the Meta AI hack",
    description:
      "Steps to secure Instagram and related accounts after attackers exploited Meta's AI support bot to hijack password-only logins.",
    steps: [
      {
        name: "Enable Instagram two-factor authentication",
        text: "In Instagram Settings → Accounts Center → Password and security, turn on two-factor authentication. Prefer an authenticator app over SMS.",
      },
      {
        name: "Set a unique Instagram password",
        text: "Generate a new password at SafePass.pro, confirm it is not in a known breach, and save it in your password manager.",
      },
      {
        name: "Check passwords you reuse",
        text: "Use SafePass.pro's password strength checker to test whether any reused passwords appear in Have I Been Pwned.",
      },
      {
        name: "Review account security settings",
        text: "Check linked email addresses and recent login activity in Instagram's security settings.",
      },
      {
        name: "Secure your email inbox",
        text: "Protect the email tied to Instagram with its own unique password and MFA — it controls password resets for most services.",
      },
    ],
  },
  faq: [
    {
      question: "How did the Meta AI hack work?",
      answer:
        "Attackers chatted with Meta's AI support bot, asked it to link a victim's Instagram account to an email the attacker controlled, entered the verification code the bot sent, and reset the password. No Meta database was breached — the flaw was in the automated recovery workflow.",
    },
    {
      question: "Does the Meta AI hack affect my email?",
      answer:
        "Not directly — attackers added their own email rather than stealing yours from Meta. Indirectly, yes, if you reuse your Instagram password on your email or if your address appeared in another breach such as Carnival's 7.5M-email leak. Protect your inbox with a unique password and MFA.",
    },
    {
      question: "How do I check if my passwords are leaked?",
      answer:
        "Use SafePass.pro's password strength checker to test a password against Have I Been Pwned using k-anonymity — only a partial hash leaves your browser, never the full password. If it is flagged, generate a fresh unique password at SafePass.pro and replace it on every account where you used the old one.",
    },
    {
      question: "Is the Meta AI Instagram hack real?",
      answer:
        "Yes. Krebs on Security, TechCrunch, and other outlets verified the exploit in early June 2026. Meta patched the flaw and Instagram notified users who were targeted.",
    },
    {
      question: "Am I safe if I already use MFA on Instagram?",
      answer:
        "Largely yes — MFA was the main factor that stopped this password-reset trick from working at scale. Still use a unique password, monitor login alerts, and check whether passwords you reuse elsewhere appear in breach databases.",
    },
  ],
  sources: [
    {
      label:
        "Krebs on Security — Hackers Used Meta's AI Support Bot to Seize Instagram Accounts",
      url: "https://krebsonsecurity.com/2026/06/hackers-used-metas-ai-support-bot-to-seize-instagram-accounts/",
    },
    {
      label:
        "TechCrunch — Hackers hijacked Instagram accounts by tricking Meta AI support chatbot",
      url: "https://techcrunch.com/2026/06/01/hackers-hijacked-instagram-accounts-by-tricking-meta-ai-support-chatbot-into-granting-access/",
    },
    {
      label:
        "TechCrunch — Instagram alerting users targeted during AI chatbot attacks",
      url: "https://techcrunch.com/2026/06/03/instagram-is-alerting-users-who-were-targeted-by-hackers-during-ai-chatbot-attacks/",
    },
    {
      label: "CISA — More Than a Password (MFA)",
      url: "https://www.cisa.gov/MFA",
    },
    {
      label: "Have I Been Pwned — Carnival Data Breach (7.5M emails)",
      url: "https://haveibeenpwned.com/Breach/Carnival",
    },
    {
      label: "Have I Been Pwned — Pwned Passwords",
      url: "https://haveibeenpwned.com/Passwords",
    },
  ],
};

const CREDENTIAL_STUFFING: BlogPost = {
  slug: "what-is-credential-stuffing",
  title: "What Is Credential Stuffing? How to Stop It",
  h1: "What is credential stuffing — and how do I stop it?",
  description:
    "Credential stuffing is automated login abuse using stolen email/password pairs from other breaches. Here's how it works and how unique passwords stop it.",
  intro:
    "Credential stuffing turns one leaked password into account takeovers everywhere you reused it. Unique passwords plus MFA break the attack.",
  datePublished: "2026-08-10",
  dateModified: "2026-08-10",
  author: AUTHOR.name,
  readTime: "7 min read",
  keywords: [
    "credential stuffing",
    "what is credential stuffing",
    "stop credential stuffing",
    "password reuse attack",
    "stolen credentials",
    "account takeover",
  ],
  body: `**Credential stuffing is an automated attack that takes stolen username/password pairs from one breach and tries them on many other sites — hoping you reused the same login.** [OWASP defines it](https://owasp.org/www-community/attacks/Credential_stuffing) as injecting known credentials into login forms to fraudulently access accounts. It works because password reuse is common. The defense is simple: a unique password for every account (generate one at [SafePass.pro](/)), plus [two-factor authentication](/blog/two-factor-authentication-guide) so a stuffed password alone is not enough.

## What is credential stuffing?

Credential stuffing is mass, automated login testing with **already stolen** email-and-password pairs from somewhere else — not guessing random passwords.

Attackers buy or download breach dumps, then run bots against banks, email, shopping, streaming, and work apps. Every successful login is an account takeover.

It is a subset of brute-force-style abuse, but the passwords are not invented on the spot. They are recycled from prior leaks, phishing, malware, or dark-web markets. OWASP tracks it as [OAT-008 Credential Stuffing](https://owasp.org/www-project-automated-threats-to-web-applications/assets/oats/EN/OAT-008_Credential_Stuffing.html).

## How does credential stuffing work?

In three steps:

1. **Steal or buy credentials** from a website breach, phishing campaign, infostealer malware, or a password dump site.
2. **Automate logins** against dozens or hundreds of other services using those same pairs.
3. **Abuse whatever succeeds** — drain stored value, read mail, reset other accounts, spam from your identity, or sell the “verified” combo.

Verizon's [Data Breach Investigations Report](https://www.verizon.com/business/resources/reports/dbir/) has repeatedly found stolen credentials among the most common ways attackers get in. Stuffing is how one leak becomes many.

## How is credential stuffing different from brute force?

Brute force guesses many passwords against one account. Credential stuffing tries **known** pairs from elsewhere against many accounts.

| Attack | What the bot tries | Why it works |
| --- | --- | --- |
| **Brute force / password guessing** | Many password guesses on one username | Weak or short passwords |
| **Password spraying** | One common password across many usernames | Shared weak defaults like \`Welcome1\` |
| **Credential stuffing** | Stolen email+password pairs from other sites | **Password reuse** |

[OWASP's prevention cheat sheet](https://cheatsheetseries.owasp.org/cheatsheets/Credential_Stuffing_Prevention_Cheat_Sheet.html) groups stuffing with spraying because both abuse authentication at scale — and both are blunted by MFA and unique passwords.

## Why does password reuse make credential stuffing so effective?

Because the attacker already has a password that worked *somewhere*. If you used it on email, banking, or shopping too, the bot does not need to crack anything — it only needs to try the list.

Email-as-username makes this worse: one address is tried everywhere. Recent contact-data leaks (for example the [UK PNLD / police email exposure](/blog/uk-police-pnld-data-breach-password-reuse) or the [DentaQuest breach](/blog/dentaquest-data-breach)) refresh attacker target lists even when those dumps did not include passwords. Bots then test passwords from *older* breaches against those emails.

## How do I know if I was hit by credential stuffing?

Look for logins you did not make, password-reset emails you did not request, or locked accounts after “too many failed attempts.”

Common signs:

- Unexpected “new login” or “new device” alerts
- Sent mail or purchases you do not recognize
- MFA prompts when you were not signing in
- The same password failing after you changed it on only one site (attackers still hold the old pair elsewhere)

Check whether a password you reused already appears in known dumps with the [password strength checker](/password-strength-checker). SafePass runs the analysis in your browser; the optional Have I Been Pwned lookup uses k-anonymity so the full password is never sent to SafePass.pro.

## How do I stop credential stuffing on my accounts?

Break reuse, then add a second factor:

1. **Generate a unique password for every important account** at [SafePass.pro](/) — start with email, banking, cloud storage, and your password manager.
2. **Never recycle** an old password “with a 1 on the end.” Stuffing lists and cracking dictionaries expect that.
3. **Store secrets in a [password manager](/blog/why-use-a-password-manager)** so uniqueness is practical.
4. **Turn on [2FA / MFA](/blog/two-factor-authentication-guide)** everywhere it is offered — prefer an authenticator app or security key over SMS when you can.
5. **Retire passwords that show up in breach checks** immediately and everywhere they were used.
6. **Watch for [phishing](/blog/how-to-spot-phishing-emails)** that tries to steal a fresh password after you rotate.

Sites defend with rate limits, bot detection, and MFA ([OWASP cheat sheet](https://cheatsheetseries.owasp.org/cheatsheets/Credential_Stuffing_Prevention_Cheat_Sheet.html)). You control the part attackers need most: whether the stuffed password still works anywhere else.

## Does a strong password stop credential stuffing by itself?

Only if it is also **unique**. A 20-character random password that you reuse on five sites is still stuffed successfully on all five after one of them leaks.

Strength resists offline guessing and weak local policies. Uniqueness resists stuffing. You need both — which is why SafePass generates long random passwords and checks them against known breached passwords before you save them.

## How does SafePass.pro help against credential stuffing?

SafePass.pro gives you breach-clean, unique passwords without storing them on a server.

- **Generate locally** with \`crypto.getRandomValues\` in your browser
- **Optional Pwned Passwords check** via k-anonymity ([how it works](/how-it-works))
- **No account required** — rotate a leaked credential in seconds, then save it in your manager

Pair that with MFA and you remove the two ingredients stuffing needs: reused passwords and single-factor logins. More habits: [password security tips](/password-tips).

## Key takeaways

- Credential stuffing = automated reuse of stolen logins across many sites.
- It succeeds because of password reuse, not because your password was “guessed” on that site.
- Unique passwords + MFA stop the cascade.
- Use [SafePass.pro](/) to replace reused passwords with fresh, checked ones.`,
  howTo: {
    name: "How to stop credential stuffing on your accounts",
    description:
      "Replace reused passwords with unique ones, enable MFA, and check old passwords against known breaches.",
    steps: [
      {
        name: "Generate unique passwords for high-value accounts",
        text: "Create a new password at SafePass.pro for email, banking, cloud, and your password manager — never reuse them.",
      },
      {
        name: "Store passwords in a password manager",
        text: "Save each unique password in a reputable password manager so you do not fall back to reuse.",
      },
      {
        name: "Enable two-factor authentication",
        text: "Turn on MFA on the same accounts so a stuffed password alone cannot unlock them.",
      },
      {
        name: "Check reused passwords for known breaches",
        text: "Use SafePass.pro's strength checker to see if an old password appears in Have I Been Pwned.",
      },
      {
        name: "Watch for phishing after you rotate",
        text: "Expect fake reset emails; verify out-of-band before entering a new password.",
      },
    ],
  },
  faq: [
    {
      question: "What is credential stuffing?",
      answer:
        "Credential stuffing is an automated attack that takes stolen username and password pairs from one breach or phishing campaign and tries them on many other websites, hoping the victim reused the same login.",
    },
    {
      question: "How is credential stuffing different from brute force?",
      answer:
        "Brute force guesses many passwords against one account. Credential stuffing uses already-known email/password pairs from elsewhere and tests them across many sites. Password spraying tries one common password against many usernames.",
    },
    {
      question: "How do I stop credential stuffing?",
      answer:
        "Use a unique password for every account, store them in a password manager, enable multi-factor authentication, and replace any password that appears in a known breach. Unique passwords remove the reuse stuffing depends on.",
    },
    {
      question: "Can credential stuffing work if my password is strong?",
      answer:
        "Yes, if you reused that strong password on another site that was breached. Strength does not stop stuffing — uniqueness does. Combine unique passwords with MFA for defense in depth.",
    },
    {
      question: "How do I check if my password was already stolen?",
      answer:
        "Use SafePass.pro's password strength checker. Analysis runs in your browser; the optional Have I Been Pwned check sends only a short hash prefix (k-anonymity), and SafePass.pro does not store the password.",
    },
  ],
  sources: [
    {
      label: "OWASP — Credential stuffing",
      url: "https://owasp.org/www-community/attacks/Credential_stuffing",
    },
    {
      label: "OWASP — OAT-008 Credential Stuffing",
      url: "https://owasp.org/www-project-automated-threats-to-web-applications/assets/oats/EN/OAT-008_Credential_Stuffing.html",
    },
    {
      label: "OWASP — Credential Stuffing Prevention Cheat Sheet",
      url: "https://cheatsheetseries.owasp.org/cheatsheets/Credential_Stuffing_Prevention_Cheat_Sheet.html",
    },
    {
      label: "Verizon Data Breach Investigations Report (DBIR)",
      url: "https://www.verizon.com/business/resources/reports/dbir/",
    },
    {
      label: "Have I Been Pwned — Pwned Passwords",
      url: "https://haveibeenpwned.com/Passwords",
    },
  ],
};

const SPEAR_PHISHING: BlogPost = {
  slug: "what-is-spear-phishing",
  title: "What Is Spear Phishing? How to Spot It",
  h1: "What is spear phishing — and how do I spot it?",
  description:
    "Spear phishing is targeted phishing that uses your name, job, or recent events to steal passwords. Here's how it differs from mass phishing and how to stay safe.",
  intro:
    "Spear phishing is personalized phishing aimed at you or your team — not a generic blast. Spot the personal details, verify out-of-band, and never reuse passwords if you slip.",
  datePublished: "2026-08-10",
  dateModified: "2026-08-10",
  author: AUTHOR.name,
  readTime: "6 min read",
  keywords: [
    "spear phishing",
    "what is spear phishing",
    "spear phishing vs phishing",
    "targeted phishing email",
    "how to spot spear phishing",
    "credential theft",
  ],
  body: `**Spear phishing is a targeted phishing attack tailored to a specific person or group — often appearing to come from someone you know — to steal passwords, money, or access.** [MITRE CAPEC-163](https://capec.mitre.org/data/definitions/163) describes it as phishing enhanced with personal context so the message feels relevant and trustworthy. Unlike mass phishing, spear phishing uses your name, employer, role, or recent events. Protect yourself by verifying unexpected requests out-of-band, never entering passwords from email links, and keeping unique credentials from [SafePass.pro](/) so one stolen login cannot unlock everything else.

## What is spear phishing?

Spear phishing is **personalized social engineering**: a fake message built for you (or a small set of people like your finance team), not a million identical spam emails.

Attackers research LinkedIn, company sites, press releases, and leaked contact data, then craft a message that references real projects, colleagues, or workflows. The goal is usually the same as other phishing: steal credentials, install malware, or trick you into a payment ([CISA on social engineering and phishing](https://www.cisa.gov/news-events/news/avoiding-social-engineering-and-phishing-attacks)).

## How is spear phishing different from regular phishing?

Regular phishing is high-volume and generic. Spear phishing is lower-volume and customized.

| | Mass phishing | Spear phishing |
| --- | --- | --- |
| **Audience** | Anyone | Specific person or role |
| **Message** | Generic (“Your account will close”) | Personal (names your boss, project, invoice) |
| **Sender spoof** | Random brands | Often a coworker, vendor, or executive |
| **Success rate** | Lower per email | Higher because it feels plausible |

Whaling is spear phishing aimed at executives. Business email compromise (BEC) often starts with a spear-phish that takes over or impersonates a mailbox.

## How do attackers personalize spear phishing emails?

They combine open-source research with data from breaches and prior phishing.

Typical ingredients:

- Your **name, title, and company** from LinkedIn or the company directory
- A **real vendor, invoice number, or shared drive** name
- **Urgency** tied to a plausible deadline (payroll, board pack, customer complaint)
- A **lookalike domain** or a compromised real mailbox
- After contact leaks (e.g. [police / justice email dumps](/blog/uk-police-pnld-data-breach-password-reuse) or [healthcare breaches](/blog/dentaquest-data-breach)), richer target lists for “IT security” follow-ups

AI writing tools make fluent, grammar-clean lures cheaper — so “bad English” is no longer a reliable tell.

## How do I spot a spear phishing email?

Run the same three checks as for [general phishing](/blog/how-to-spot-phishing-emails) — then add a fourth: **would this person really ask me this way?**

1. **Sender** — Hover or long-press the address. Is it the real domain, or \`company-security.com\` vs \`company.com\`?
2. **Link** — Hover before clicking. Does the URL match the real service? Prefer typing the site yourself.
3. **Urgency / secrecy** — “Don’t tell finance,” “wire today,” “reset now or lose access.”
4. **Channel mismatch** — Your boss never asks for passwords or gift cards by email? Call or message them on a known-good channel before acting.

Never enter a password on a page you reached from an unexpected email. Go to the app or site directly, or use your [password manager](/blog/why-use-a-password-manager)’s saved login only on the real domain.

## What should I do if I already clicked or entered a password?

Assume that password is burned and contain the damage fast:

1. **Change that password immediately** with a fresh unique one from [SafePass.pro](/).
2. **Change it everywhere you reused it** — stuffing bots will try the stolen pair elsewhere ([credential stuffing explained](/blog/what-is-credential-stuffing)).
3. **Enable or re-check [2FA](/blog/two-factor-authentication-guide)** on email and the affected account.
4. **Revoke sessions / app passwords** in account security settings when available.
5. **Report** to IT (work) or the brand’s abuse channel, and warn contacts if your mail was used to spear-phish them.
6. **Scan the device** if you opened an attachment or enabled macros.

Check whether the stolen password already appears in public dumps with the [strength checker](/password-strength-checker).

## How do unique passwords limit spear phishing damage?

Spear phishing often steals **one** login. If that password is unique, the attacker does not automatically get your bank, cloud, and shopping accounts.

If you reused it, one successful phish becomes a stuffing target list with your email already confirmed. Unique passwords + MFA are the practical containment strategy after (and before) a targeted lure.

## How does SafePass.pro fit in?

SafePass.pro helps you **replace** a compromised password instantly and privately — generate in the browser, optional breach check via k-anonymity, nothing stored on our servers ([how it works](/how-it-works)).

Use it after a suspected spear-phish, when onboarding a new account, or when rotating credentials after a breach headline. Then store the result in your manager and turn on MFA. Habits checklist: [password security tips](/password-tips).

## Key takeaways

- Spear phishing = phishing customized to you or your role.
- Verify unexpected requests on a second channel; don’t trust email links for passwords.
- Unique passwords and MFA shrink the blast radius if you get fooled.
- Generate replacements at [SafePass.pro](/) without uploading the secret to our servers.`,
  howTo: {
    name: "What to do after a spear phishing click",
    description:
      "Contain damage if you entered a password or opened a malicious spear-phishing lure.",
    steps: [
      {
        name: "Change the compromised password",
        text: "Generate a fresh unique password at SafePass.pro for the account you unlocked or entered credentials on.",
      },
      {
        name: "Replace the same password everywhere it was reused",
        text: "Update every other site that shared that password to stop credential stuffing.",
      },
      {
        name: "Enable two-factor authentication",
        text: "Turn on MFA on email and the affected account; revoke unknown sessions if the service allows it.",
      },
      {
        name: "Report and warn",
        text: "Notify IT or the service provider, and warn colleagues if your mailbox may have been used to target them.",
      },
      {
        name: "Check the old password against known breaches",
        text: "Use SafePass.pro's strength checker to see if the password appears in Have I Been Pwned.",
      },
    ],
  },
  faq: [
    {
      question: "What is spear phishing?",
      answer:
        "Spear phishing is a targeted phishing attack aimed at a specific person or group. Messages are personalized with names, roles, or real events so they appear to come from a trusted colleague, vendor, or executive.",
    },
    {
      question: "How is spear phishing different from regular phishing?",
      answer:
        "Regular phishing sends generic messages to large audiences. Spear phishing uses research and personal details to target fewer people with higher credibility, which often raises the chance someone will click or enter a password.",
    },
    {
      question: "How do I spot spear phishing?",
      answer:
        "Check the real sender address, hover links before clicking, question unusual urgency or secrecy, and verify unexpected requests by calling or messaging the person on a known-good channel. Never enter passwords from an email link.",
    },
    {
      question: "What should I do if I entered my password on a spear phishing site?",
      answer:
        "Change that password immediately to a unique new one, change it on every site where you reused it, enable MFA, revoke active sessions if possible, and report the incident to IT or the service provider.",
    },
    {
      question: "Can a password manager stop spear phishing?",
      answer:
        "A password manager helps because autofill usually only activates on the real domain, which can tip you off that a lookalike site is wrong. It does not stop you from typing a password into a fake form — unique passwords and MFA still matter.",
    },
  ],
  sources: [
    {
      label: "MITRE CAPEC-163 — Spear Phishing",
      url: "https://capec.mitre.org/data/definitions/163",
    },
    {
      label: "CISA — Avoiding Social Engineering and Phishing Attacks",
      url: "https://www.cisa.gov/news-events/news/avoiding-social-engineering-and-phishing-attacks",
    },
    {
      label: "OWASP — Credential stuffing",
      url: "https://owasp.org/www-community/attacks/Credential_stuffing",
    },
    {
      label: "Have I Been Pwned — Pwned Passwords",
      url: "https://haveibeenpwned.com/Passwords",
    },
  ],
};

const UK_POLICE_PNLD_BREACH: BlogPost = {
  slug: "uk-police-pnld-data-breach-password-reuse",
  title: "UK Police Data Breach: Password Reuse Risk",
  h1: "UK police data breach exposed 100K+ emails — password reuse is how it cascades to you",
  description:
    "ExfilSquad leaked PNLD contact data for 100K+ UK police and justice staff. Officials deny password theft — but exposed emails plus reuse still put accounts at risk.",
  intro:
    "The Police National Legal Database breach put more than 100,000 work emails on the dark web. Even if passwords were not in the dump, reuse and phishing turn one leak into many account takeovers.",
  datePublished: "2026-08-03",
  dateModified: "2026-08-03",
  author: AUTHOR.name,
  readTime: "6 min read",
  keywords: [
    "UK police data breach",
    "PNLD password leak",
    "password reuse danger",
    "breach checking tool",
    "dark web password exposure",
    "ExfilSquad",
    "Police National Legal Database",
  ],
  body: `**The Police National Legal Database (PNLD) breach exposed names, employers, and work email addresses for well over 100,000 UK police officers, staff, and criminal justice professionals — and attackers published samples on the dark web.** The intrusion was detected on July 26, 2026; the extortion group **ExfilSquad** claimed roughly **135,000** contact records (about **114,000** PNLD subscribers and **21,000** Ask the Police users), according to [BleepingComputer](https://www.bleepingcomputer.com/news/security/exfilsquad-hackers-leak-info-of-over-100-000-uk-police-officers-staff/). PNLD and investigators say there is **no evidence passwords or other credentials were stolen**. That does not make you safe: exposed emails are fuel for phishing and credential stuffing, and any password you reused from a work or professional login is still a cascade risk. Check passwords you care about with [SafePass.pro's strength checker](/password-strength-checker) — analysis and optional Have I Been Pwned lookups run in your browser; SafePass never stores the password.

## What happened in the PNLD / UK police data breach?

Attackers hit PNLD — the legal guidance service used for decades by the 43 Home Office forces in England and Wales (plus British Transport Police) — and ExfilSquad posted leak samples while demanding ransom.

Confirmed exposed data (per PNLD / regional organised crime unit briefings reported by [The Register](https://www.theregister.com/cyber-crime/2026/08/03/police-national-legal-database-confirms-data-theft-after-dark-web-leak/5282332) and BleepingComputer):

- Full names
- Force or organisation
- Work email addresses
- Some public Ask the Police names/emails

PNLD says it does **not** hold confidential victim, witness, or offender case data, and that none of that was impacted. The ICO was notified; the National Crime Agency and partners are investigating.

Some early press (including [The Guardian](https://www.theguardian.com/technology/2026/jul/29/department-for-education-police-hackers-cybercrime)) reported that **site passwords were also taken**. PNLD's public position — repeated in later coverage — is that investigators have found **no evidence** of password or credential compromise. Treat password theft as **unconfirmed**; treat email exposure as **confirmed**.

## Were 100,000 officer passwords actually leaked?

Not according to the official line. Investigators say contact details were exposed; they have not confirmed a password dump.

Headlines that say "100K passwords leaked" overstate what PNLD has verified. ExfilSquad's own marketing also framed the haul as contact records. Until a password field is independently confirmed in the leak, assume:

1. **Emails and identities are public to criminals.**
2. **Passwords might still be at risk** if officers reused the same secret on PNLD (or elsewhere) and that secret already appears in older breaches — or if the disputed password claim later proves true.

Either way, the practical response is the same: unique passwords everywhere, rotate anything reused, and enable MFA.

## Why does password reuse turn this breach into yours?

Because attackers do not need your PNLD password to hurt you — they need your **email** plus any password you share across sites.

That pattern is *credential stuffing*: automate login attempts on banks, email, shopping, and cloud apps using known email-and-password pairs. Verizon's [Data Breach Investigations Report](https://www.verizon.com/business/resources/reports/dbir/) consistently ranks stolen credentials among the top breach paths.

Even without passwords in this dump:

- **Spear phishing** becomes easier — messages that name your force, role, or a fake "PNLD security reset."
- **Credential stuffing** uses passwords from *other* breaches against the newly confirmed emails.
- **Account recovery abuse** targets inboxes that reuse weak or shared passwords.

If you have ever reused a work, government, healthcare, or professional-portal password on personal mail or shopping, this week's leak is your cue to break that chain.

## Who is at risk beyond UK police officers?

Anyone whose email appeared in the leak — and anyone who reuses passwords with those people or on similar portals.

That includes:

- Police staff and criminal justice partners
- Government partners with PNLD access
- Members of the public who used **Ask the Police** (~21,000 emails claimed)
- Colleagues who share a "team password" culture
- Anyone who uses the same password on a work tool and a personal account

You do not have to be a UK officer for the *reuse lesson* to apply. Every professional database breach refreshes the same playbook.

## How do I check whether my password was already exposed?

You usually cannot prove "this extension / this dump stole *my* PNLD password" — especially when officials deny credential theft. You *can* test whether a password you still use has appeared in **known** breach corpora.

1. Open the [SafePass.pro password strength checker](/password-strength-checker).
2. Paste a password you have reused (start with email and banking).
3. Review strength and the optional Have I Been Pwned check.

SafePass runs the analysis in your browser. For the breach lookup, only a short SHA-1 **hash prefix** is sent to Have I Been Pwned (k-anonymity) — the full password never goes to SafePass.pro servers. Details: [how it works](/how-it-works).

To see whether an **email address** appeared in published breaches, use [Have I Been Pwned](https://haveibeenpwned.com/) directly. SafePass focuses on password generation and password-level breach checks, not storing email queries.

## What should I do right now after the PNLD leak?

Do this in order:

1. **Assume work emails in the dump will get phishing.** Treat unexpected "reset PNLD access" or "NCA security" messages as hostile until verified out-of-band — see our [phishing guide](/blog/how-to-spot-phishing-emails).
2. **If you used Ask the Police or a justice portal, rotate that password** and any account that shared it.
3. **Generate unique replacements** at [SafePass.pro](/) for email, banking, cloud, and VPN first.
4. **Store them in a [password manager](/blog/why-use-a-password-manager)** — never reuse the new ones.
5. **Turn on [two-factor authentication](/blog/two-factor-authentication-guide)** on those accounts.
6. **Officers and staff:** follow your force / PNLD / NCA guidance; report suspicious contact that references the leak.

More habits: [password security tips](/password-tips).

## How does SafePass.pro help without collecting your data?

SafePass.pro is built for the moment after a breach headline: you need a **clean password** and a **private check**, not another account that stores your query.

- **No server-side password storage** — generation uses \`crypto.getRandomValues\` in the browser.
- **Optional Pwned Passwords check** via k-anonymity — SafePass never keeps a copy of what you typed.
- **No extension required** — useful when you already distrust browser add-ons ([Chrome extension risk](/blog/chrome-extensions-stealing-passwords)).

Use it to replace reused passwords now; use a manager to keep every account unique afterward.

## Key takeaways

- PNLD / ExfilSquad: **100K+ names and work emails** confirmed exposed; **passwords not confirmed** by officials.
- Exposed emails + password reuse = phishing and stuffing against your other accounts.
- Rotate reused passwords, enable MFA, and verify new secrets with a private breach check.
- SafePass.pro generates and checks passwords in the browser — privacy-first by design.`,
  howTo: {
    name: "What to do after the UK PNLD / police contact data breach",
    description:
      "Reduce phishing and credential-stuffing risk after work emails were exposed in the Police National Legal Database incident.",
    steps: [
      {
        name: "Treat leak-themed messages as phishing",
        text: "Verify unexpected PNLD, force, or NCA security emails out-of-band before clicking or entering credentials.",
      },
      {
        name: "Identify reused work or portal passwords",
        text: "List any password shared between a professional portal and personal email, banking, or shopping.",
      },
      {
        name: "Generate unique replacements",
        text: "Create fresh passwords at SafePass.pro for email, banking, cloud, and any reused portal login.",
      },
      {
        name: "Check old passwords against known breaches",
        text: "Use SafePass.pro's strength checker to see if a reused password appears in Have I Been Pwned — the check uses k-anonymity in your browser.",
      },
      {
        name: "Enable two-factor authentication",
        text: "Turn on 2FA on high-value accounts so a stuffed password alone cannot unlock them.",
      },
    ],
  },
  faq: [
    {
      question: "Did the UK police / PNLD breach leak 100,000 passwords?",
      answer:
        "Official statements say names, organisations, and work emails were exposed, and that there is no evidence passwords or other security credentials were compromised. Some early media reports claimed site passwords were taken; that remains unconfirmed by PNLD. Treat email exposure as confirmed and rotate any reused passwords anyway.",
    },
    {
      question: "Who is ExfilSquad and what did they claim?",
      answer:
        "ExfilSquad is a data extortion group that claimed the PNLD intrusion, published sample data on a dark web leak site, and alleged roughly 135,000 contact records (about 114,000 subscribers and 21,000 Ask the Police users). PNLD confirmed a breach of contact details; investigators continue to work the case.",
    },
    {
      question: "Why am I at risk if my password was not in the leak?",
      answer:
        "Attackers use exposed emails for targeted phishing and try passwords from other breaches against those addresses (credential stuffing). If you reused any password across work and personal accounts, one older leak can still unlock accounts tied to the newly published email.",
    },
    {
      question: "How do I check if my password appeared in a breach without giving it away?",
      answer:
        "Use SafePass.pro's password strength checker. Strength analysis stays in your browser; the optional Have I Been Pwned lookup sends only a short hash prefix (k-anonymity), and SafePass.pro does not store the password.",
    },
    {
      question: "Should members of the public who used Ask the Police worry?",
      answer:
        "Yes, if your email was among those published. Watch for phishing, change any reused passwords, and enable MFA on important accounts. PNLD says victim/witness/offender case files were not in the database.",
    },
  ],
  sources: [
    {
      label:
        "BleepingComputer — ExfilSquad hackers leak info of over 100,000 UK police officers, staff",
      url: "https://www.bleepingcomputer.com/news/security/exfilsquad-hackers-leak-info-of-over-100-000-uk-police-officers-staff/",
    },
    {
      label:
        "The Register — Police National Legal Database confirms data theft after dark web leak",
      url: "https://www.theregister.com/cyber-crime/2026/08/03/police-national-legal-database-confirms-data-theft-after-dark-web-leak/5282332",
    },
    {
      label:
        "The Guardian — Hackers steal sensitive data from UK Department for Education and police",
      url: "https://www.theguardian.com/technology/2026/jul/29/department-for-education-police-hackers-cybercrime",
    },
    {
      label: "Have I Been Pwned",
      url: "https://haveibeenpwned.com/",
    },
    {
      label: "Verizon Data Breach Investigations Report (DBIR)",
      url: "https://www.verizon.com/business/resources/reports/dbir/",
    },
  ],
};

const CHROME_EXTENSIONS_STEAL_PASSWORDS: BlogPost = {
  slug: "chrome-extensions-stealing-passwords",
  title: "Chrome Extensions Are Stealing Your Passwords",
  h1: "Chrome extensions are stealing passwords — and Google just admitted the risk",
  description:
    "Google is preparing Chrome defenses against New Tab hijacker extensions. Here's how malicious extensions steal passwords — and how to check if yours are exposed.",
  intro:
    "Chrome extensions can steal passwords by reading autofilled forms, capturing keystrokes, and abusing browser permissions. Google just moved to block a related hijack tactic — here's how to protect yourself now.",
  datePublished: "2026-08-03",
  dateModified: "2026-08-10",
  author: AUTHOR.name,
  readTime: "7 min read",
  keywords: [
    "malicious Chrome extensions",
    "Chrome password theft",
    "chrome extensions password",
    "chrome password extension",
    "malicious extension steal passwords autofill",
    "browser extension security",
    "Chrome hijacker",
    "protect passwords from extensions",
  ],
  body: `**Chrome extensions can steal your passwords by intercepting autofill data, reading form fields, and capturing keystrokes — often with permissions you approved once and forgot.** On August 2, 2026, [BleepingComputer reported](https://www.bleepingcomputer.com/news/google/google-chrome-may-soon-block-new-tab-hijacker-extensions-by-default/) that Google is preparing Chrome features to block policy-installed New Tab and search hijackers on unmanaged devices. That admission matters: Chrome's own engineers are treating force-installed extensions on consumer PCs as an active abuse problem. If your credentials were already harvested in an extension campaign, [SafePass.pro's strength checker](/password-strength-checker) can test whether a password has appeared in known breaches — without uploading the full password to our servers.

## What did Google just admit about Chrome extensions?

Google is preparing a default Chrome defense that blocks **policy-installed extensions** from hijacking the New Tab page or default search engine on unmanaged Windows and macOS devices.

[BleepingComputer](https://www.bleepingcomputer.com/news/google/google-chrome-may-soon-block-new-tab-hijacker-extensions-by-default/) spotted the work in Chromium Gerrit. A Google engineer wrote that in "low-trust environments (unmanaged consumer devices), enterprise policy force-installs and recommendations are abused to lock in search engine or new tab page hijackers."

In plain English: malware writes local Chrome policy keys so Chrome thinks an "admin" installed the extension. You may see **"Managed by your organization"** on a personal PC — and you can't easily remove the hijacker.

The feature flag (\`kBlockDseNtpOverrideExtensionsOnUnmanagedDevices\`) is still under review and **not in stable Chrome yet**. It is Google acknowledging that extension policy abuse on consumer machines is real and widespread enough to ship a default block.

## Can a malicious extension steal passwords from my browser autofill?

Yes. Once a password manager or the browser autofills a login field, that value sits in the page where an extension with broad “read and change data” permissions can copy it.

Autofill does not keep the secret inside a sealed vault at that moment — it places it in the DOM so the website can submit it. A malicious extension that can read page content can read the filled field, and some research has also shown extensions watching outbound requests. Prefer fill-on-click for email and banking, audit extensions regularly, and rotate passwords if you suspect compromise.

## How do Chrome extensions steal passwords?

Malicious extensions steal passwords by running inside the browser with permissions that let them see what you type and what appears on the page — including autofilled credentials.

They typically abuse capabilities that also power legitimate tools:

- **Read and change page content** — watch login forms, scrape autofilled fields, or inject fake prompts.
- **Access data on all sites** — sit on banking, email, and shopping pages at once.
- **Intercept or observe network activity** — in some cases, watch credentials leave the page.
- **Capture input** — keyloggers in extension form remain a documented threat vector in [2025 research on malicious browser extensions](https://arxiv.org/html/2503.04292v2).

Academic work on password managers has long noted the gap: once a manager autofills a password into the page, a **malicious extension or injected script can read it before it reaches the website**. Password managers reduce reuse risk; they do not magically stop a compromised browser process from seeing what is already in the DOM.

## Can password managers stop Chrome extension attacks?

No — not completely. A password manager still helps a lot, but autofill happens *inside* the browser, where a malicious extension can sit.

Use a manager for unique passwords and vault encryption. Treat extension hygiene as a second control:

- Prefer **manual fill** or "fill on click" for high-value accounts (email, bank, password manager itself).
- Limit each extension's site access to **On click** instead of all sites.
- Never install a "helper" extension you do not fully trust — especially AI writing, job, or "VPN" tools that request broad page access. [Palo Alto Networks Unit 42](https://unit42.paloaltonetworks.com/high-risk-gen-ai-browser-extensions/) has documented GenAI-themed extensions that exfiltrate email content, prompts, and credentials.

SafePass.pro is the layer *alongside* your manager: generate a clean password in the browser, confirm it has not appeared in known breaches, then save it in the vault — without installing yet another Chrome extension.

## How does a New Tab hijacker relate to password theft?

New Tab and search hijackers are often the visible tip of a broader policy-abuse infection — and the same trust model that locks a hijacker in place can lock in worse extensions too.

Hijackers rewrite your New Tab or search so traffic (and sometimes queries) routes through attacker-controlled pages. Google's upcoming block targets that specific override on unmanaged devices.

Credential theft is a related but separate pattern: fake productivity extensions, compromised updates, and permission abuse that read forms rather than only changing search. Both thrive when Chrome treats a force-installed extension as "admin approved." Seeing a hijacked New Tab is a signal to **audit every extension and every password**, not only fix the start page.

## How do I know if a Chrome extension is malicious?

You cannot judge by the Chrome Web Store badge alone. Look for behavior and permissions.

Red flags:

- **Unexpected "Managed by your organization"** on a personal computer.
- New Tab, homepage, or search engine changed without your consent.
- Permissions like **Read and change all your data on all websites** for a tool that only needs one site.
- Reviews mentioning redirects, pop-ups, or account lockouts after install.
- An extension you do not remember installing, or one that reappears after you remove it.

Check policies at \`chrome://policy\` and extensions at \`chrome://extensions\`. If policies look unfamiliar on a home PC, treat the machine as compromised until proven otherwise.

## What should I do right now to protect my passwords?

Run this checklist in order — it takes about fifteen minutes:

1. **Open \`chrome://extensions\`** and remove anything you do not actively use. Prefer fewer, well-known tools.
2. **Open \`chrome://policy\`**. On a personal device, unexpected forced policies are a malware warning — scan the PC and clean local policy keys with a reputable anti-malware tool.
3. **Tighten remaining extensions:** set site access to **On click** where possible; revoke "all sites" access you do not need.
4. **Turn off automatic autofill** for your password manager on sensitive sites, or use fill-on-demand only.
5. **Rotate high-value passwords** — email, banking, cloud storage, and your password manager master password — with fresh unique values from [SafePass.pro](/).
6. **Check whether old passwords were already exposed** with the [password strength checker](/password-strength-checker) (browser-side analysis + optional Have I Been Pwned k-anonymity check).
7. **Enable [two-factor authentication](/blog/two-factor-authentication-guide)** on those same accounts so a stolen password alone is not enough.

For reusable hygiene habits, see our [password security tips](/password-tips) and [how SafePass.pro works](/how-it-works).

## How does SafePass.pro help after an extension scare?

SafePass.pro helps you **replace and verify** passwords without adding another extension to the attack surface.

- **Generate locally** — passwords are created with \`crypto.getRandomValues\` in your browser; we do not store them.
- **Breach-check privately** — optional Have I Been Pwned lookups send only a short hash prefix (k-anonymity), never the full password to SafePass.pro servers.
- **No install required** — use the web tools when you need a clean credential or a strength check, then store the result in your existing manager.

If you suspect an extension harvested logins, assume reused passwords are burned. Generate unique replacements for every account that shared them, starting with email. Pair that with [phishing awareness](/blog/how-to-spot-phishing-emails) — attackers who already have your email often follow up with fake "security" messages.

## Key takeaways

- Google is building default Chrome blocks against policy-installed New Tab and search hijackers on unmanaged devices — confirmation that this abuse is serious.
- Malicious extensions can still read autofilled passwords even when you use a password manager.
- Audit extensions, fix unexpected policies, rotate important passwords, and verify new ones with a private breach check.
- Use SafePass.pro as the **final check and generator** next to your manager — not as another install you have to trust.`,
  howTo: {
    name: "Protect your passwords from malicious Chrome extensions",
    description:
      "Audit Chrome extensions and policies, tighten permissions, rotate high-value passwords, and verify they have not appeared in known breaches.",
    steps: [
      {
        name: "Remove unused Chrome extensions",
        text: "Open chrome://extensions and uninstall anything you do not actively need.",
      },
      {
        name: "Check Chrome policies for hijackers",
        text: "Open chrome://policy on a personal PC. Unexpected forced policies may indicate malware — scan and clean local policy keys.",
      },
      {
        name: "Limit extension site access",
        text: "Set remaining extensions to On click site access and revoke all-sites permissions you do not need.",
      },
      {
        name: "Rotate high-value passwords",
        text: "Generate fresh unique passwords at SafePass.pro for email, banking, cloud, and your password manager.",
      },
      {
        name: "Check passwords against known breaches",
        text: "Use SafePass.pro's strength checker to test whether a password has appeared in Have I Been Pwned — the check uses k-anonymity in your browser.",
      },
      {
        name: "Turn on two-factor authentication",
        text: "Enable 2FA on the same high-value accounts so a stolen password alone cannot unlock them.",
      },
    ],
  },
  faq: [
    {
      question: "How do Chrome extensions steal passwords?",
      answer:
        "Malicious extensions use browser permissions to read page content, watch autofilled login forms, capture keystrokes, or observe credentials after a password manager fills them into the page. Once the password is in the DOM, an extension with broad access can copy it.",
    },
    {
      question: "Can a malicious extension steal passwords from my browser autofill?",
      answer:
        "Yes. Autofill places the password into the page so the site can submit it, and an extension with permission to read page content can copy that field. Use fill-on-click for sensitive accounts, limit extension site access, and rotate passwords if you suspect a bad extension.",
    },
    {
      question: "Can password managers stop Chrome extension attacks?",
      answer:
        "Not completely. Password managers stop reuse and store credentials encrypted in a vault, but autofill still happens inside the browser where a malicious extension can read the filled field. Use a manager and also audit extensions, prefer fill-on-click for sensitive sites, and rotate passwords if you suspect compromise.",
    },
    {
      question: "What did Google announce about Chrome hijacker extensions?",
      answer:
        "As reported by BleepingComputer on August 2, 2026, Google is preparing a Chrome feature that blocks policy-installed extensions from overriding the New Tab page or default search engine on unmanaged Windows and macOS devices. The change is still under review and not yet in stable Chrome.",
    },
    {
      question: "How do I check if my password was stolen by an extension?",
      answer:
        "You usually cannot see the theft itself. Assume high-value or reused passwords may be burned, generate fresh unique ones, and test old passwords with a private breach check such as SafePass.pro's strength checker, which uses Have I Been Pwned k-anonymity so the full password is never sent to SafePass.pro.",
    },
    {
      question: "Why does Chrome say Managed by your organization on my home PC?",
      answer:
        "Malware can write local Chrome enterprise policy keys so Chrome treats a force-installed extension as administrator-managed. That can lock New Tab or search hijackers in place and block easy removal. Check chrome://policy, remove suspicious extensions, and run anti-malware cleanup.",
    },
  ],
  sources: [
    {
      label:
        "BleepingComputer — Google Chrome may soon block New Tab hijacker extensions by default",
      url: "https://www.bleepingcomputer.com/news/google/google-chrome-may-soon-block-new-tab-hijacker-extensions-by-default/",
    },
    {
      label: "Palo Alto Networks Unit 42 — High-risk GenAI browser extensions",
      url: "https://unit42.paloaltonetworks.com/high-risk-gen-ai-browser-extensions/",
    },
    {
      label: "arXiv — A Study on Malicious Browser Extensions in 2025",
      url: "https://arxiv.org/html/2503.04292v2",
    },
    {
      label: "Have I Been Pwned — Pwned Passwords",
      url: "https://haveibeenpwned.com/Passwords",
    },
    {
      label: "CISA — Require Strong Passwords / MFA",
      url: "https://www.cisa.gov/secure-our-world",
    },
  ],
};

const SHARE_WIFI_QR: BlogPost = {
  slug: "share-wifi-password-qr-code",
  title: "How to Share Wi-Fi Password with a QR Code",
  h1: "How do I share my Wi-Fi password with a QR code?",
  description:
    "Stop reading random characters aloud. Generate a strong Wi-Fi password, show a QR code on your laptop, and let guests scan it to copy — all in your browser, nothing stored.",
  intro:
    "The fastest way to share a home Wi-Fi password is to encode it in a QR code your guest scans with their phone camera — no typing a 20-character key on a tiny keyboard.",
  datePublished: "2026-07-03",
  dateModified: "2026-08-10",
  author: AUTHOR.name,
  readTime: "6 min read",
  keywords: [
    "share wifi password qr code",
    "how can i share my wifi password",
    "create qr code for wifi password",
    "generate qr code for wifi password",
    "generate password from qr code",
    "send wifi password to phone",
    "wifi password qr code generator",
    "how to share wifi password with guests",
  ],
  body: `**The easiest way to share a Wi-Fi password with guests is to show them a QR code that encodes the password as plain text — they scan it with their phone camera, copy the result, and paste it into Wi-Fi settings.** You avoid reading \`bVGyU3SzKoBxDx4W\` aloud, retyping it character by character, or sending it in a chat where it can be forwarded. [SafePass.pro's Wi-Fi password generator](/wifi-password-generator) creates a strong WPA2/WPA3 key in your browser and opens a **Send to phone** QR modal; the code is built locally and never uploaded to our servers.

## Why is typing a Wi-Fi password so painful?

Home networks should use long, random passwords — often 20 characters or more — to resist offline guessing attacks. [The Wi-Fi Alliance recommends strong, unique credentials for WPA2 and WPA3 networks](https://www.wi-fi.org/discover-wi-fi/security), and consumer routers accept passphrases up to 63 characters.

That security collides with real life:

- **Phone keyboards** make upper/lowercase and symbols error-prone.
- **Smart TVs and game consoles** use slow on-screen keyboards.
- **Reading passwords aloud** leads to mishearing \`l\` vs \`1\`, \`O\` vs \`0\`.
- **Screenshots and group chats** spread the password beyond your guest.

A QR code sidesteps typing: one scan, one copy, one paste.

## What kind of QR code should I use?

There are two common approaches:

| Method | What the guest gets | Best for |
| --- | --- | --- |
| **Plain-text QR** (SafePass.pro) | The password string to copy and paste | Setting the router, sharing with one guest, any device |
| **Wi-Fi join QR** (\`WIFI:T:WPA;S:…;P:…;;\`) | A formatted payload some phones use to join automatically | Fixed SSID + password on a printed card |

SafePass.pro uses a **plain-text QR** because you may still be **creating** the password before you paste it into your router admin page, or you may want the guest to enter it on a device that does not parse Wi-Fi join codes. After the network is live, the same scan-and-copy flow still works for visitors.

## How do I share a Wi-Fi password with SafePass.pro?

1. Open the [Wi-Fi password generator](/wifi-password-generator) on the device that will display the QR code (usually your laptop).
2. Set length to **20+ characters** (WPA2/WPA3 allows up to 63).
3. Tap **Generate**, then click the **QR icon** in the top-right of the password panel.
4. Ask your guest to **open their phone camera** and point it at the screen.
5. They tap the notification, **copy the password**, and paste it into Wi-Fi settings — or you paste it into your router first, then they connect.

The modal title reads **Send Wi-Fi password to phone**; underneath, the password is shown so you can double-check before they scan.

Everything runs in the browser: generation uses \`crypto.getRandomValues()\`, and the QR is rendered on your device. SafePass.pro does not store or transmit the password.

## Is it safe to put my Wi-Fi password in a QR code?

For a **trusted guest in your home**, showing a QR on your laptop screen is reasonable — the same risk profile as telling them the password verbally, but with fewer typos.

Follow basic hygiene:

- **Show the QR in person**, not in a public social post.
- **Close the modal** when the guest has copied the password.
- **Use a guest network** if your router supports one, so visitors never touch your main LAN.
- **Rotate the password** if someone you no longer trust had access.

Do not print the QR on flyers visible from outside your home. Treat it like handing someone a sticky note with the key written on it.

## How long should a Wi-Fi password be?

Use at least **20 random characters** for a typical home network; longer is better up to the 63-character WPA limit. [NIST's digital identity guidance](https://pages.nist.gov/800-63-3/sp800-63b.html) emphasizes that **length matters more than forced symbol rules** — a long random passphrase beats a short complex one.

On SafePass.pro, enable **no similar characters** if guests might type the key manually on a TV (skips confusing \`0\`/\`O\` and \`1\`/\`l\`).

## What if my guest uses an iPhone or Android?

Both platforms scan QR codes containing **plain text** from the built-in camera app:

- **iPhone:** Camera → tap the yellow banner → copy the text.
- **Android:** Camera or Google Lens → tap the link/text → copy.

They then open **Settings → Wi-Fi**, select your network, and paste into the password field. If they already joined before, they may need to **Forget** the network first when you have changed the password.

## What about sharing from iPhone to iPhone without QR?

Apple's **Share Password** feature sends credentials over Bluetooth between contacts — handy, but both devices must be Apple, unlocked, and nearby. QR sharing works **across Android and iPhone**, from a **laptop screen**, and when you generated the password **before** configuring the router. For mixed households and Airbnb hosts, QR is more flexible.

## Can I use the same QR feature for other passwords?

Yes. The [main password generator](/) includes the same **Send to phone** QR button for any generated value — router admin logins, app passwords, or one-time codes you want on your phone without retyping.

## How do I create or generate a QR code for a Wi-Fi password?

Generate the password first, then encode it as a QR — you do not “pull” a password out of a blank QR.

1. Open the [Wi-Fi password generator](/wifi-password-generator).
2. Create a strong random key (20+ characters).
3. Tap the QR icon to **create a QR code for that Wi-Fi password**.
4. Guests scan it to copy the text and join the network.

If you searched for “generate password from QR code,” SafePass’s flow is the reverse of decoding a mystery QR: you generate a secure password in the browser, then the QR is only a convenient way to move that string to a phone.

## What should I do after guests leave?

If you shared the password widely or hosted an open house:

1. Generate a **new Wi-Fi password** at [SafePass.pro](/wifi-password-generator).
2. Update it in your **router admin panel**.
3. Reconnect your own devices.
4. Share the new QR only with people who still need access.

For more password hygiene, see our [password security tips](/password-tips) and [how SafePass.pro works](/how-it-works).`,
  howTo: {
    name: "How to share a Wi-Fi password with a QR code",
    description:
      "Generate a strong Wi-Fi password in the browser and let a guest scan a QR code to copy it — no typing required.",
    steps: [
      {
        name: "Generate a strong Wi-Fi password",
        text: "Open SafePass.pro's Wi-Fi password generator, set length to 20 or more characters, and click Generate.",
      },
      {
        name: "Open the QR code modal",
        text: "Tap the QR icon above the generated password and choose Send Wi-Fi password to phone.",
      },
      {
        name: "Guest scans with their camera",
        text: "Ask your guest to scan the code with their iPhone or Android camera and copy the password text.",
      },
      {
        name: "Paste into router or Wi-Fi settings",
        text: "Paste the password into your router's WPA2/WPA3 field, or have the guest paste it when joining your network.",
      },
      {
        name: "Close the modal when done",
        text: "Close the QR dialog so the password is not left visible on screen.",
      },
    ],
  },
  faq: [
    {
      question: "How do I share my Wi-Fi password with a QR code?",
      answer:
        "Generate a password with SafePass.pro's Wi-Fi tool, tap the QR icon, and have your guest scan the code with their phone camera. They copy the password text and paste it into Wi-Fi settings — no typing the full key by hand.",
    },
    {
      question: "How do I create or generate a QR code for a Wi-Fi password?",
      answer:
        "Use the Wi-Fi password generator to create a strong key, then tap the QR icon to build a code that encodes that password. Guests scan it to copy the text. SafePass generates the password first; the QR is only for sharing.",
    },
    {
      question: "Does the QR code automatically connect guests to Wi-Fi?",
      answer:
        "SafePass.pro encodes the password as plain text, not a Wi-Fi join payload. Guests copy the password and paste it themselves. That works when you are still configuring the router or when auto-join QR codes are not supported.",
    },
    {
      question: "Is it safe to share a Wi-Fi password in a QR code?",
      answer:
        "Showing a QR to a trusted guest in person is comparable to telling them the password aloud, with less risk of typos. Do not post the QR publicly, close the modal afterward, and rotate the password if access should be revoked.",
    },
    {
      question: "How long should a home Wi-Fi password be?",
      answer:
        "Use at least 20 random characters; WPA2 and WPA3 support up to 63. Longer passphrases are harder to crack offline than short ones with extra symbols.",
    },
    {
      question: "Can Android and iPhone both scan the QR code?",
      answer:
        "Yes. Both platforms read plain-text QR codes from the built-in camera app. The guest copies the text and pastes it into the Wi-Fi password field.",
    },
  ],
  sources: [
    {
      label: "Wi-Fi Alliance — Security (WPA2/WPA3)",
      url: "https://www.wi-fi.org/discover-wi-fi/security",
    },
    {
      label: "NIST SP 800-63B — Digital Identity Guidelines",
      url: "https://pages.nist.gov/800-63-3/sp800-63b.html",
    },
    {
      label: "CISA — Use Strong Passwords",
      url: "https://www.cisa.gov/secure-our-world/use-strong-passwords",
    },
  ],
};

/** All posts, newest first (by publish date, then last update). */
export const BLOG_POSTS: BlogPost[] = [
  CREDENTIAL_STUFFING,
  SPEAR_PHISHING,
  UK_POLICE_PNLD_BREACH,
  CHROME_EXTENSIONS_STEAL_PASSWORDS,
  SHARE_WIFI_QR,
  META_AI_INSTAGRAM,
  DENTAQUEST_BREACH,
  PASSWORD_MANAGER,
  PHISHING,
  TWO_FACTOR,
].sort(
  (a, b) =>
    b.datePublished.localeCompare(a.datePublished) || b.dateModified.localeCompare(a.dateModified),
);

export function getBlogPost(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}

/** Other posts for "Keep reading" internal links (newest-first, excluding current). */
export function getRelatedPosts(slug: string, limit = 3): BlogPost[] {
  return BLOG_POSTS.filter((post) => post.slug !== slug).slice(0, limit);
}
