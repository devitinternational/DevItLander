import { MetadataRoute } from "next";
import { SITE, SERVICES, PROJECTS, INDUSTRIES } from "@/lib/site";
import { getAllPosts } from "@/lib/blogs";

// Rendered per request. As a static or ISR route on Vercel, the sitemap kept
// serving its build-time copy (neither the `blogs` tag nor `revalidate = 3600`
// refreshed it), so new posts were missing until the next deploy. Crawlers
// fetch it a few times a day, so the extra Sanity query is negligible. The
// RSS feed is dynamic for the same reason and has always been current.
export const dynamic = "force-dynamic";

/**
 * Real last-modified dates only: static pages carry the date they last changed
 * (bump SITE_PAGES_UPDATED when page content changes); posts carry their own.
 * priority/changefreq are omitted because Google ignores them.
 */
const SITE_PAGES_UPDATED = new Date("2026-11-27");

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const entry = (path: string, lastModified: Date = SITE_PAGES_UPDATED): MetadataRoute.Sitemap[number] => ({
    url: `${SITE.url}${path === "/" ? "" : path}`,
    lastModified,
  });

  return [
    entry("/"),
    entry("/services"),
    ...SERVICES.map((s) => entry(`/services/${s.slug}`)),
    entry("/industries"),
    ...INDUSTRIES.map((i) => entry(`/industries/${i.slug}`)),
    entry("/work"),
    ...PROJECTS.map((p) => entry(`/work/${p.slug}`)),
    entry("/about"),
    entry("/contact"),
    entry("/privacy"),
    entry("/terms"),
    entry("/blogs"),
    ...(await getAllPosts()).map((p) => entry(`/blogs/${p.slug}`, new Date(p.updated ?? p.date))),
  ];
}
