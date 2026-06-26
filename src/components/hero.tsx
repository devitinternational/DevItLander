"use client";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { Button } from "@/components/ui/button";
import StaggeredCountdown from "@/components/staggered-countdown";
import ShaderHeroBg from "@/components/shader-hero-bg";
import TextRotate from "@/components/ui/text-rotate";

const STATS = [
  { value: "10", suffix: "+", label: "Projects Delivered" },
  { value: "98", suffix: "%", label: "Client Satisfaction" },
  { value: "1", suffix: "+", label: "Years Experience" },
  { value: "24", suffix: "/7", label: "Support Available" },
];

export default function Hero() {
  const root = useRef<HTMLDivElement>(null);

  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  // Editorial intro — lines settle up with a weighted ease. TextRotate handles
  // the rotating word; we only stagger the surrounding blocks in.
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.from("[data-hero-rise]", {
        yPercent: 120,
        opacity: 0,
        duration: 1,
        ease: "expo.out",
        stagger: 0.08,
        delay: 0.1,
      });
      gsap.from("[data-hero-fade]", {
        opacity: 0,
        y: 18,
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.1,
        delay: 0.6,
      });
    },
    { scope: root }
  );

  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background"
      data-testid="section-hero"
    >
      {/* Signature shader (WebGL) with CSS/reduced-motion fallback baked in. */}
      <ShaderHeroBg />
      {/* Legibility scrim under the headline. */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-transparent to-background pointer-events-none" />

      <div
        ref={root}
        className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-8 pt-40 md:pt-48 pb-20"
      >
        <div className="flex flex-col items-center text-center">
          {/* Eyebrow — mono, the new "label" voice */}
          <div className="overflow-hidden" data-hero-fade>
            <span className="inline-flex items-center gap-2 font-mono text-xs md:text-sm uppercase tracking-[0.25em] text-[#fcbd1c]">
              <span className="h-px w-8 bg-[#fcbd1c]/60" />
              Premium software studio — Malaysia
              <span className="h-px w-8 bg-[#fcbd1c]/60" />
            </span>
          </div>

          <h1 className="mt-8 w-full flex flex-col items-center" data-testid="text-hero-title">
            <span className="sr-only">
              Software Without Limits. DevIt is a premium web, mobile app, and software
              development studio.
            </span>
            <span
              aria-hidden="true"
              className="font-display uppercase leading-[1.06] tracking-[0.01em] text-[#fcbd1c] text-[clamp(3rem,12vw,8.5rem)] flex flex-col items-center"
            >
              <span className="block overflow-hidden">
                <span className="block font-[800]" data-hero-rise>
                  Software
                </span>
              </span>
              <span className="block overflow-hidden">
                <span className="block font-[800]" data-hero-rise>
                  Without
                </span>
              </span>
              <span className="block font-[900]">
                <TextRotate
                  texts={["Limits", "Boundaries", "Compromise"]}
                  rotationInterval={3600}
                  staggerFrom="last"
                  staggerDuration={0.025}
                  splitLevelClassName="pb-[0.08em]"
                />
              </span>
            </span>
          </h1>

          {/* Serif italic lede — the editorial accent voice */}
          <p
            className="mt-10 font-serif italic text-2xl md:text-3xl lg:text-4xl text-foreground/90 max-w-3xl leading-snug"
            data-hero-fade
            data-testid="text-hero-description"
          >
            Turning ideas into products people actually use.
          </p>

          <p
            className="mt-6 text-base md:text-lg text-muted-foreground max-w-2xl leading-relaxed"
            data-hero-fade
          >
            A premium development studio crafting branding, web platforms, mobile apps, and
            SEO that help ambitious teams launch faster and grow with confidence.
          </p>

          <div
            className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4 w-full max-w-md sm:max-w-none"
            data-hero-fade
          >
            <Button
              size="lg"
              data-magnetic
              onClick={() => scrollTo("#contact")}
              className="w-full sm:w-auto bg-[#fcbd1c] border-0 text-black font-semibold text-base px-8"
              data-testid="button-hero-start"
            >
              Start a project
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              data-magnetic
              onClick={() => scrollTo("#work")}
              className="w-full sm:w-auto text-base px-8"
              data-testid="button-hero-work"
            >
              View our work
            </Button>
          </div>

          <div
            className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 w-full max-w-4xl"
            data-hero-fade
          >
            {STATS.map((stat, i) => (
              <div key={stat.label} className="text-center" data-testid={`stat-${i}`}>
                <StaggeredCountdown
                  targetNumber={stat.value}
                  suffix={stat.suffix}
                  suffixColor="#fcbd1c"
                  color="#fcbd1c"
                  duration={2}
                  easing="backOut"
                  direction="up"
                  fontSize="clamp(28px, 4vw, 40px)"
                  spacing={4}
                />
                <div className="text-xs md:text-sm text-muted-foreground mt-3 font-mono uppercase tracking-wider">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
