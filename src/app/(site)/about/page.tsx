import type { Metadata } from "next";
import PageHeader from "@/components/page-header";
import Process from "@/components/process";
import RevealCTA from "@/components/reveal-cta";
import Reveal from "@/components/reveal";
import StaggeredCountdown from "@/components/staggered-countdown";
import { STATS, SITE } from "@/lib/site";
import { pageMeta, breadcrumbLd, JsonLd } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "About Us: Software Studio in Malaysia",
  description:
    "DevIt is a software studio based in Malaysia, building websites, apps and brands for clients in Malaysia, India and beyond. How we work and what we value.",
  path: "/about",
  keywords: [
    "about DevIt International",
    "software studio Malaysia",
    "software development agency Malaysia",
    "web development company India",
    "DevIt International",
    "digital product studio",
    "remote software agency",
    "startup development partner",
  ],
});

const values = [
  {
    title: "Craft Over Shortcuts",
    body: "We write clean, maintainable code and design with intent. No throwaway work, no technical debt handed to you on day one.",
  },
  {
    title: "Clarity At Every Step",
    body: "You always know what's happening and what comes next. Detailed timelines, sign-offs, and honest communication throughout.",
  },
  {
    title: "Built To Last",
    body: "We build products that scale and stay maintainable, and we stick around after launch to keep them growing.",
  },
  {
    title: "Outcomes, Not Output",
    body: "Shipping isn't the goal, results are. We measure success by what your product actually does for real users.",
  },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />

      <PageHeader
        eyebrow="Who we are"
        title="A Studio Built On"
        highlight="Hustle & Mastery"
        intro={`${SITE.legalName} is an international software development studio based in Malaysia, partnering with startups and established brands worldwide. We turn ambitious ideas into polished digital products that real people use every day.`}
        crumbs={[
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ]}
      />

      <section className="max-w-7xl mx-auto px-6 lg:px-8 pb-24">
        <Reveal
          className="grid grid-cols-2 lg:grid-cols-4 gap-y-10 border-t border-border/40 pt-10"
          stagger={0.08}
        >
          {STATS.map((s) => (
            <div key={s.label} className="border-l border-border/40 pl-5 lg:pl-6">
              <StaggeredCountdown
                targetNumber={s.value}
                suffix={s.suffix}
                suffixColor="#fcbd1c"
                color="#fcbd1c"
                duration={2}
                easing="backOut"
                direction="up"
                fontSize="clamp(36px, 5vw, 48px)"
                spacing={4}
              />
              <div className="text-xs font-mono uppercase tracking-wider text-muted-foreground mt-3 max-w-[16ch]">
                {s.label}
              </div>
            </div>
          ))}
        </Reveal>
      </section>

      <section className="max-w-7xl mx-auto px-6 lg:px-8 pb-24">
        <Reveal className="grid lg:grid-cols-[1fr_auto] gap-8 lg:gap-16 items-end mb-14" stagger={0.08}>
          <div>
            <span className="inline-flex items-center gap-3 text-sm font-mono text-muted-foreground tracking-wider uppercase">
              <span className="h-px w-8 bg-[#fcbd1c]" />
              Principles
            </span>
            <h2 className="font-display font-[800] text-3xl md:text-5xl mt-4 tracking-[0.01em] leading-[1.05]">
              What We <span className="font-serif italic font-medium text-[#fcbd1c]">Stand For</span>
            </h2>
          </div>
          <p className="text-base lg:text-lg text-muted-foreground max-w-sm lg:text-right lg:pb-2">
            Four principles behind every engagement, and how we work when nobody is watching.
          </p>
        </Reveal>
        <Reveal className="grid md:grid-cols-2 gap-x-16" stagger={0.1}>
          {values.map((v, i) => (
            <div key={v.title} className="group border-t border-border/40 py-8 md:py-10">
              <div className="flex items-baseline gap-5">
                <span
                  aria-hidden="true"
                  className="font-mono text-sm text-[#fcbd1c]/50 group-hover:text-[#fcbd1c] transition-colors tabular-nums"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display font-[800] text-xl md:text-2xl tracking-tight">
                  {v.title}
                </h3>
              </div>
              <p className="mt-4 pl-10 text-muted-foreground leading-relaxed max-w-md">
                {v.body}
              </p>
            </div>
          ))}
        </Reveal>
      </section>

      <Process />

      <RevealCTA />
    </>
  );
}
