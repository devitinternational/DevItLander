import { ImageResponse } from "next/og";
import { getPost } from "@/lib/blogs";

/**
 * Per-post social card at /blogs/<slug>/og-image: the post title on the brand
 * card. Used for og:image, twitter:image and the Article schema image whenever
 * a post has no cover image in Sanity. A route handler rather than the
 * opengraph-image file convention, because file-based images would override a
 * cover image an editor uploads later.
 */
const BRAND = "#fcbd1c";
const BG = "#0a0a0a";

export async function GET(_req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return new Response("Not found", { status: 404 });

  const { title, tags } = post.meta;
  const fontSize = title.length <= 32 ? 88 : title.length <= 44 ? 76 : 64;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: BG,
          padding: "72px 80px",
          backgroundImage: "radial-gradient(circle at 1px 1px, #1f1f1f 1px, transparent 0)",
          backgroundSize: "40px 40px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            color: BRAND,
            fontSize: "30px",
            fontWeight: 700,
            letterSpacing: "0.18em",
          }}
        >
          <div style={{ width: "20px", height: "20px", backgroundColor: BRAND, borderRadius: "4px", display: "flex" }} />
          DEVIT BLOG
        </div>

        <div
          style={{
            display: "flex",
            color: "#FFFFFF",
            fontSize: `${fontSize}px`,
            fontWeight: 800,
            lineHeight: 1.05,
            letterSpacing: "-0.02em",
            maxWidth: "1040px",
          }}
        >
          {title}
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "14px", fontSize: "26px" }}>
          {tags.slice(0, 3).map((t) => (
            <div
              key={t}
              style={{
                display: "flex",
                color: BRAND,
                border: `2px solid ${BRAND}`,
                borderRadius: "8px",
                padding: "6px 16px",
              }}
            >
              {t}
            </div>
          ))}
          <div style={{ display: "flex", color: "#9a9a9a", marginLeft: "auto" }}>devitinternational.com</div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      headers: { "Cache-Control": "public, max-age=86400, s-maxage=604800, stale-while-revalidate=86400" },
    }
  );
}
