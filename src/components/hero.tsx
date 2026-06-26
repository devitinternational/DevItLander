"use client";
import { ArrowRight, Code2, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import StaggeredCountdown from "@/components/staggered-countdown";
import DotGridBg from "@/components/dot-grid-bg";
import TextRotate from "@/components/ui/text-rotate";

export default function Hero() {
  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden" data-testid="section-hero">
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-[#fcbd1c] rounded-full opacity-[0.04] blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-[#fcbd1c] rounded-full opacity-[0.03] blur-[120px]" />
        <DotGridBg className="absolute inset-0 h-full w-full" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pt-40 md:pt-48 pb-20">
        <div className="flex flex-col items-center text-center">
          

          <h1 className="w-full flex flex-col items-center gap-4" data-testid="text-hero-title">
            {/* Single, descriptive H1 for search engines and screen readers.
                The animated graphic below is purely decorative. */}
            <span className="sr-only">
              Software Without Limits. DevIt is a premium web, mobile app, and software development studio.
            </span>
            <span
              aria-hidden="true"
              className="font-display font-bold uppercase tracking-tight leading-[0.95] text-[#fcbd1c] text-[clamp(2.75rem,11vw,7rem)] flex flex-col items-center"
            >
              <span>Software Without</span>
              <TextRotate
                texts={["Limits", "Boundaries", "Compromise"]}
                rotationInterval={2400}
                staggerFrom="last"
                staggerDuration={0.025}
                mainClassName="bg-[#fcbd1c] text-black rounded-2xl px-[0.35em] py-[0.06em] mt-3 overflow-hidden"
                splitLevelClassName="pb-[0.08em]"
              />
            </span>
          </h1>

          <p
            className="mt-8 text-lg md:text-xl text-[#ECECEC] max-w-2xl leading-relaxed"
            data-testid="text-hero-description"
          >
            Turning ideas into products people actually use.
          </p>

          <p className="mt-4 text-base md:text-lg text-muted-foreground max-w-2xl leading-relaxed">
            DevIt is a premium software development studio crafting branding, web platforms,
            mobile apps, and SEO that help ambitious teams launch faster and grow with confidence.
          </p>

          <div
            className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 w-full max-w-md sm:max-w-none"
          >
            <Button
              size="lg"
              onClick={() => scrollTo("#contact")}
              className="w-full sm:w-auto bg-[#fcbd1c] border-0 text-black font-semibold"
              data-testid="button-hero-start"
            >
              Start a project
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => scrollTo("#work")}
              className="w-full sm:w-auto"
              data-testid="button-hero-work"
            >
              View our work
            </Button>
          </div>

          <div
            className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12"
          >
            {[
              { value: "10", suffix: "+", label: "Projects Delivered" },
              { value: "98", suffix: "%", label: "Client Satisfaction" },
              { value: "1", suffix: "+", label: "Years Experience" },
              { value: "24", suffix: "/7", label: "Support Available" },
            ].map((stat, i) => (
              <div
                key={stat.label}
                className="text-center"
                data-testid={`stat-${i}`}
              >
                <StaggeredCountdown
                  targetNumber={stat.value}
                  suffix={stat.suffix}
                  suffixColor="#fcbd1c"
                  color="#fcbd1c"
                  duration={2}
                  easing="backOut"
                  direction="up"
                  fontSize="clamp(24px, 4vw, 36px)"
                  spacing={4}
                />
                <div className="text-sm text-muted-foreground mt-3 font-body">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div
          className="absolute left-8 top-1/2 hidden xl:flex flex-col items-center gap-3"
        >
          <Code2 className="w-4 h-4 text-muted-foreground/50" />
          <div className="w-px h-20 bg-gradient-to-b from-muted-foreground/30 to-transparent" />
        </div>

        <div
          className="absolute right-8 top-1/2 hidden xl:flex flex-col items-center gap-3"
        >
          <Zap className="w-4 h-4 text-muted-foreground/50" />
          <div className="w-px h-20 bg-gradient-to-b from-muted-foreground/30 to-transparent" />
        </div>
      </div>
    </section>
  );
}
