import { PARENT_ORG, SITE_URL } from "./site";

/**
 * Byline used on blog posts and guides. A named person (with an about page)
 * reads as more trustworthy to people and search engines than "Team".
 * Change it here and every byline and JSON-LD author follows.
 */
export const AUTHOR = {
  name: "Ram",
  role: "Founder of SafePass.pro",
  bio: "Ram builds SafePass.pro at Voxtent LLC. He writes about practical password security: what actually stops account takeovers, minus the jargon.",
  url: `${SITE_URL}/about`,
  schema: {
    "@type": "Person" as const,
    name: "Ram",
    url: `${SITE_URL}/about`,
    worksFor: { "@type": "Organization" as const, name: PARENT_ORG.name, url: `${PARENT_ORG.url}/` },
  },
} as const;
