import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import PageHeader from "@/components/page-header";
import RevealCTA from "@/components/reveal-cta";
import Reveal from "@/components/reveal";
import { SERVICES } from "@/lib/site";
import { pageMeta, breadcrumbLd, JsonLd } from "@/lib/seo";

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

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ])}
      />
      <PageHeader
        eyebrow="What we do"
        title="From Ideas to"
        highlight="Impact"
        intro="Four services, one studio. From the first sketch to the final deploy, we design, build, and ship digital products that are fast, reliable, and genuinely enjoyable to use."
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ]}
      />

      <section className="max-w-7xl mx-auto px-6 lg:px-8 pb-32">
        <Reveal className="border-t border-border/40" stagger={0.1}>
          {SERVICES.map((s) => (
            <Link
              key={s.slug}
              href={`/services/${s.slug}`}
              className="group relative grid md:grid-cols-[auto_1fr_auto] items-start gap-x-8 gap-y-4 border-b border-border/40 py-10 md:py-12 outline-none focus-visible:ring-2 focus-visible:ring-[#fcbd1c]/50"
            >
              <span
                aria-hidden="true"
                className="hidden md:block font-display font-[900] leading-none text-5xl lg:text-6xl text-white/[0.07] group-hover:text-[#fcbd1c]/25 transition-colors duration-300 tabular-nums w-20"
              >
                {s.number}
              </span>
              <div className="min-w-0">
                <h2 className="font-display font-[800] text-2xl md:text-4xl tracking-tight transition-transform duration-300 origin-left group-hover:translate-x-2">
                  <span className="md:hidden font-mono text-sm text-[#fcbd1c] mr-3 align-middle">{`{${s.number}}`}</span>
                  {s.title}
                </h2>
                <p className="mt-3 text-muted-foreground leading-relaxed max-w-2xl">{s.excerpt}</p>
                <p className="mt-4 font-mono text-xs uppercase tracking-wider text-muted-foreground/80">
                  {s.deliverables.join("  ·  ")}
                </p>
              </div>
              <span className="hidden md:flex items-center justify-center w-12 h-12 rounded-full border border-border/60 text-muted-foreground transition-all duration-300 group-hover:bg-[#fcbd1c] group-hover:border-[#fcbd1c] group-hover:text-black">
                <ArrowUpRight className="w-5 h-5" strokeWidth={2.5} />
              </span>
            </Link>
          ))}
        </Reveal>
      </section>

      <RevealCTA />
    </>
  );
}
