import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import PageHeader from "@/components/page-header";
import RevealCTA from "@/components/reveal-cta";
import Reveal from "@/components/reveal";
import { PROJECTS } from "@/lib/site";
import { img } from "@/lib/images";
import { pageMeta, breadcrumbLd, JsonLd } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const metadata: Metadata = pageMeta({
  title: "Our Work: Web & App Case Studies",
  description:
    "Case studies from DevIt: clinic and school websites, an edtech platform, a tuition centre operations system and an ESG tool, in Malaysia and India.",
  path: "/work",
  keywords: ["software portfolio", "case studies", "web development projects", "app development work"],
});

export default function WorkPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Work", path: "/work" },
        ])}
      />
      <PageHeader
        eyebrow="Portfolio"
        title="Things We've"
        highlight="Shipped"
        intro="From healthcare platforms to real-time collaboration tools, here's a selection of the work we've designed, built, and shipped for clients around the world."
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Work", path: "/work" },
        ]}
      />

      <section className="max-w-7xl mx-auto px-6 lg:px-8 pb-32">
        <div className="grid md:grid-cols-12 gap-x-8 gap-y-16 md:gap-y-8">
          {PROJECTS.map((p, i) => {
            const wide = i % 2 === 0;
            return (
              <Reveal
                key={p.slug}
                delay={0.05}
                className={cn(
                  wide ? "md:col-span-7" : "md:col-span-5 md:mt-24",
                  "md:last:mb-24"
                )}
              >
                <Link
                  href={`/work/${p.slug}`}
                  className="group block outline-none focus-visible:ring-2 focus-visible:ring-[#fcbd1c]/50 focus-visible:rounded-md"
                  {...(!wide ? { "data-lag": "0.15" } : {})}
                >
                  <div
                    data-skew
                    className={cn(
                      "relative overflow-hidden rounded-md",
                      wide ? "aspect-[16/10]" : "aspect-[4/3]"
                    )}
                  >
                    <Image
                      src={img(p.image)}
                      alt={`${p.title}, ${p.category}`}
                      placeholder="blur"
                      sizes="(min-width: 768px) 55vw, 100vw"
                      className={cn(
                        "w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]",
                        p.imageClassName
                      )}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60 group-hover:opacity-30 transition-opacity duration-500" />
                  </div>
                  <div className="mt-5 flex items-start justify-between gap-6">
                    <div className="min-w-0">
                      <span className="text-xs font-mono text-muted-foreground tracking-wider uppercase">
                        {p.category}
                      </span>
                      <h2 className="font-display font-[800] text-2xl md:text-3xl mt-1.5 tracking-tight group-hover:text-[#fcbd1c] transition-colors duration-300">
                        {p.title}
                      </h2>
                      <p className="mt-2 text-muted-foreground leading-relaxed max-w-lg">
                        {p.description}
                      </p>
                      <p className="mt-3 font-mono text-xs uppercase tracking-wider text-muted-foreground/70">
                        {p.tags.join("  ·  ")}
                      </p>
                    </div>
                    <ArrowUpRight className="shrink-0 mt-1 w-6 h-6 text-muted-foreground transition-all duration-300 group-hover:text-[#fcbd1c] group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </section>

      <RevealCTA />
    </>
  );
}
