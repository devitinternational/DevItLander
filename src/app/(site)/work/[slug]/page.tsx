import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import PageHeader from "@/components/page-header";
import ClosingBrief from "@/components/closing-brief";
import NoteList from "@/components/sheet/note-list";
import { Sheet, TitleBlock, Dimension, BrowserFrame, PhoneFrame, Stamp } from "@/components/sheet/primitives";
import { ArrowRight, ArrowUpRight } from "@/components/sheet/icons";
import {
  PROJECTS,
  PROJECT_META_DESCRIPTION,
  PROJECT_SERVICES,
  PROJECT_INDUSTRY,
  SERVICES,
  TESTIMONIALS,
  getIndustry,
  getProject,
  SITE,
} from "@/lib/site";
import { img } from "@/lib/images";
import { pageMeta, breadcrumbLd, JsonLd, ORG_ID } from "@/lib/seo";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return pageMeta({
    title: `${project.title}: ${project.category} Case Study`,
    description: PROJECT_META_DESCRIPTION[project.slug] ?? project.description,
    path: `/work/${project.slug}`,
    keywords: [project.title, project.category, ...project.tags],
  });
}

/** Case study as an Article about the live product, by the DevIt organisation. */
function caseStudyLd(project: NonNullable<ReturnType<typeof getProject>>) {
  const url = `${SITE.url}/work/${project.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${url}#article`,
    headline: `${project.title}: ${project.category} case study`,
    description: PROJECT_META_DESCRIPTION[project.slug] ?? project.description,
    url,
    dateCreated: project.year,
    author: { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
    keywords: project.tags.join(", "),
    about: {
      "@type": project.owner === "product" ? "SoftwareApplication" : "WebSite",
      name: project.title,
      ...(project.link ? { url: project.link } : {}),
      ...(project.owner === "product" ? { applicationCategory: "BusinessApplication", operatingSystem: "Web" } : {}),
    },
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const path = `/work/${project.slug}`;
  const domain = (project.link ?? "").replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
  const services = SERVICES.filter((s) => PROJECT_SERVICES[project.slug]?.includes(s.slug));
  const industry = PROJECT_INDUSTRY[project.slug] ? getIndustry(PROJECT_INDUSTRY[project.slug]) : undefined;
  const quote = TESTIMONIALS.find((t) => t.approved && t.projectSlug === project.slug);
  const idx = PROJECTS.findIndex((p) => p.slug === project.slug);
  const next = PROJECTS[(idx + 1) % PROJECTS.length];

  return (
    <>
      <JsonLd
        data={[
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Work", path: "/work" },
            { name: project.title, path },
          ]),
          caseStudyLd(project),
        ]}
      />

      <PageHeader
        eyebrow={project.owner === "product" ? "Our product" : "Client project"}
        title={`${project.title},`}
        highlight={project.category.toLowerCase()}
        intro={project.description}
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Work", path: "/work" },
          { name: project.title, path },
        ]}
      />

      <Sheet number={`A-21${idx + 1}`} title={project.title} labelledBy="case-drawing">
        <h2 id="case-drawing" className="sr-only">
          The live site
        </h2>
        <div className="grid gap-12 lg:grid-cols-12">
          <figure className="relative lg:col-span-8">
            <Dimension
              className="mb-3"
              label={project.measured ? `Home page · ${project.measured.kb} KB · layout shift ${project.measured.cls}` : "Home page · not yet measured"}
            />
            <BrowserFrame
              src={img(project.shots?.desktop ?? project.image)}
              alt={`${project.title} website, home page`}
              url={domain}
              priority
              sizes="(min-width: 1024px) 60vw, 92vw"
            />
            {project.shots?.mobile && (
              <div className="absolute -bottom-8 -right-3 w-[20%] min-w-[5.5rem]">
                <PhoneFrame src={img(project.shots.mobile)} alt={`${project.title} on a phone`} />
              </div>
            )}
            <figcaption className="annot mt-4 text-[10px] text-muted-foreground">
              Captured from the live site, 27 Nov 2026
            </figcaption>
          </figure>

          <aside className="lg:col-span-4" aria-label="Project title block">
            <div className="flex justify-end">
              <Stamp sub={project.year}>{project.owner === "product" ? "Our product" : "As built"}</Stamp>
            </div>
            <TitleBlock
              className="mt-6"
              rows={[
                { label: "Type", value: project.category },
                { label: "Location", value: project.location },
                { label: "Built for", value: project.owner === "product" ? "DevIt (our own product)" : "Client project" },
                { label: "Stack", value: project.tags.join(" · ") },
                {
                  label: "Services",
                  value: services.length
                    ? services.map((s, i) => (
                        <span key={s.slug}>
                          {i > 0 && " · "}
                          <Link href={`/services/${s.slug}`} className="underline underline-offset-4">
                            {s.title}
                          </Link>
                        </span>
                      ))
                    : "—",
                },
                ...(industry
                  ? [
                      {
                        label: "Industry",
                        value: (
                          <Link href={`/industries/${industry.slug}`} className="underline underline-offset-4">
                            {industry.name}
                          </Link>
                        ),
                      },
                    ]
                  : []),
                { label: "Live", value: project.year },
              ]}
            />
            {project.link && (
              <a href={project.link} target="_blank" rel="noopener noreferrer" className="btn btn-line mt-6">
                Visit {domain} <ArrowUpRight />
              </a>
            )}
          </aside>
        </div>
      </Sheet>

      <Sheet number={`A-22${idx + 1}`} title="Notes" labelledBy="case-notes">
        <div className="grid gap-12 lg:grid-cols-12">
          <h2 id="case-notes" className="drawing-title text-[clamp(2rem,4vw,3.25rem)] lg:col-span-4">
            How it was built
          </h2>
          <div className="lg:col-span-8">
            <NoteList
              notes={[
                { question: "The problem", answer: project.challenge },
                { question: "What we built", answer: project.approach },
                { question: "Where it stands", answer: project.result },
              ]}
            />
            {quote && (
              <figure className="mt-12 border-l-[1.5px] rule-ink pl-6">
                <blockquote className="text-xl leading-relaxed">“{quote.quote}”</blockquote>
                <figcaption className="mt-4 text-sm">
                  <span className="font-semibold">{quote.name}</span>
                  <span className="text-muted-foreground">
                    {" "}
                    · {quote.role}, {quote.company}
                  </span>
                </figcaption>
              </figure>
            )}
            <Link
              href={`/work/${next.slug}`}
              className="group mt-12 flex items-center justify-between border-y-[1.5px] rule-ink py-5"
            >
              <span>
                <span className="annot block text-[10px] text-muted-foreground">Next sheet</span>
                <span className="font-display text-2xl font-bold group-hover:underline">{next.title}</span>
              </span>
              <ArrowRight className="size-5" />
            </Link>
          </div>
        </div>
      </Sheet>

      <ClosingBrief
        number="A-299"
        title="Building something like this?"
        body="Send the brief. We reply within 24 hours with a plan, a timeline and a quote."
        from={`case_${project.slug}`}
        type={project.owner === "product" ? "web-app" : "website"}
      />
    </>
  );
}
