"use client";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { gsap, useGSAP, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap";
import { Badge } from "@/components/ui/badge";
import Reveal from "@/components/reveal";
import DrawDivider from "@/components/draw-divider";
import DecodeText from "@/components/decode-text";
import { cn } from "@/lib/utils";
import { PROJECTS } from "@/lib/site";
import { img } from "@/lib/images";

export default function Portfolio() {
  const [activeIndex, setActiveIndex] = useState(0);
  const imageWrap = useRef<HTMLDivElement>(null);
  const desktop = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const node = imageWrap.current?.querySelector("[data-active-image]");
      if (!node || prefersReducedMotion()) return;
      gsap.fromTo(
        node,
        { autoAlpha: 0, scale: 1.04 },
        { autoAlpha: 1, scale: 1, duration: 0.5, ease: "power2.out" }
      );
      // Slow tour of the screenshot inside its frame while this project is
      // active — the page appears to scroll itself.
      const shot = node.querySelector("[data-screenshot]");
      if (shot) {
        gsap.fromTo(
          shot,
          { objectPosition: "50% 0%" },
          {
            objectPosition: "50% 100%",
            duration: 7,
            delay: 0.4,
            ease: "sine.inOut",
            repeat: -1,
            yoyo: true,
            repeatDelay: 0.6,
          }
        );
      }
    },
    { dependencies: [activeIndex], scope: imageWrap }
  );

  // Signature: pin the preview while the list scrolls, and advance the active
  // project from scroll position (hover still overrides). Desktop + motion only.
  useGSAP(
    () => {
      if (prefersReducedMotion() || !desktop.current || !imageWrap.current) return;
      if (window.matchMedia("(pointer: coarse)").matches) return;

      ScrollTrigger.create({
        trigger: desktop.current,
        start: "top 18%",
        end: "bottom 85%",
        pin: imageWrap.current,
        pinSpacing: false,
      });

      const rows = desktop.current.querySelectorAll<HTMLElement>("[data-proj-row]");
      rows.forEach((row, i) => {
        ScrollTrigger.create({
          trigger: row,
          start: "top 55%",
          end: "bottom 55%",
          onToggle: (self) => self.isActive && setActiveIndex(i),
        });
      });
    },
    { scope: desktop }
  );

  const active = PROJECTS[activeIndex];

  return (
    <section id="work" className="relative pt-20 pb-32" data-testid="section-work">
      <DrawDivider />
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <Reveal className="grid lg:grid-cols-[auto_1fr] gap-8 lg:gap-16 items-end mb-20" stagger={0.08}>
          <div>
            <span className="inline-flex items-center gap-3 text-sm font-mono text-muted-foreground tracking-wider uppercase">
              <span className="h-px w-8 bg-[#fcbd1c]" />
              <DecodeText>Portfolio</DecodeText>
            </span>
            <h2 className="font-display font-[800] text-4xl sm:text-5xl md:text-6xl lg:text-7xl mt-4 tracking-[0.01em] leading-[1.05]" data-testid="text-work-title">
              Things We&apos;ve <span className="font-serif italic font-medium text-[#fcbd1c]">Shipped</span>
            </h2>
          </div>
          <p className="text-[16px] lg:text-[18px] text-muted-foreground max-w-sm lg:justify-self-end lg:text-right lg:pb-2">
            Healthcare platforms, collaboration tools, clinic sites. Designed, built, and
            shipped for clients around the world.
          </p>
        </Reveal>

        {/* Desktop: scroll-reactive pinned preview + list */}
        <div ref={desktop} className="hidden lg:flex gap-10 items-stretch min-h-[480px]">
          <Reveal className="flex-[0_0_65%] flex flex-col justify-center" stagger={0.1}>
            {PROJECTS.map((project, i) => {
              const on = activeIndex === i;
              return (
                <div
                  key={project.slug}
                  data-proj-row
                  onMouseEnter={() => setActiveIndex(i)}
                  className="group relative cursor-pointer border-b border-border/30 last:border-b-0 hover:bg-muted/10 transition-colors"
                  data-testid={`card-project-${i}`}
                >
                  <div className="flex items-center justify-start gap-12 py-4 px-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-col items-start gap-1">
                        <h3
                          className={cn(
                            "font-display font-bold text-2xl xl:text-3xl text-foreground tracking-tight origin-left transition-all duration-300",
                            on ? "opacity-100 scale-[1.04]" : "opacity-35 scale-100"
                          )}
                        >
                          <Link href={`/work/${project.slug}`} className="before:absolute before:inset-0 outline-none focus-visible:ring-2 focus-visible:ring-[#fcbd1c]/50 focus-visible:rounded-md">
                            {project.title}
                          </Link>
                        </h3>
                        <span
                          className={cn(
                            "text-xs font-mono text-[#fcbd1c] tracking-wider uppercase transition-opacity duration-300",
                            on ? "opacity-100" : "opacity-0"
                          )}
                        >
                          {project.category}
                        </span>
                      </div>
                      <div
                        className={cn(
                          "grid transition-all duration-300",
                          on ? "grid-rows-[1fr] opacity-100 mt-2" : "grid-rows-[0fr] opacity-0"
                        )}
                      >
                        <div className="overflow-hidden">
                          <p className="text-base text-[#ECECEC] max-w-md">{project.description}</p>
                          <div className="flex flex-wrap gap-2 mt-3">
                            {project.tags.map((tag) => (
                              <Badge
                                key={tag}
                                variant="outline"
                                className="bg-[#fcbd1c]/10 border-[#ffff00]/30 text-[#fcbd1c] text-xs no-default-hover-elevate no-default-active-elevate"
                              >
                                {tag}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                    <div
                      className={cn(
                        "flex items-center justify-center w-12 h-12 rounded-full border border-[#fcbd1c]/60 transition-all duration-300",
                        on ? "opacity-100 bg-[#fcbd1c] text-black" : "opacity-0 bg-[#fcbd1c]/12 text-[#fcbd1c]"
                      )}
                    >
                      <ArrowUpRight className="w-5 h-5" strokeWidth={2.5} />
                    </div>
                  </div>
                </div>
              );
            })}
          </Reveal>

          <div className="flex-[0_0_35%] relative" ref={imageWrap}>
            <div
              key={activeIndex}
              data-active-image
              className="absolute inset-0 flex flex-col rounded-lg overflow-hidden border border-border/60 bg-[#141414] shadow-[0_32px_80px_-24px_rgba(0,0,0,0.9)]"
            >
              {/* Browser chrome — the screenshot reads as a live site, not a flat image */}
              <div className="flex items-center gap-1.5 px-4 h-9 bg-white/[0.04] border-b border-border/50 shrink-0">
                <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                <span className="ml-3 flex-1 h-5 rounded-sm bg-white/[0.05] font-mono text-[10px] text-muted-foreground flex items-center px-2 truncate">
                  {active.category.toLowerCase()}/{active.slug}
                </span>
              </div>
              <div className="relative flex-1 overflow-hidden">
                <Image
                  src={img(active.image)}
                  alt={active.title}
                  placeholder="blur"
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  data-screenshot
                  className={cn(
                    "absolute inset-0 w-full h-full object-cover",
                    active.imageClassName
                  )}
                  style={{ objectPosition: "50% 0%" }}
                  data-testid={`img-project-${activeIndex}`}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Mobile: cards */}
        <div className="lg:hidden flex flex-col gap-6">
          {PROJECTS.map((project, i) => (
            <Reveal key={project.slug} delay={i * 0.05}>
              <div
                className="relative block overflow-hidden rounded-md group"
                data-testid={`card-project-mobile-${i}`}
              >
                <Image
                  src={img(project.image)}
                  alt={project.title}
                  placeholder="blur"
                  sizes="100vw"
                  className={cn(
                    "w-full aspect-video object-cover object-top transition-transform duration-500 group-hover:scale-105",
                    project.imageClassName
                  )}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent pointer-events-none" />
                <div className="absolute bottom-0 left-0 right-0 p-6 pointer-events-none">
                  <span className="text-xs font-mono text-[#fcbd1c] tracking-wider uppercase">{project.category}</span>
                  <div className="font-display font-bold text-2xl text-white mt-1 flex items-center gap-2">
                    <Link href={`/work/${project.slug}`} className="before:absolute before:inset-0 outline-none focus-visible:ring-2 focus-visible:ring-[#fcbd1c]/50 focus-visible:rounded-md">
                      {project.title}
                    </Link>
                    <ArrowUpRight className="w-5 h-5 text-[#fcbd1c]" />
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
