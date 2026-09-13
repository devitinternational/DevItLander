import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import PageHeader from "@/components/page-header";
import RevealCTA from "@/components/reveal-cta";
import PortableBody from "@/components/portable-body";
import ArticleActions from "@/components/article-actions";
import { getAllSlugs, getPost, getRelatedPosts, type PostMeta } from "@/lib/blogs";
import { urlFor } from "@/sanity/lib/image";
import { SITE } from "@/lib/site";
import { pageMeta, breadcrumbLd, faqLd, JsonLd } from "@/lib/seo";

export async function generateStaticParams() {
  return (await getAllSlugs()).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return {};

  const meta = pageMeta({
    title: post.meta.title,
    description: post.meta.description,
    path: `/blogs/${slug}`,
    keywords: post.meta.tags,
  });

  // A per-post cover beats the site-wide OG image for social click-through.
  if (post.meta.coverImage) {
    const url = urlFor(post.meta.coverImage).width(1200).height(630).fit("crop").url();
    meta.openGraph = {
      ...meta.openGraph,
      images: [{ url, width: 1200, height: 630, alt: post.meta.title }],
    };
    meta.twitter = { ...meta.twitter, images: [url] };
  }
  return meta;
}

function articleLd(meta: PostMeta) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: meta.title,
    description: meta.description,
    datePublished: meta.date,
    dateModified: meta.updated ?? meta.date,
    url: `${SITE.url}/blogs/${meta.slug}`,
    keywords: meta.tags.join(", "),
    ...(meta.coverImage
      ? { image: urlFor(meta.coverImage).width(1200).height(630).fit("crop").url() }
      : {}),
    author: meta.author
      ? { "@type": "Person", name: meta.author }
      : { "@type": "Organization", name: SITE.name, url: SITE.url },
    publisher: {
      "@type": "Organization",
      name: SITE.name,
      url: SITE.url,
      logo: { "@type": "ImageObject", url: `${SITE.url}/logo.png` },
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": `${SITE.url}/blogs/${meta.slug}` },
  };
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();

  const { meta, body } = post;
  const path = `/blogs/${slug}`;
  const related = await getRelatedPosts(slug, meta.tags);

  return (
    <>
      <JsonLd
        data={[
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Blogs", path: "/blogs" },
            { name: meta.title, path },
          ]),
          articleLd(meta),
          ...(meta.faqs.length ? [faqLd(meta.faqs)] : []),
        ]}
      />

      <PageHeader
        eyebrow={meta.tags.join(" · ")}
        title={meta.title}
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Blogs", path: "/blogs" },
          { name: meta.title, path },
        ]}
      />

      <article className="max-w-2xl mx-auto px-6 lg:px-8 pb-24">
        {/* Answer-first lede — the snippet engines lift. */}
        <p className="text-xl text-foreground leading-relaxed border-l-2 border-[#fcbd1c] pl-6">
          {meta.lede}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
          {meta.author ? (
            <>
              <span>by {meta.author}</span>
              <span className="text-[#fcbd1c]/50">·</span>
            </>
          ) : null}
          <time dateTime={meta.date}>{formatDate(meta.date)}</time>
          <span className="text-[#fcbd1c]/50">·</span>
          <span>{meta.readingTime} read</span>
        </div>

        <div className="mt-12">
          <PortableBody value={body} />
        </div>

        {meta.faqs.length ? (
          <section className="mt-16 pt-8 border-t border-border/40">
            <h2 className="font-display font-bold text-2xl md:text-3xl tracking-tight">
              Frequently asked questions
            </h2>
            <dl className="mt-8 space-y-8">
              {meta.faqs.map((f) => (
                <div key={f.question}>
                  <dt className="font-display font-semibold text-xl tracking-tight">{f.question}</dt>
                  <dd className="mt-3 text-lg text-[#ECECEC] leading-relaxed">{f.answer}</dd>
                </div>
              ))}
            </dl>
          </section>
        ) : null}

        {related.length ? (
          <section className="mt-16 pt-8 border-t border-border/40">
            <h2 className="font-display font-semibold text-xl tracking-tight">Related reading</h2>
            <ul className="mt-6 space-y-4">
              {related.map((r) => (
                <li key={r.slug}>
                  <Link
                    href={`/blogs/${r.slug}`}
                    className="group block transition-transform duration-300 hover:translate-x-1"
                  >
                    <span className="font-display font-semibold text-lg group-hover:text-[#fcbd1c] transition-colors">
                      {r.title}
                    </span>
                    <span className="block text-sm text-muted-foreground mt-1">{r.description}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <ArticleActions slug={slug} title={meta.title} />

        {meta.footnote ? (
          <p className="mt-6 text-sm text-muted-foreground leading-relaxed">{meta.footnote}</p>
        ) : null}

        <div className="mt-16 pt-8 border-t border-border/40">
          <Link
            href="/blogs"
            className="inline-flex items-center gap-2 text-[#fcbd1c] hover:underline underline-offset-4"
          >
            <ArrowLeft className="w-4 h-4" />
            All blogs
          </Link>
        </div>
      </article>

      <RevealCTA />
    </>
  );
}
