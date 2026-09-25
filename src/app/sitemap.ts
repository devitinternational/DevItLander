import { MetadataRoute } from "next";
import { SITE, SERVICES, PROJECTS } from "@/lib/site";
import { getAllPosts } from "@/lib/blogs";

// Without this the sitemap is emitted as a fully static file on Vercel and the
// `blogs` tag revalidation never reaches it, so new posts only appeared after a
// redeploy. ISR lets the Sanity webhook refresh it, with an hourly fallback.
export const revalidate = 3600;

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
