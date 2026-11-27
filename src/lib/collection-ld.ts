import { SITE } from "@/lib/site";

/** CollectionPage + ItemList for hub pages (services, work, industries). */
export function collectionLd(opts: { path: string; name: string; items: { name: string; path: string }[] }) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${SITE.url}${opts.path}#page`,
    url: `${SITE.url}${opts.path}`,
    name: opts.name,
    isPartOf: { "@id": `${SITE.url}/#website` },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: opts.items.map((it, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: it.name,
        url: `${SITE.url}${it.path}`,
      })),
    },
  };
}
