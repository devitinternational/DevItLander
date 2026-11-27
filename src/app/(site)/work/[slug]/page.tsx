import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import PageHeader from "@/components/page-header";
import RevealCTA from "@/components/reveal-cta";
import Parallax from "@/components/parallax";
import ClipReveal from "@/components/clip-reveal";
import { PROJECTS, PROJECT_META_DESCRIPTION, getProject } from "@/lib/site";
import { img } from "@/lib/images";
import { SITE } from "@/lib/site";
import { pageMeta, breadcrumbLd, JsonLd } from "@/lib/seo";
import { cn } from "@/lib/utils";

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

function caseStudyLd(project: NonNullable<ReturnType<typeof getProject>>) {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    about: project.category,
    description: project.description,
    url: `${SITE.url}/work/${project.slug}`,
    dateCreated: project.year,
    keywords: project.tags.join(", "),
    creator: { "@type": "Organization", name: SITE.name, url: SITE.url },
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
  const sections = [
    { label: "The Challenge", body: project.challenge },
    { label: "Our Approach", body: project.approach },
    { label: "The Result", body: project.result },
  ];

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
        eyebrow={project.category}
        title={project.title}
        intro={project.description}
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Work", path: "/work" },
          { name: project.title, path },
        ]}
      />

      <section className="max-w-7xl mx-auto px-6 lg:px-8 pb-16">
        <ClipReveal className="relative aspect-[16/9] rounded-2xl overflow-hidden border border-border/50">
          <Parallax className="absolute inset-0">
            <Image
              src={img(project.image)}
              alt={`${project.title}, ${project.category}`}
              placeholder="blur"
              sizes="(min-width: 1280px) 1280px, 100vw"
              className={cn("w-full h-full object-cover object-top", project.imageClassName)}
              priority
            />
          </Parallax>
        </ClipReveal>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <span className="text-sm text-muted-foreground">
            <span className="text-brand-text font-mono">Year</span> · {project.year}
          </span>
          <div className="flex flex-wrap gap-2">
            {project.tags.map((t) => (
              <span
                key={t}
                className="text-xs font-mono px-2.5 py-1 rounded-md bg-brand/10 border border-brand/20 text-brand-text"
              >
                {t}
              </span>
            ))}
          </div>
          {project.link && (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm text-brand-text hover:underline underline-offset-4 ml-auto"
            >
              Visit live site
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-6 lg:px-8 pb-24 space-y-16 md:space-y-24">
        {sections.map((s, i) => (
          <div key={s.label} className="grid md:grid-cols-[220px_1fr] gap-6 md:gap-12">
            <div className="md:sticky md:top-32 md:self-start">
              <span aria-hidden="true" className="font-mono text-xs text-brand-text/60">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h2 className="font-display font-bold text-2xl md:text-3xl tracking-tight mt-2">
                <span className="text-brand-text">{s.label}</span>
              </h2>
            </div>
            <p className="text-lg text-foreground/80 leading-relaxed md:pt-1">{s.body}</p>
          </div>
        ))}
      </section>

      <section className="max-w-7xl mx-auto px-6 lg:px-8 pb-8">
        <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-sm text-muted-foreground">
          <span>More work:</span>
          {PROJECTS.filter((p) => p.slug !== project.slug).map((p) => (
            <Link
              key={p.slug}
              href={`/work/${p.slug}`}
              className="inline-flex items-center gap-1 text-brand-text hover:underline underline-offset-4"
            >
              {p.title}
              <ArrowUpRight className="w-3 h-3" />
            </Link>
          ))}
        </div>
      </section>

      <RevealCTA title="Want results like these?" highlight="Let's build it." />
    </>
  );
}
