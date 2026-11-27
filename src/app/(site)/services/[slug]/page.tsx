import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Check, ArrowRight } from "lucide-react";
import PageHeader from "@/components/page-header";
import RevealCTA from "@/components/reveal-cta";
import FaqList from "@/components/faq-list";
import { SERVICES, SERVICE_BLOG_TAGS, SERVICE_META, getService } from "@/lib/site";
import { getRelatedPosts } from "@/lib/blogs";
import {
  pageMeta,
  breadcrumbLd,
  faqLd,
  serviceLd,
  JsonLd,
} from "@/lib/seo";

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  const seo = SERVICE_META[service.slug];
  return pageMeta({
    title: seo?.title ?? service.title,
    description: seo?.description ?? service.intro,
    path: `/services/${service.slug}`,
    keywords: service.seoKeywords,
  });
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const path = `/services/${service.slug}`;
  const posts = await getRelatedPosts("", SERVICE_BLOG_TAGS[service.slug] ?? [], 4);

  return (
    <>
      <JsonLd
        data={[
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: service.title, path },
          ]),
          serviceLd({ name: service.title, description: service.intro, path }),
          faqLd(service.faqs),
        ]}
      />

      <PageHeader
        eyebrow={`Service ${service.number}`}
        title={service.title}
        intro={service.intro}
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: service.title, path },
        ]}
      />

      <section className="max-w-3xl mx-auto px-6 lg:px-8 pb-20">
        <div className="space-y-5">
          {service.overview.map((p, i) => (
            <p key={i} className="text-lg text-foreground/80 leading-relaxed">
              {p}
            </p>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 lg:px-8 pb-24">
        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <h2 className="font-display font-bold text-2xl md:text-3xl tracking-tight">
              What's included
            </h2>
            <ul className="mt-8 space-y-4">
              {service.capabilities.map((c) => (
                <li key={c} className="flex items-start gap-3">
                  <span className="mt-1 w-5 h-5 rounded-md bg-brand/15 flex items-center justify-center flex-shrink-0">
                    <Check className="w-3 h-3 text-brand-text" />
                  </span>
                  <span className="text-foreground/80">{c}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-display font-bold text-2xl md:text-3xl tracking-tight">
              What you get
            </h2>
            <ul className="mt-8 space-y-4">
              {service.outcomes.map((o) => (
                <li
                  key={o}
                  className="rounded-xl border border-border/50 bg-card/40 p-5 text-foreground/80"
                >
                  {o}
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-2">
              {service.deliverables.map((d) => (
                <span
                  key={d}
                  className="text-xs font-mono px-2.5 py-1 rounded-md bg-brand/10 border border-brand/20 text-brand-text"
                >
                  {d}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-6 lg:px-8 pb-24">
        <h2 className="font-display font-bold text-3xl md:text-4xl tracking-tight text-center mb-12">
          Questions about <span className="text-brand-text">{service.title}</span>
        </h2>
        <FaqList faqs={service.faqs} />
      </section>

      {posts.length ? (
        <section className="max-w-3xl mx-auto px-6 lg:px-8 pb-24">
          <h2 className="font-display font-bold text-2xl md:text-3xl tracking-tight">
            From the blog
          </h2>
          <ul className="mt-8 divide-y divide-border/40 border-t border-border/40">
            {posts.map((p) => (
              <li key={p.slug}>
                <Link
                  href={`/blogs/${p.slug}`}
                  className="group block py-6 transition-transform duration-300 hover:translate-x-1"
                >
                  <span className="font-display font-semibold text-lg group-hover:text-brand-text transition-colors">
                    {p.title}
                  </span>
                  <span className="block text-sm text-muted-foreground mt-1">{p.description}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <section className="max-w-7xl mx-auto px-6 lg:px-8 pb-8">
        <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-sm text-muted-foreground">
          <span>Explore other services:</span>
          {SERVICES.filter((s) => s.slug !== service.slug).map((s) => (
            <Link
              key={s.slug}
              href={`/services/${s.slug}`}
              className="inline-flex items-center gap-1 text-brand-text hover:underline underline-offset-4"
            >
              {s.title}
              <ArrowRight className="w-3 h-3" />
            </Link>
          ))}
        </div>
      </section>

      <RevealCTA
        title={`Ready to start your ${service.title.toLowerCase()} project?`}
        highlight="Let's talk."
      />
    </>
  );
}
