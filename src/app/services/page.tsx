import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import PageHeader from "@/components/page-header";
import RevealCTA from "@/components/reveal-cta";
import Reveal from "@/components/reveal";
import { SERVICES } from "@/lib/site";
import { pageMeta, breadcrumbLd, JsonLd } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Services — Branding, Web, Mobile Apps & SEO",
  description:
    "DevIt's services: branding & marketing, web development, mobile apps, and SEO & analytics. One studio that designs, builds, and ships digital products end to end.",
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
        title="From ideas to"
        highlight="impact"
        intro="Four services, one studio, zero compromises. From the first sketch to the final deploy, we design, build, and ship digital products that are fast, reliable, and genuinely enjoyable to use."
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ]}
      />

      <section className="max-w-7xl mx-auto px-6 lg:px-8 pb-32">
        <Reveal className="grid md:grid-cols-2 gap-6" stagger={0.1}>
          {SERVICES.map((s) => (
            <Link
              key={s.slug}
              href={`/services/${s.slug}`}
              className="group relative flex flex-col h-full overflow-hidden rounded-2xl border border-border/50 bg-card/40 p-8 md:p-10 transition-[transform,border-color] duration-300 hover:-translate-y-1.5 hover:border-[#fcbd1c]/50"
            >
              <span
                aria-hidden="true"
                className="absolute left-0 top-0 h-px w-full origin-left scale-x-0 bg-[#fcbd1c] transition-transform duration-500 ease-out group-hover:scale-x-100"
              />
              <div className="flex items-start justify-between gap-4">
                <span className="font-mono text-sm text-[#fcbd1c] tracking-wider">{`{${s.number}}`}</span>
                <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-[#fcbd1c] transition-colors" />
              </div>
              <h2 className="font-display font-bold text-2xl md:text-3xl mt-6 tracking-tight">
                {s.title}
              </h2>
              <p className="mt-4 text-[#ECECEC] leading-relaxed">{s.excerpt}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {s.deliverables.map((d) => (
                  <span
                    key={d}
                    className="text-xs font-mono px-2.5 py-1 rounded-md bg-[#fcbd1c]/10 border border-[#fcbd1c]/20 text-[#fcbd1c]"
                  >
                    {d}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </Reveal>
      </section>

      <RevealCTA />
    </>
  );
}
