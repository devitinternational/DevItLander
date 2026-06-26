import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import PageHeader from "@/components/page-header";
import RevealCTA from "@/components/reveal-cta";
import { mdxComponents } from "@/components/mdx-components";
import { getAllSlugs, getPost, type PostMeta } from "@/lib/insights";
import { SITE } from "@/lib/site";
import { pageMeta, breadcrumbLd, JsonLd } from "@/lib/seo";

export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return pageMeta({
    title: post.meta.title,
    description: post.meta.description,
    path: `/insights/${slug}`,
    keywords: post.meta.tags,
  });
}

function articleLd(meta: PostMeta) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: meta.title,
    description: meta.description,
    datePublished: meta.date,
    dateModified: meta.date,
    url: `${SITE.url}/insights/${meta.slug}`,
    keywords: meta.tags.join(", "),
    author: { "@type": "Organization", name: SITE.name, url: SITE.url },
    publisher: {
      "@type": "Organization",
      name: SITE.name,
      url: SITE.url,
      logo: { "@type": "ImageObject", url: `${SITE.url}/logo.png` },
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": `${SITE.url}/insights/${meta.slug}` },
  };
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const { meta, content } = post;
  const path = `/insights/${slug}`;

  return (
    <>
      <JsonLd
        data={[
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Insights", path: "/insights" },
            { name: meta.title, path },
          ]),
          articleLd(meta),
        ]}
      />

      <PageHeader
        eyebrow={meta.tags.join(" · ")}
        title={meta.title}
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Insights", path: "/insights" },
          { name: meta.title, path },
        ]}
      />

      <article className="max-w-2xl mx-auto px-6 lg:px-8 pb-24">
        {/* Answer-first lede — the snippet engines lift. */}
        <p className="text-xl text-foreground leading-relaxed border-l-2 border-[#fcbd1c] pl-6">
          {meta.lede}
        </p>

        <div className="mt-12">
          <ReactMarkdown remarkPlugins={[remarkGfm]} components={mdxComponents}>
            {content}
          </ReactMarkdown>
        </div>

        <div className="mt-16 pt-8 border-t border-border/40">
          <Link
            href="/insights"
            className="inline-flex items-center gap-2 text-[#fcbd1c] hover:underline underline-offset-4"
          >
            <ArrowLeft className="w-4 h-4" />
            All insights
          </Link>
        </div>
      </article>

      <RevealCTA />
    </>
  );
}
