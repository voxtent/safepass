import { SITE_URL } from "./site";
import { AUTHOR } from "./author";

export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export const ORG_PUBLISHER = {
  "@type": "Organization" as const,
  "@id": ORG_ID,
  name: "SafePass.pro",
  url: `${SITE_URL}/`,
  logo: {
    "@type": "ImageObject" as const,
    url: `${SITE_URL}/favicon.svg`,
  },
};

export interface BreadcrumbItem {
  name: string;
  path?: string;
}

export function buildBreadcrumbList(items: BreadcrumbItem[]) {
  return {
    "@type": "BreadcrumbList" as const,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem" as const,
      position: index + 1,
      name: item.name,
      ...(item.path
        ? { item: item.path === "/" ? `${SITE_URL}/` : `${SITE_URL}${item.path}` }
        : {}),
    })),
  };
}

export function buildWebPageSchema(name: string, description: string, url: string) {
  return {
    "@type": "WebPage" as const,
    name,
    description,
    url,
    isPartOf: { "@id": WEBSITE_ID },
    publisher: { "@id": ORG_ID },
  };
}

export function buildArticleSchema(options: {
  author?: object;
  headline: string;
  description: string;
  url: string;
  datePublished?: string;
  dateModified?: string;
}) {
  return {
    "@type": "BlogPosting" as const,
    headline: options.headline,
    description: options.description,
    mainEntityOfPage: options.url,
    author: options.author ?? AUTHOR.schema,
    publisher: ORG_PUBLISHER,
    ...(options.datePublished ? { datePublished: options.datePublished } : {}),
    ...(options.dateModified ? { dateModified: options.dateModified } : {}),
  };
}

export function buildFaqPageSchema(
  faq: ReadonlyArray<{ question: string; answer: string }>
) {
  return {
    "@type": "FAQPage" as const,
    mainEntity: faq.map((item) => ({
      "@type": "Question" as const,
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer" as const,
        text: item.answer,
      },
    })),
  };
}

export function buildHowToSchema(howTo: {
  name: string;
  description: string;
  steps: ReadonlyArray<{ name: string; text: string }>;
}) {
  return {
    "@type": "HowTo" as const,
    name: howTo.name,
    description: howTo.description,
    step: howTo.steps.map((s, i) => ({
      "@type": "HowToStep" as const,
      position: i + 1,
      name: s.name,
      text: s.text,
    })),
  };
}

export function buildBlogListingSchema(description: string) {
  return {
    "@type": "Blog" as const,
    name: "SafePass.pro Password Security Blog",
    description,
    url: `${SITE_URL}/blog`,
    publisher: { "@id": ORG_ID },
  };
}

export function graphSchema(...nodes: object[]) {
  return { "@graph": nodes };
}
