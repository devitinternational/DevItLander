import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import PageHeader from "@/components/page-header";
import ClosingBrief from "@/components/closing-brief";
import CaseList from "@/components/sheet/case-list";
import NoteList from "@/components/sheet/note-list";
import BriefButton from "@/components/brief/brief-button";
import { Sheet, TitleBlock, Balloon } from "@/components/sheet/primitives";
import { ArrowRight } from "@/components/sheet/icons";
import { INDUSTRIES, PROJECTS, SERVICES, FEATURED_POSTS, getIndustry } from "@/lib/site";
import { getFeaturedPosts } from "@/lib/blogs";
import { pageMeta, breadcrumbLd, faqLd, serviceLd, JsonLd } from "@/lib/seo";

export function generateStaticParams() {
  return INDUSTRIES.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const ind = getIndustry(slug);
  if (!ind) return {};
  return pageMeta({
    title: ind.metaTitle,
    description: ind.metaDescription,
    path: `/industries/${ind.slug}`,
    keywords: [ind.name, `${ind.name} Malaysia`, `${ind.name} India`],
  });
}

const TIMELINE: Record<string, string> = {
  website: "1–3 weeks for a website",
  "web-app": "6–16 weeks for a web app",
};

export default async function IndustryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const ind = getIndustry(slug);
  if (!ind) notFound();

  const path = `/industries/${ind.slug}`;
  const cases = PROJECTS.filter((p) => ind.caseSlugs.includes(p.slug));
  const services = SERVICES.filter((s) => ind.serviceSlugs.includes(s.slug));
  const posts = await getFeaturedPosts(FEATURED_POSTS[ind.slug] ?? [], ind.blogTags, 4);
  const others = INDUSTRIES.filter((i) => i.slug !== ind.slug);

  return (
    <>
      <JsonLd
        data={[
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Industries", path: "/industries" },
            { name: ind.name, path },
          ]),
          serviceLd({ name: ind.metaTitle, description: ind.metaDescription, path }),
          faqLd(ind.faqs),
        ]}
      />

      <PageHeader
        eyebrow={ind.name}
        title={ind.title}
        highlight={ind.highlight}
        intro={ind.intro}
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Industries", path: "/industries" },
          { name: ind.name, path },
        ]}
      />

      <Sheet number="A-910" title="Scope" labelledBy="ind-builds">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 id="ind-builds" className="drawing-title text-[clamp(2rem,4vw,3.25rem)]">
              What we build for {ind.name.toLowerCase()}
            </h2>
            <ol className="mt-8 border-t-[1.5px] rule-ink">
              {ind.builds.map((b, i) => (
                <li key={b} className="grid grid-cols-[2.5rem_1fr] items-start border-b rule-hair py-4">
                  <Balloon n={i + 1} />
                  <span className="text-lg leading-snug">{b}</span>
                </li>
              ))}
            </ol>
          </div>
          <aside className="lg:col-span-5" aria-label="Industry title block">
            <div className="lg:sticky lg:top-24">
              <TitleBlock
                rows={[
                  {
                    label: "Services",
                    value: services.map((s, i) => (
                      <span key={s.slug}>
                        {i > 0 && " · "}
                        <Link href={`/services/${s.slug}`} className="underline underline-offset-4">
                          {s.title}
                        </Link>
                      </span>
                    )),
                  },
                  {
                    label: "Proof",
                    value: cases.map((c, i) => (
                      <span key={c.slug}>
                        {i > 0 && " · "}
                        <Link href={`/work/${c.slug}`} className="underline underline-offset-4">
                          {c.title}
                        </Link>
                      </span>
                    )),
                  },
                  { label: "Typical", value: TIMELINE[ind.briefType] ?? "Scoped with the quote" },
                  { label: "Quote", value: "Tailored to your brief, within 24 hours" },
                ]}
              >
                <div className="border-t-[1.5px] rule-ink p-4">
                  <BriefButton from={`industry_${ind.slug}`} type={ind.briefType} variant="trace" className="w-full" />
                </div>
              </TitleBlock>
            </div>
          </aside>
        </div>
      </Sheet>

      <Sheet number="A-920" title="Work" labelledBy="ind-work">
        <h2 id="ind-work" className="drawing-title border-b-[1.5px] rule-ink pb-6 text-[clamp(2rem,4vw,3.25rem)]">
          Built and live
        </h2>
        <CaseList projects={cases} />
      </Sheet>

      <Sheet number="A-930" title="Notes" labelledBy="ind-notes">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 id="ind-notes" className="drawing-title text-[clamp(2rem,4vw,3.25rem)]">
              Questions we get asked
            </h2>
            <div className="mt-8">
              <NoteList notes={ind.faqs} />
            </div>
          </div>
          <aside className="grid content-start gap-12 lg:col-span-5">
            {posts.length > 0 && (
              <nav aria-labelledby="ind-guides">
                <h2 id="ind-guides" className="font-display text-xl font-bold">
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
            <nav aria-labelledby="ind-others">
              <h2 id="ind-others" className="font-display text-xl font-bold">
                Other industries
              </h2>
              <ul className="mt-4 border-t-[1.5px] rule-ink">
                {others.map((o) => (
                  <li key={o.slug} className="border-b rule-hair">
                    <Link href={`/industries/${o.slug}`} className="flex items-center justify-between py-3 font-semibold hover:underline">
                      {o.name} <ArrowRight />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>
        </div>
      </Sheet>

      <ClosingBrief
        number="A-999"
        title={`Start a brief for your ${ind.slug === "clinics" ? "clinic" : ind.slug === "schools" ? "school" : "centre"}`}
        body="Five short questions. We reply within 24 hours with a plan, a timeline and a quote."
        from={`industry_close_${ind.slug}`}
        type={ind.briefType}
      />
    </>
  );
}
