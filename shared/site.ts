/** Canonical public URL — used for sharing and meta. */
export const SITE_URL = "https://safepass.pro";

/**
 * Parent company that owns this product. SafePass.pro is one brand in the
 * Voxtent LLC portfolio; every Voxtent product should reference the same
 * parent entity (name + url) so search engines consolidate them into one
 * knowledge-graph entity. Reuse these exact values across sibling products.
 */
export const PARENT_ORG = {
  name: "Voxtent LLC",
  url: "https://voxtent.com",
} as const;

/**
 * Brand-wide contact addresses on the parent domain. Keep these consistent
 * across the portfolio (SECURITY.md, Organization schema, footer, /contact).
 */
export const CONTACT = {
  security: "security@voxtent.com",
} as const;

/**
 * Public source code for the tools. Linked from the footer and /about so
 * anyone can check that passwords never leave the browser.
 */
export const SOURCE_REPO_URL = "https://github.com/voxtent/safepass";

export const SITE_SHARE = {
  title: "SafePass.pro — non-server password generator",
  text: "Generate strong passwords in your browser—no server-side generation. Breach checks via Have I Been Pwned. No sign-up.",
} as const;

/**
 * IndexNow API key. Used to instantly notify search engines (Bing, Yandex,
 * Seznam, Naver, and increasingly Google) when URLs are added or updated.
 * The same value is hosted as a static verification file at `/{key}.txt`
 * (generated into client/public by scripts/generate-seo-assets.ts), so it must
 * stay stable once published. To rotate it, change the key and delete the old
 * `client/public/<old-key>.txt` file.
 */
export const INDEXNOW_KEY = "7d9f3a1c5e8b42f06a3d9c1b7e4f02a8";

/** Public URL of the IndexNow key verification file. */
export const INDEXNOW_KEY_LOCATION = `${SITE_URL}/${INDEXNOW_KEY}.txt`;
