import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "@/components/sheet/icons";
import PageHeader from "@/components/page-header";
import ClosingBrief from "@/components/closing-brief";
import BriefButton from "@/components/brief/brief-button";
import NoteList from "@/components/sheet/note-list";
import { Sheet, TitleBlock } from "@/components/sheet/primitives";
import PortableBody from "@/components/portable-body";
import ArticleActions from "@/components/article-actions";
import { getAllSlugs, getPost, getRelatedPosts, type PostMeta } from "@/lib/blogs";
import { urlFor } from "@/sanity/lib/image";
import { SITE, SERVICES, SERVICE_BLOG_TAGS, SERVICE_BRIEF_TYPE } from "@/lib/site";
import { pageMeta, breadcrumbLd, faqLd, JsonLd, ORG_ID } from "@/lib/seo";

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

  // Every post gets its own share image: the Sanity cover if there is one,
  // otherwise the generated title card. Unique images lift social
  // click-through and give the Article schema the image Google recommends.
  const url = postImage(post.meta);
  meta.openGraph = {
    ...meta.openGraph,
    type: "article",
    publishedTime: post.meta.date,
    modifiedTime: post.meta.updated ?? post.meta.date,
    tags: post.meta.tags,
    images: [{ url, width: 1200, height: 630, alt: post.meta.title }],
  };
  meta.twitter = { ...meta.twitter, images: [url] };
  return meta;
}

function postImage(meta: PostMeta) {
  return meta.coverImage
    ? urlFor(meta.coverImage).width(1200).height(630).fit("crop").url()
    : `${SITE.url}/blogs/${meta.slug}/og-image`;
}

function articleLd(meta: PostMeta) {
  const url = `${SITE.url}/blogs/${meta.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    headline: meta.title,
    description: meta.description,
    // The lede is the 40-55 word direct answer; exposing it as the abstract
    // gives answer engines a clean, self-contained summary to quote.
    abstract: meta.lede,
    datePublished: meta.date,
    dateModified: meta.updated ?? meta.date,
    url,
    inLanguage: "en",
    keywords: meta.tags.join(", "),
    image: postImage(meta),
    author: meta.author
      ? { "@type": "Person", name: meta.author, worksFor: { "@id": ORG_ID } }
      : { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
    isPartOf: { "@id": `${SITE.url}/blogs#blog` },
    ...(meta.sources.length
      ? {
          citation: meta.sources.map((src) => ({
            "@type": "CreativeWork",
            name: src.title,
            url: src.url,
            ...(src.publisher ? { publisher: { "@type": "Organization", name: src.publisher } } : {}),
          })),
        }
      : {}),
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
  };
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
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

  // The service this guide supports (first service whose tags overlap).
  const service = SERVICES.find((sv) => (SERVICE_BLOG_TAGS[sv.slug] ?? []).some((t) => meta.tags.includes(t)));
  const briefType = service ? SERVICE_BRIEF_TYPE[service.slug] ?? null : null;
  const updated = meta.updated && meta.updated.slice(0, 10) !== meta.date.slice(0, 10) ? meta.updated : null;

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
        eyebrow={meta.tags[0] ?? "Guide"}
        title={meta.title}
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Blogs", path: "/blogs" },
          { name: meta.title, path },
        ]}
      />

      <Sheet number="A-710" title="Guide" labelledBy="post-lede">
        <div className="grid gap-12 lg:grid-cols-12">
          <article className="min-w-0 lg:col-span-8">
            {/* Answer-first lede: the passage answer engines lift. */}
            <p id="post-lede" className="border-l-[3px] border-brand pl-6 text-xl leading-relaxed text-foreground">
              {meta.lede}
            </p>

            <div className="mt-12 max-w-[68ch]">
              <PortableBody value={body} />
            </div>

            {meta.sources.length ? (
              <section className="mt-14 max-w-[68ch]" aria-labelledby="post-sources">
                <h2 id="post-sources" className="font-display text-xl font-bold">
                  Sources
                </h2>
                <ol className="mt-4 border-t-[1.5px] rule-ink">
                  {meta.sources.map((src, i) => (
                    <li key={src.url} className="grid grid-cols-[2rem_1fr] border-b rule-hair py-3 text-sm">
                      <span aria-hidden className="annot pt-0.5 text-[10px] text-muted-foreground">
                        S{i + 1}
                      </span>
                      <span>
                        <a href={src.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-dim underline underline-offset-4">
                          {src.title}
                        </a>
                        {src.publisher ? <span className="text-muted-foreground"> · {src.publisher}</span> : null}
                        {src.checked ? (
                          <span className="text-muted-foreground">
                            {" "}
                            · checked {formatDate(src.checked)}
                          </span>
                        ) : null}
                      </span>
                    </li>
                  ))}
                </ol>
              </section>
            ) : null}

            {meta.faqs.length ? (
              <section className="mt-16" aria-labelledby="post-faq">
                <h2 id="post-faq" className="drawing-title text-[clamp(1.75rem,3vw,2.5rem)]">
                  Frequently asked questions
                </h2>
                <div className="mt-8">
                  <NoteList notes={meta.faqs} />
                </div>
              </section>
            ) : null}

            <ArticleActions slug={slug} title={meta.title} />

            {meta.footnote ? <p className="mt-6 text-sm leading-relaxed text-muted-foreground">{meta.footnote}</p> : null}

            <Link href="/blogs" className="mt-12 inline-flex items-center gap-2 font-semibold hover:underline">
              <ArrowLeft /> All guides
            </Link>
          </article>

          <aside className="lg:col-span-4" aria-label="Guide details">
            <div className="grid gap-8 lg:sticky lg:top-24">
              <TitleBlock
                rows={[
                  { label: "Published", value: <time dateTime={meta.date}>{formatDate(meta.date)}</time> },
                  ...(updated ? [{ label: "Updated", value: <time dateTime={updated}>{formatDate(updated)}</time> }] : []),
                  { label: "Read", value: meta.readingTime },
                  ...(meta.author ? [{ label: "By", value: meta.author }] : [{ label: "By", value: "The DevIt team" }]),
                  { label: "Topics", value: meta.tags.join(" · ") || "—" },
                ]}
              >
                <div className="border-t-[1.5px] rule-ink p-4">
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    Ranges help you plan. For a quote on your own scope, send a brief.
                  </p>
                  <BriefButton from={`post_${slug}`} type={briefType} className="mt-4 w-full" variant="trace" label="Get a quote" />
                  {service && (
                    <Link href={`/services/${service.slug}`} className="mt-3 flex items-center justify-between text-sm font-semibold hover:underline">
                      {service.title} at DevIt <ArrowRight />
                    </Link>
                  )}
                </div>
              </TitleBlock>

              {related.length ? (
                <nav aria-labelledby="post-related">
                  <h2 id="post-related" className="font-display text-xl font-bold">
                    Related guides
                  </h2>
                  <ul className="mt-4 border-t-[1.5px] rule-ink">
                    {related.map((r) => (
                      <li key={r.slug} className="border-b rule-hair">
                        <Link href={`/blogs/${r.slug}`} className="block py-3 font-semibold leading-snug hover:underline">
                          {r.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </nav>
              ) : null}
            </div>
          </aside>
        </div>
      </Sheet>

      <ClosingBrief
        number="A-799"
        title="Ready to price your own project?"
        body="Five short questions. We reply within 24 hours with a plan, a timeline and a quote."
        from={`post_close_${slug}`}
        type={briefType}
      />
    </>
  );
}
