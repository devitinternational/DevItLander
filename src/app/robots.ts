import { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      // Everyone, including AI answer-engine crawlers (GPTBot, PerplexityBot,
      // Google-Extended, ClaudeBot, etc.), is allowed full access for GEO.
      { userAgent: "*", allow: "/", disallow: ["/api/"] },
    ],
    sitemap: `${SITE.url}/sitemap.xml`,
    host: SITE.url,
  };
}
