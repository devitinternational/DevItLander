"use client";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { cn } from "@/lib/utils";
import Reveal from "@/components/reveal";
import DrawDivider from "@/components/draw-divider";
import DecodeText from "@/components/decode-text";
import { SERVICES } from "@/lib/site";
import { img } from "@/lib/images";

export default function Services() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [slide, setSlide] = useState(0);
  const track = useRef<HTMLDivElement>(null);

  // Mobile carousel: one slide = card width + gap-4.
  const slideStep = () => {
    const first = track.current?.firstElementChild as HTMLElement | null;
    return first ? first.offsetWidth + 16 : 0;
  };

  const onTrackScroll = () => {
    const el = track.current;
    const step = slideStep();
    if (!el || !step) return;
    // Wider screens can't scroll the last card to its snap point — treat the
    // end of the track as the last slide.
    const atEnd = el.scrollLeft >= el.scrollWidth - el.clientWidth - 2;
    setSlide(atEnd ? SERVICES.length - 1 : Math.round(el.scrollLeft / step));
  };

  const goTo = (i: number) => {
    track.current?.scrollTo({ left: i * slideStep(), behavior: "smooth" });
  };

  return (
    <section id="services" className="relative pt-20 pb-32 overflow-hidden" data-testid="section-services">
      <DrawDivider />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <Reveal className="grid lg:grid-cols-[1fr_auto] gap-8 lg:gap-16 items-end mb-20" stagger={0.08}>
          <div>
            <span className="inline-flex items-center gap-3 text-sm font-mono text-muted-foreground tracking-wider uppercase" data-testid="text-services-label">
              <DecodeText>What we do</DecodeText>
            </span>
            <h2 className="font-display font-[800] text-4xl md:text-6xl lg:text-7xl mt-4 tracking-[0.01em] leading-[1.05]" data-testid="text-services-title">
              From Ideas To <span className="text-[#fcbd1c]">Impact</span>
            </h2>
          </div>
          <p className="text-[16px] lg:text-[18px] text-muted-foreground max-w-sm lg:text-right lg:pb-2">
            Four services, one studio. From the first sketch to the final deploy, designed,
            built, and shipped by the same team.
          </p>
        </Reveal>

        {/* Desktop: expanding gallery — the active row grows to reveal its image
            inline, a giant index numeral wipes in behind the title. */}
        <div className="hidden lg:block" onMouseLeave={() => setActiveIndex(0)}>
          {SERVICES.map((service, i) => {
            const on = activeIndex === i;
            return (
              <div
                key={service.number}
                onMouseEnter={() => setActiveIndex(i)}
                className="group relative block border-b border-border/30 overflow-hidden"
                data-testid={`card-service-${i}`}
              >
                {/* Giant decorative index — purely visual */}
                <span
                  aria-hidden="true"
                  className={cn(
                    "pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 font-display font-[900] leading-none text-[9rem] xl:text-[12rem] transition-all duration-700 ease-out",
                    on ? "text-[#fcbd1c]/[0.10] translate-x-0" : "text-white/[0.03] translate-x-8"
                  )}
                >
                  {service.number}
                </span>

                <div className="relative flex items-baseline gap-6 py-7 px-4">
                  <span
                    className={cn(
                      "font-mono text-sm tracking-wider transition-colors duration-500",
                      on ? "text-[#fcbd1c]" : "text-muted-foreground"
                    )}
                    data-testid={`text-service-number-${i}`}
                  >
                    {`{${service.number}}`}
                  </span>
                  <h3
                    className={cn(
                      "font-display font-[800] text-3xl xl:text-5xl tracking-[0.01em] transition-all duration-500 origin-left",
                      on ? "text-foreground translate-x-2" : "text-muted-foreground"
                    )}
                    data-testid={`text-service-title-${i}`}
                  >
                    <Link
                      href={`/services/${service.slug}`}
                      className="before:absolute before:inset-0 outline-none focus-visible:ring-2 focus-visible:ring-[#fcbd1c]/50 focus-visible:rounded-md"
                      onFocus={() => setActiveIndex(i)}
                    >
                      {service.title}
                    </Link>
                  </h3>
                </div>

                {/* Inline expanding image band */}
                <div
                  className={cn(
                    "grid transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]",
                    on ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  )}
                >
                  <div className="overflow-hidden">
                    <div data-skew className="relative h-56 xl:h-72 mb-7 rounded-md overflow-hidden">
                      <Image
                        src={img(service.image)}
                        alt={service.title}
                        placeholder="blur"
                        sizes="(min-width: 1024px) 50vw, 100vw"
                        className={cn(
                          "w-full h-full object-cover transition-transform duration-1000 ease-out",
                          on ? "scale-100" : "scale-110"
                        )}
                        data-testid={`img-service-${i}`}
                      />
                      <div
                        className="absolute inset-0"
                        style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.8) 100%)" }}
                      />
                      <p
                        className="absolute bottom-0 left-0 right-0 p-6 text-white text-base font-medium leading-relaxed max-w-2xl"
                        data-testid={`text-service-desc-${i}`}
                      >
                        {service.excerpt}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Mobile / tablet: native swipe carousel. Scroll-snap does the motion, so
          it stays smooth on touch — no per-card scroll animations to stutter. */}
      <Reveal className="lg:hidden" duration={1.1} y={40}>
        <div
          ref={track}
          onScroll={onTrackScroll}
          className="flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-px-6 px-6 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          aria-label="Services"
        >
          {SERVICES.map((service, i) => (
            <div
              key={service.number}
              className="relative shrink-0 snap-start w-[82%] sm:w-[58%] md:w-[44%] aspect-[4/5] overflow-hidden rounded-md"
              data-testid={`card-service-mobile-${i}`}
            >
              <Image
                src={img(service.image)}
                alt={service.title}
                placeholder="blur"
                sizes="(min-width: 768px) 44vw, (min-width: 640px) 58vw, 82vw"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div
                className="absolute inset-0"
                style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.05) 30%, rgba(0,0,0,0.88) 100%)" }}
              />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <span className="font-mono text-xs text-[#fcbd1c] tracking-wider" data-testid={`text-service-mobile-number-${i}`}>{`{${service.number}}`}</span>
                <div className="font-display font-bold text-3xl text-white mt-1" data-testid={`text-service-mobile-title-${i}`}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="before:absolute before:inset-0 outline-none focus-visible:ring-2 focus-visible:ring-[#fcbd1c]/50 focus-visible:rounded-md"
                  >
                    {service.title}
                  </Link>
                </div>
                <p className="text-white/75 text-sm mt-2 leading-relaxed">{service.tagline}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Position: counter + tappable segments */}
        <div className="mt-6 px-6 flex items-center gap-4">
          <span className="font-mono text-xs text-muted-foreground tabular-nums tracking-wider">
            <span className="text-[#fcbd1c]">{String(slide + 1).padStart(2, "0")}</span>
            {" / "}
            {String(SERVICES.length).padStart(2, "0")}
          </span>
          <div className="flex flex-1 gap-1.5">
            {SERVICES.map((service, i) => (
              <button
                key={service.number}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Show ${service.title}`}
                aria-current={slide === i ? "true" : undefined}
                className="flex-1 py-3"
              >
                <span
                  className={cn(
                    "block h-px w-full transition-colors duration-500",
                    slide === i ? "bg-[#fcbd1c]" : "bg-border"
                  )}
                />
              </button>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
