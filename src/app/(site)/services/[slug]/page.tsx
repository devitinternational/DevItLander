import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import PageHeader from "@/components/page-header";
import ClosingBrief from "@/components/closing-brief";
import CaseList from "@/components/sheet/case-list";
import NoteList from "@/components/sheet/note-list";
import { Sheet, TitleBlock, Dimension } from "@/components/sheet/primitives";
import { ArrowRight } from "@/components/sheet/icons";
import {
  SERVICES,
  SERVICE_BLOG_TAGS,
  SERVICE_META,
  SERVICE_BRIEF_TYPE,
  PROJECTS,
  PROJECT_SERVICES,
  INDUSTRIES,
  FEATURED_POSTS,
  getService,
} from "@/lib/site";
import { getFeaturedPosts } from "@/lib/blogs";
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

const TIMELINE: Record<string, string> = {
  branding: "2–4 weeks",
  "web-development": "1–3 weeks for a site · 6–16 for a web app",
  "mobile-apps": "8–16 weeks",
  "seo-analytics": "Fixes in weeks · growth over 3–6 months",
};

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const path = `/services/${service.slug}`;
  const posts = await getFeaturedPosts(FEATURED_POSTS[service.slug] ?? [], SERVICE_BLOG_TAGS[service.slug] ?? [], 5);
  const work = PROJECTS.filter((p) => PROJECT_SERVICES[p.slug]?.includes(service.slug)).slice(0, 3);
  const industries = INDUSTRIES.filter((i) => i.serviceSlugs.includes(service.slug));
  const others = SERVICES.filter((s) => s.slug !== service.slug);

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
        eyebrow={service.title}
        title={service.title}
        highlight="in Malaysia and India"
        intro={service.intro}
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: service.title, path },
        ]}
      />

      <Sheet number={`A-31${service.number.slice(-1)}`} title="Scope" labelledBy="scope-title">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 id="scope-title" className="drawing-title text-[clamp(2rem,4vw,3.25rem)]">
              {service.tagline}
            </h2>
            <div className="mt-8 grid max-w-[65ch] gap-5 text-lg leading-relaxed text-muted-foreground">
              {service.overview.map((para) => (
                <p key={para.slice(0, 24)}>{para}</p>
              ))}
            </div>
            <h3 className="mt-12 font-display text-xl font-bold">What you can expect</h3>
            <ol className="mt-4 border-t-[1.5px] rule-ink">
              {service.outcomes.map((o, i) => (
                <li key={o} className="grid grid-cols-[2rem_1fr] border-b rule-hair py-3">
                  <span aria-hidden className="font-display font-extrabold text-muted-foreground">
                    {i + 1}.
                  </span>
                  <span>{o}</span>
                </li>
              ))}
            </ol>
          </div>
          <aside className="lg:col-span-5" aria-label="Service title block">
            <div className="lg:sticky lg:top-24">
              <Dimension className="mb-3" label={`Typical · ${TIMELINE[service.slug]}`} />
              <TitleBlock
                rows={[
                  { label: "Includes", value: service.capabilities.join(" · ") },
                  { label: "You get", value: service.deliverables.join(" · ") },
                  { label: "You own", value: "All code and design, once delivered and paid" },
                  { label: "Quote", value: "Tailored to your brief, within 24 hours" },
                ]}
              />
            </div>
          </aside>
        </div>
      </Sheet>

      {work.length > 0 && (
        <Sheet number="A-320" title="Work" labelledBy="service-work">
          <div className="flex flex-wrap items-end justify-between gap-6 border-b-[1.5px] rule-ink pb-6">
            <h2 id="service-work" className="drawing-title text-[clamp(2rem,4vw,3.25rem)]">
              {service.title} we have shipped
            </h2>
            <Link href="/work" className="btn btn-line">
              All work
            </Link>
          </div>
          <CaseList projects={work} />
        </Sheet>
      )}

      <Sheet number="A-330" title="Notes" labelledBy="service-notes">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 id="service-notes" className="drawing-title text-[clamp(2rem,4vw,3.25rem)]">
              Questions about {service.title.toLowerCase()}
            </h2>
            <div className="mt-8">
              <NoteList notes={service.faqs} />
            </div>
          </div>
          <aside className="grid content-start gap-12 lg:col-span-5">
            {industries.length > 0 && (
              <nav aria-labelledby="svc-industries">
                <h2 id="svc-industries" className="font-display text-xl font-bold">
                  Industries
                </h2>
                <ul className="mt-4 border-t-[1.5px] rule-ink">
                  {industries.map((ind) => (
                    <li key={ind.slug} className="border-b rule-hair">
                      <Link href={`/industries/${ind.slug}`} className="flex items-center justify-between py-3 font-semibold hover:underline">
                        {ind.name} <ArrowRight />
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            )}
            {posts.length > 0 && (
              <nav aria-labelledby="svc-guides">
                <h2 id="svc-guides" className="font-display text-xl font-bold">
                  Guides
                </h2>
                <ul className="mt-4 border-t-[1.5px] rule-ink">
                  {posts.map((p) => (
                    <li key={p.slug} className="border-b rule-hair">
                      <Link href={`/blogs/${p.slug}`} className="block py-3 font-semibold leading-snug hover:underline">
                        {p.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            )}
            <nav aria-labelledby="svc-others">
              <h2 id="svc-others" className="font-display text-xl font-bold">
                Other services
              </h2>
              <ul className="mt-4 border-t-[1.5px] rule-ink">
                {others.map((o) => (
                  <li key={o.slug} className="border-b rule-hair">
                    <Link href={`/services/${o.slug}`} className="flex items-center justify-between py-3 font-semibold hover:underline">
                      {o.title} <ArrowRight />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>
        </div>
      </Sheet>

      <ClosingBrief
        number="A-399"
        title={`Start a ${service.title.toLowerCase()} brief`}
        body="Five short questions. We reply within 24 hours with a plan, a timeline and a quote for your project."
        from={`service_${service.slug}`}
        type={SERVICE_BRIEF_TYPE[service.slug] ?? null}
      />
    </>
  );
}
