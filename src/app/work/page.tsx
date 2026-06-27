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
  title: "Our Work — Case Studies & Projects",
  description:
    "Selected projects from DevIt: healthcare platforms, real-time collaboration tools, mobile apps, and more. See what we've designed, built, and shipped.",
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
        title="Things we've"
        highlight="shipped"
        intro="From healthcare platforms to real-time collaboration tools, here's a selection of the work we've designed, built, and shipped for clients around the world."
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Work", path: "/work" },
        ]}
      />

      <section className="max-w-7xl mx-auto px-6 lg:px-8 pb-32">
        <Reveal className="grid md:grid-cols-2 gap-6" stagger={0.1}>
          {PROJECTS.map((p) => (
            <Link
              key={p.slug}
              href={`/work/${p.slug}`}
              className="group relative rounded-2xl overflow-hidden border border-border/50 bg-card/40 hover:border-[#fcbd1c]/40 transition-colors"
            >
              <div data-skew className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={img(p.image)}
                  alt={`${p.title} — ${p.category}`}
                  placeholder="blur"
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className={cn(
                    "w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105",
                    p.imageClassName
                  )}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              </div>
              <div className="p-6 md:p-8">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-xs font-mono text-[#fcbd1c] tracking-wider uppercase">
                    {p.category}
                  </span>
                  <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-[#fcbd1c] transition-colors" />
                </div>
                <h2 className="font-display font-bold text-2xl md:text-3xl mt-3 tracking-tight">
                  {p.title}
                </h2>
                <p className="mt-3 text-[#ECECEC] leading-relaxed">{p.description}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="text-xs font-mono px-2.5 py-1 rounded-md bg-[#fcbd1c]/10 border border-[#fcbd1c]/20 text-[#fcbd1c]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </Reveal>
      </section>

      <RevealCTA />
    </>
  );
}
