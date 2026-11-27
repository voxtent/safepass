/**
 * Affiliate links for /best-free-password-managers.
 *
 * Leave `url` empty until you have an approved affiliate account with the
 * vendor. While it is empty, the page links to the vendor's own site with a
 * plain link and shows no affiliate disclosure. Once any `url` is filled in,
 * that link gets rel="sponsored noopener" and the disclosure appears.
 */
export interface AffiliateLink {
  url: string;
  /** Optional call-to-action text for the button, e.g. "Try Bitwarden Premium". */
  label?: string;
}

export const AFFILIATES: Record<string, AffiliateLink> = {
  bitwarden: { url: "" },
  "proton-pass": { url: "" },
  "1password": { url: "" },
  nordpass: { url: "" },
};

export const AFFILIATE_DISCLOSURE =
  "Some links on this page are affiliate links. If you buy through them, SafePass.pro may earn a commission at no extra cost to you. It never changes which managers we recommend or how we rank them.";

export function hasAnyAffiliate(): boolean {
  return Object.values(AFFILIATES).some((a) => a.url.trim() !== "");
}
