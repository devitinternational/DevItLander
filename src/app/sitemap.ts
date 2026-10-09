import { MetadataRoute } from "next";
import { SITE, SERVICES, PROJECTS } from "@/lib/site";
import { getAllPosts } from "@/lib/blogs";

// Rendered per request. As a static or ISR route on Vercel, the sitemap kept
// serving its build-time copy (neither the `blogs` tag nor `revalidate = 3600`
// refreshed it), so new posts were missing until the next deploy. Crawlers
// fetch it a few times a day, so the extra Sanity query is negligible. The
// RSS feed is dynamic for the same reason and has always been current.
export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const entry = (
    path: string,
    priority: number,
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] = "monthly",
    lastModified: Date = now
  ): MetadataRoute.Sitemap[number] => ({
    url: `${SITE.url}${path === "/" ? "" : path}`,
    lastModified,
    changeFrequency,
    priority,
  });

  return [
    entry("/", 1, "weekly"),
    entry("/services", 0.9, "monthly"),
    ...SERVICES.map((s) => entry(`/services/${s.slug}`, 0.8)),
    entry("/work", 0.9, "monthly"),
    ...PROJECTS.map((p) => entry(`/work/${p.slug}`, 0.7)),
    entry("/about", 0.7),
    entry("/contact", 0.7),
    entry("/blogs", 0.8, "weekly"),
    ...(await getAllPosts()).map((p) => entry(`/blogs/${p.slug}`, 0.6, "monthly", new Date(p.updated ?? p.date))),
  ];
}
