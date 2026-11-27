import type { Metadata } from "next";
import { SITE } from "@/lib/site";

/** Absolute URLs to the dynamically generated social images at the app root. */
export const OG_IMAGE = `${SITE.url}/opengraph-image`;
export const TWITTER_IMAGE = `${SITE.url}/twitter-image`;

/**
 * Stable entity ids. Every schema block that mentions DevIt points at the same
 * Organization node, so search and AI engines merge them into one entity
 * instead of seeing a dozen anonymous "DevIt" organisations.
 */
export const ORG_ID = `${SITE.url}/#organization`;
export const WEBSITE_ID = `${SITE.url}/#website`;

/** The two markets every page targets. */
export const AREA_SERVED = [
  { "@type": "Country", name: "Malaysia" },
  { "@type": "Country", name: "India" },
];

/** Build per-page metadata with sane DevIt defaults + canonical + social images. */
/** RSS autodiscovery, repeated per page because page `alternates` replace the layout's. */
export const RSS_ALTERNATE = {
  "application/rss+xml": [{ url: "/blogs/feed.xml", title: "DevIt International guides" }],
};

export function pageMeta(opts: {
  title: string;
  description: string;
  path: string; // e.g. "/services/web-development"
  keywords?: string[];
}): Metadata {
  const url = `${SITE.url}${opts.path === "/" ? "" : opts.path}`;
  return {
    title: opts.title,
    description: opts.description,
    keywords: opts.keywords,
    alternates: { canonical: opts.path, types: RSS_ALTERNATE },
    openGraph: {
      type: "website",
      url,
      title: opts.title,
      description: opts.description,
      siteName: SITE.legalName,
      locale: "en_MY",
      alternateLocale: ["en_IN"],
      images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: SITE.legalName }],
    },
    twitter: {
      card: "summary_large_image",
      title: opts.title,
      description: opts.description,
      images: [TWITTER_IMAGE],
    },
  };
}

/** BreadcrumbList JSON-LD from an ordered list of { name, path }. */
export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${SITE.url}${it.path === "/" ? "" : it.path}`,
    })),
  };
}

/** FAQPage JSON-LD — powers featured snippets + AI answer engines (AEO). */
export function faqLd(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

/** Service JSON-LD for a single service offering. */
export function serviceLd(opts: {
  name: string;
  description: string;
  path: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: opts.name,
    description: opts.description,
    serviceType: opts.name,
    url: `${SITE.url}${opts.path}`,
    provider: { "@id": ORG_ID },
    areaServed: AREA_SERVED,
  };
}

/** Renders one or more JSON-LD objects as a script tag. Use in any server page. */
export function JsonLd({ data }: { data: object | object[] }) {
  const arr = Array.isArray(data) ? data : [data];
  return (
    <>
      {arr.map((d, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(d) }}
        />
      ))}
    </>
  );
}
