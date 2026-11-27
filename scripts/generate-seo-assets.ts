import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { INDEXABLE_PAGES } from "../client/src/lib/siteRoutes.ts";
import { INDEXNOW_KEY } from "../shared/site.ts";
import { generateSitemapXml } from "../shared/sitemap.ts";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const publicDir = path.resolve(__dirname, "../client/public");
const SITE_URL = "https://safepass.pro";

function generateLlmsTxt() {
  const links = INDEXABLE_PAGES.map((page) => {
    const label = page.llmsLabel ?? page.title;
    const url = `${SITE_URL}${page.path === "/" ? "/" : page.path}`;
    return `- [${label}](${url}): ${page.description}`;
  }).join("\n");

  return `# SafePass.pro

> SafePass.pro is a free, browser-based password generator that creates strong, unique passwords with real-time breach checking, strength analysis, and encrypted export — no signup required.

SafePass.pro helps individuals and teams generate cryptographically random passwords locally in the browser. Passwords are never stored on our servers. The tool supports customizable length (8–128 characters), character sets, memorable passphrases, and Have I Been Pwned breach detection.

## Pages

${links}

## Features

- Customizable password length and character sets
- Have I Been Pwned breach checking (k-anonymity model)
- Password strength meter
- Memorable passphrase and easy-to-read modes
- Encrypted password export
- Dedicated tool pages (passphrase, Wi-Fi, PIN, strength checker)

## Contact

- Website: ${SITE_URL}/
`;
}

if (!fs.existsSync(publicDir)) {
  fs.mkdirSync(publicDir, { recursive: true });
}

const sitemapPath = path.join(publicDir, "sitemap.xml");
const llmsPath = path.join(publicDir, "llms.txt");
const indexNowKeyPath = path.join(publicDir, `${INDEXNOW_KEY}.txt`);

fs.writeFileSync(sitemapPath, generateSitemapXml(INDEXABLE_PAGES));
fs.writeFileSync(llmsPath, generateLlmsTxt());
fs.writeFileSync(indexNowKeyPath, INDEXNOW_KEY);

console.log(`Generated ${sitemapPath} (${INDEXABLE_PAGES.length} URLs)`);
console.log(`Generated ${llmsPath}`);
console.log(`Generated ${indexNowKeyPath}`);
