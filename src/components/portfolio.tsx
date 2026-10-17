"use client";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { gsap, useGSAP, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap";
import { Badge } from "@/components/ui/badge";
import Reveal from "@/components/reveal";
import DrawDivider from "@/components/draw-divider";
import DecodeText from "@/components/decode-text";
import { cn } from "@/lib/utils";
import { PROJECTS } from "@/lib/site";
import { img } from "@/lib/images";

const host = (url?: string) => (url ? new URL(url).host.replace(/^www\./, "") : "");

export default function Portfolio() {
  const [activeIndex, setActiveIndex] = useState(0);
  const imageWrap = useRef<HTMLDivElement>(null);
  const desktop = useRef<HTMLDivElement>(null);

  // Crossfade the screenshot when the active project changes. The frame stays
  // put; only the image inside it swaps.
  useGSAP(
    () => {
      const node = imageWrap.current?.querySelector("[data-active-image]");
      if (!node || prefersReducedMotion()) return;
      gsap.fromTo(
        node,
        { autoAlpha: 0, scale: 1.03 },
        { autoAlpha: 1, scale: 1, duration: 0.5, ease: "power2.out" }
      );
    },
    { dependencies: [activeIndex], scope: imageWrap }
  );

  // Signature: pin the preview while the list scrolls, and advance the active
  // project from scroll position (hover still overrides). Desktop + motion only.
  useGSAP(
    () => {
      if (prefersReducedMotion() || !desktop.current || !imageWrap.current) return;
      if (window.matchMedia("(pointer: coarse)").matches) return;

      const list = desktop.current;
      const preview = imageWrap.current;
      ScrollTrigger.create({
        trigger: list,
        start: "top 18%",
        end: () => "+=" + Math.max(0, list.offsetHeight - preview.offsetHeight),
        pin: preview,
        pinSpacing: false,
        invalidateOnRefresh: true,
      });

      const rows = list.querySelectorAll<HTMLElement>("[data-proj-row]");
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
              <DecodeText>Portfolio</DecodeText>
            </span>
            <h2 className="font-display font-[800] text-4xl sm:text-5xl md:text-6xl lg:text-7xl mt-4 tracking-[0.01em] leading-[1.05]" data-testid="text-work-title">
              Things We&apos;ve <span className="text-[#fcbd1c]">Shipped</span>
            </h2>
          </div>
          <p className="text-[16px] lg:text-[18px] text-muted-foreground max-w-sm lg:justify-self-end lg:text-right lg:pb-2">
            Our own products, plus clinic and school sites for clients. Designed, built,
            and shipped for teams in Malaysia and India.
          </p>
        </Reveal>

        {/* Desktop: scroll-reactive pinned preview + list */}
        <div ref={desktop} className="hidden lg:flex gap-10 items-start">
          <Reveal className="flex-[0_0_40%] min-w-0 flex flex-col" stagger={0.1}>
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
                  <div className="py-4 px-4">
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
                </div>
              );
            })}
          </Reveal>

          <div className="flex-1 min-w-0" ref={imageWrap}>
            {/* Browser chrome — the screenshot reads as a live site, not a flat
                image. Landscape 16:10 so wide screenshots aren't cropped at the sides. */}
            <div className="flex flex-col rounded-lg overflow-hidden border border-border/60 bg-[#141414] shadow-[0_32px_80px_-24px_rgba(0,0,0,0.9)]">
              <div className="flex items-center gap-1.5 px-4 h-9 bg-white/[0.04] border-b border-border/50 shrink-0">
                <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                <span className="ml-3 flex-1 h-5 rounded-sm bg-white/[0.05] font-mono text-[10px] text-muted-foreground flex items-center px-2 truncate">
                  {host(active.link) || active.slug}
                </span>
              </div>
              <div className="relative aspect-[16/10] overflow-hidden">
                <div key={activeIndex} data-active-image className="absolute inset-0">
                  <Image
                    src={img(active.image)}
                    alt={active.title}
                    placeholder="blur"
                    sizes="(min-width: 1280px) 720px, 58vw"
                    className={cn(
                      "absolute inset-0 w-full h-full object-cover object-top",
                      active.imageClassName
                    )}
                    data-testid={`img-project-${activeIndex}`}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile: cards */}
        <div className="lg:hidden flex flex-col gap-6">
          {PROJECTS.map((project, i) => (
            <Reveal key={project.slug} delay={i * 0.05}>
              {/* Caption sits under the screenshot: light sites made overlaid
                  text unreadable. */}
              <Link
                href={`/work/${project.slug}`}
                className="block group outline-none focus-visible:ring-2 focus-visible:ring-[#fcbd1c]/50 focus-visible:rounded-md"
                data-testid={`card-project-mobile-${i}`}
              >
                <div className="overflow-hidden rounded-md border border-border/60">
                  <Image
                    src={img(project.image)}
                    alt=""
                    placeholder="blur"
                    sizes="100vw"
                    className={cn(
                      "w-full aspect-video object-cover object-top transition-transform duration-500 group-hover:scale-105",
                      project.imageClassName
                    )}
                  />
                </div>
                <span className="block mt-4 text-xs font-mono text-[#fcbd1c] tracking-wider uppercase">{project.category}</span>
                <span className="block font-display font-bold text-2xl text-foreground mt-1">
                  {project.title}
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
