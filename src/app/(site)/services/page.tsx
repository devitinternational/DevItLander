import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/page-header";
import ClosingBrief from "@/components/closing-brief";
import { Sheet, Balloon, TitleBlock } from "@/components/sheet/primitives";
import { ArrowRight } from "@/components/sheet/icons";
import { INDUSTRIES, SERVICES } from "@/lib/site";
import { pageMeta, breadcrumbLd, JsonLd } from "@/lib/seo";
import { collectionLd } from "@/lib/collection-ld";

export const metadata: Metadata = pageMeta({
  title: "Web, App, Branding & SEO Services",
  description:
    "Branding, web development, mobile apps and SEO from one studio, for businesses in Malaysia and India. See what each service includes and how long it takes.",
  path: "/services",
  keywords: [
    "software development services",
    "web development",
    "mobile app development",
    "branding agency",
    "SEO services",
  ],
});

const TIMELINE: Record<string, string> = {
  branding: "2–4 weeks",
  "web-development": "1–3 weeks for a site · 6–16 for a web app",
  "mobile-apps": "8–16 weeks",
  "seo-analytics": "Fixes in weeks · growth over 3–6 months",
};

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
          ]),
          collectionLd({
            path: "/services",
            name: "DevIt International services",
            items: SERVICES.map((s) => ({ name: s.title, path: `/services/${s.slug}` })),
          }),
        ]}
      />

      <PageHeader
        eyebrow="Services"
        title="Brand, web, apps and search, from"
        highlight="one team"
        intro="Four services drawn up and built by the same people, for businesses in Malaysia and India. Each one can run on its own or as part of a bigger project."
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ]}
      />

      <Sheet number="A-301" title="Services" labelledBy="services-list">
        <h2 id="services-list" className="sr-only">
          Our services
        </h2>
        <ol>
          {SERVICES.map((s, i) => (
            <li key={s.slug} className="grid gap-8 border-b rule-hair py-12 first:pt-0 last:border-b-0 last:pb-0 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-7">
                <h3 className="drawing-title flex items-center gap-3 text-3xl md:text-5xl">
                  <Balloon n={i + 1} className="size-8 text-sm" />
                  <Link href={`/services/${s.slug}`} className="hover:underline">
                    {s.title}
                  </Link>
                </h3>
                <p className="mt-5 max-w-2xl text-lg leading-relaxed">{s.tagline}</p>
                <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">{s.intro}</p>
                <Link href={`/services/${s.slug}`} className="btn btn-ink mt-8">
                  {s.title} in detail <ArrowRight />
                </Link>
              </div>
              <div className="lg:col-span-5">
                <TitleBlock
                  rows={[
                    { label: "Includes", value: s.capabilities.join(" · ") },
                    { label: "You get", value: s.deliverables.join(" · ") },
                    { label: "Typical", value: TIMELINE[s.slug] },
                  ]}
                />
              </div>
            </li>
          ))}
        </ol>
      </Sheet>

      <Sheet number="A-302" title="Industries" labelledBy="industries-title">
        <div className="grid gap-10 lg:grid-cols-12">
          <h2 id="industries-title" className="drawing-title text-[clamp(2rem,4vw,3.25rem)] lg:col-span-4">
            Built for these businesses
          </h2>
          <ul className="border-t-[1.5px] rule-ink lg:col-span-8">
            {INDUSTRIES.map((ind) => (
              <li key={ind.slug} className="border-b rule-hair">
                <Link href={`/industries/${ind.slug}`} className="group grid gap-1 py-5 sm:grid-cols-[1fr_auto] sm:items-baseline">
                  <span className="font-display text-xl font-bold group-hover:underline">{ind.name}</span>
                  <span className="text-sm text-muted-foreground">{ind.intro.split(". ")[0]}.</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Sheet>

      <ClosingBrief
        number="A-399"
        title="Not sure which service you need?"
        body="Describe the problem in the brief. We reply within 24 hours with the mix that fits, a timeline and a quote."
        from="services_hub"
      />
    </>
  );
}
