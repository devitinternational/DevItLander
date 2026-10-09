import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import PageHeader from "@/components/page-header";
import RevealCTA from "@/components/reveal-cta";
import { getAllPosts } from "@/lib/blogs";
import { pageMeta, breadcrumbLd, JsonLd } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Blog: Web, App & SEO Guides for Malaysia & India",
  description:
    "Practical guides on website, app, branding and SEO costs and decisions for businesses in Malaysia and India, with prices in RM and ₹.",
  path: "/blogs",
  keywords: ["software blog", "web development insights", "SEO articles", "AEO"],
});

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export default async function InsightsPage() {
  const posts = await getAllPosts();

  const itemListLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "DevIt Blogs",
    description: "Practical articles from the DevIt team on web development, mobile apps, design, SEO, and answer-engine optimization.",
    url: `${SITE.url}/blogs`,
    itemListElement: posts.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: `${SITE.url}/blogs/${p.slug}`,
      name: p.title,
    })),
  };

  return (
    <>
      <JsonLd
        data={[
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Blogs", path: "/blogs" },
          ]),
          itemListLd,
        ]}
      />

      <PageHeader
        eyebrow="Blogs"
        title="Notes on building"
        highlight="better software"
        intro="Practical writing from the DevIt team on development, design, SEO, and answer-engine optimization."
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Blogs", path: "/blogs" },
        ]}
      />

      <section className="max-w-4xl mx-auto px-6 lg:px-8 pb-32">
        <div className="divide-y divide-border/40">
          {posts.map((p) => (
            <Link
              key={p.slug}
              href={`/blogs/${p.slug}`}
              className="group block py-8 first:pt-0 transition-transform duration-300 hover:translate-x-2"
            >
              <div className="flex items-center gap-3 text-xs font-mono text-muted-foreground">
                <time dateTime={p.date}>{formatDate(p.date)}</time>
                <span className="text-[#fcbd1c]/50">·</span>
                <span>{p.readingTime} read</span>
              </div>
              <h2 className="font-display font-bold text-2xl md:text-3xl mt-3 tracking-tight group-hover:text-[#fcbd1c] transition-colors flex items-start gap-2">
                {p.title}
                <ArrowUpRight className="w-5 h-5 mt-1 shrink-0 text-muted-foreground group-hover:text-[#fcbd1c] transition-colors" />
              </h2>
              <p className="mt-3 text-[#ECECEC] leading-relaxed">{p.description}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <span
                    key={t}
                    className="text-xs font-mono px-2.5 py-1 rounded-md bg-[#fcbd1c]/10 border border-[#fcbd1c]/20 text-[#fcbd1c]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </section>

      <RevealCTA />
    </>
  );
}
