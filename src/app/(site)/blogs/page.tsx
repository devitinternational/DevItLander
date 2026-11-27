import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/page-header";
import ClosingBrief from "@/components/closing-brief";
import { Sheet } from "@/components/sheet/primitives";
import { getAllPosts } from "@/lib/blogs";
import { pageMeta, breadcrumbLd, JsonLd, ORG_ID } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Blog: Web, App & SEO Guides for Malaysia & India",
  description:
    "Practical guides on website, app, branding and SEO costs and decisions for businesses in Malaysia and India, with prices in RM and ₹.",
  path: "/blogs",
  keywords: ["software blog", "web development insights", "SEO articles", "AEO"],
});

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export default async function InsightsPage() {
  const posts = await getAllPosts();

  const blogLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": `${SITE.url}/blogs#blog`,
    name: "DevIt Blog",
    url: `${SITE.url}/blogs`,
    description:
      "Guides on website, app, branding and SEO costs and decisions for businesses in Malaysia and India, with prices in RM and ₹.",
    publisher: { "@id": ORG_ID },
    inLanguage: "en",
    blogPost: posts.map((p) => ({ "@type": "BlogPosting", headline: p.title, url: `${SITE.url}/blogs/${p.slug}` })),
  };

  return (
    <>
      <JsonLd
        data={[
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Blogs", path: "/blogs" },
          ]),
          blogLd,
        ]}
      />

      <PageHeader
        eyebrow="Reference documents"
        title="Guides to costs and choices in"
        highlight="Malaysia and India"
        intro="Plain answers on what websites, apps, brands and SEO cost and take, with prices in RM and ₹. Written by the team that builds them."
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Blogs", path: "/blogs" },
        ]}
      />

      <Sheet number="A-701" title="Register" labelledBy="guides-register">
        <h2 id="guides-register" className="sr-only">
          All guides
        </h2>
        <ol className="border-t-[1.5px] rule-ink">
          {posts.map((p, i) => (
            <li key={p.slug} className="border-b rule-hair">
              <Link
                href={`/blogs/${p.slug}`}
                className="group grid gap-x-6 gap-y-2 py-6 md:grid-cols-[4.5rem_1fr_11rem]"
              >
                <span className="annot pt-1.5 text-[10px] text-muted-foreground">R-{String(i + 1).padStart(2, "0")}</span>
                <span>
                  <span className="block font-display text-xl font-bold leading-snug group-hover:underline md:text-2xl">
                    {p.title}
                  </span>
                  <span className="mt-2 block max-w-[70ch] leading-relaxed text-muted-foreground">{p.description}</span>
                  {p.tags.length > 0 && (
                    <span className="annot mt-3 block text-[10px] text-dim">{p.tags.join(" · ")}</span>
                  )}
                </span>
                <span className="annot text-[10px] text-muted-foreground md:pt-1.5 md:text-right">
                  {p.updated && p.updated !== p.date ? `Updated ${formatDate(p.updated)}` : formatDate(p.date)}
                  <span className="block">{p.readingTime}</span>
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </Sheet>

      <ClosingBrief
        number="A-799"
        title="Rather get a quote for your own project?"
        body="The guides give ranges. The brief gets you a quote for your exact scope, within 24 hours."
        from="blogs_index"
      />
    </>
  );
}
