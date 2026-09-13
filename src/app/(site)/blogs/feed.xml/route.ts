import { getAllPosts } from "@/lib/blogs";
import { SITE } from "@/lib/site";

/** RSS 2.0 feed for /blogs — aids discovery by readers and AI crawlers. */
function escapeXml(s: string) {
  return s.replace(/[<>&'"]/g, (c) =>
    ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", "'": "&apos;", '"': "&quot;" })[c]!
  );
}

export async function GET() {
  const posts = await getAllPosts();
  const items = posts
    .map(
      (p) => `    <item>
      <title>${escapeXml(p.title)}</title>
      <link>${SITE.url}/blogs/${p.slug}</link>
      <guid isPermaLink="true">${SITE.url}/blogs/${p.slug}</guid>
      <description>${escapeXml(p.description)}</description>
      <pubDate>${new Date(p.date).toUTCString()}</pubDate>
${p.tags.map((t) => `      <category>${escapeXml(t)}</category>`).join("\n")}
    </item>`
    )
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(SITE.name)} — Blogs</title>
    <link>${SITE.url}/blogs</link>
    <description>Practical writing from the DevIt team on development, design, SEO, and answer-engine optimization.</description>
    <language>en</language>
    <atom:link href="${SITE.url}/blogs/feed.xml" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
