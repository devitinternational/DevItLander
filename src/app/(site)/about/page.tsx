import type { Metadata } from "next";
import PageHeader from "@/components/page-header";
import Process from "@/components/process";
import RevealCTA from "@/components/reveal-cta";
import Reveal from "@/components/reveal";
import StaggeredCountdown from "@/components/staggered-countdown";
import { STATS, SITE } from "@/lib/site";
import { pageMeta, breadcrumbLd, JsonLd } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "About DevIt — Software Studio in Malaysia",
  description:
    "DevIt is an international software development studio based in Malaysia, partnering with startups and established brands worldwide on branding, web, mobile, and SEO.",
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
    title: "Craft over shortcuts",
    body: "We write clean, maintainable code and design with intent. No throwaway work, no technical debt handed to you on day one.",
  },
  {
    title: "Clarity at every step",
    body: "You always know what's happening and what comes next. Detailed timelines, sign-offs, and honest communication throughout.",
  },
  {
    title: "Built to last",
    body: "We build products that scale and stay maintainable, and we stick around after launch to keep them growing.",
  },
  {
    title: "Outcomes, not output",
    body: "Shipping isn't the goal — results are. We measure success by what your product actually does for real users.",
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
        title="A studio built on"
        highlight="hustle & mastery"
        intro={`${SITE.legalName} is an international software development studio based in Malaysia, partnering with startups and established brands worldwide. We turn ambitious ideas into polished digital products that real people use every day.`}
        crumbs={[
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ]}
      />

      <section className="max-w-7xl mx-auto px-6 lg:px-8 pb-24">
        <Reveal className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12" stagger={0.08}>
          {STATS.map((s) => (
            <div key={s.label} className="text-center">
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
              <div className="text-sm text-muted-foreground mt-2">{s.label}</div>
            </div>
          ))}
        </Reveal>
      </section>

      <section className="max-w-7xl mx-auto px-6 lg:px-8 pb-24">
        <h2 className="font-display font-bold text-3xl md:text-5xl tracking-tighter text-center mb-16">
          What we <span className="text-[#fcbd1c]">stand for</span>
        </h2>
        <Reveal className="grid md:grid-cols-2 gap-6" stagger={0.1}>
          {values.map((v) => (
            <div
              key={v.title}
              className="group relative h-full overflow-hidden rounded-2xl border border-border/50 bg-card/40 p-8 md:p-10 transition-[transform,border-color] duration-300 hover:-translate-y-1.5 hover:border-[#fcbd1c]/50"
            >
              <span
                aria-hidden="true"
                className="absolute left-0 top-0 h-px w-full origin-left scale-x-0 bg-[#fcbd1c] transition-transform duration-500 ease-out group-hover:scale-x-100"
              />
              <h3 className="font-display font-bold text-xl md:text-2xl tracking-tight">
                {v.title}
              </h3>
              <p className="mt-4 text-[#ECECEC] leading-relaxed">{v.body}</p>
            </div>
          ))}
        </Reveal>
      </section>

      <Process />

      <RevealCTA />
    </>
  );
}
