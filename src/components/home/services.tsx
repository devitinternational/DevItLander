"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Sheet, Balloon } from "@/components/sheet/primitives";
import { ArrowRight } from "@/components/sheet/icons";
import { SERVICES } from "@/lib/site";
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from "@/lib/gsap";

/*
 * Sheet A-301 — "Section through a project". A Blender Freestyle render of
 * the project stack (brand / design + phone / build / search) explodes as the
 * visitor reads down the four services. Frames load only on desktop, with
 * motion allowed and no data-saver, after the sheet comes near; everyone else
 * gets the static exploded poster. The section is never the LCP.
 */

const FRAMES = 48;
const frameUrl = (i: number) => `/sequences/stack/f${String(i).padStart(3, "0")}.webp`;
const POSTER = "/sequences/stack/poster.webp";
const ASSEMBLED = frameUrl(1);

/** Service → the layer it lives on in the drawing. */
const LAYER: Record<string, string> = {
  branding: "Brand layer",
  "web-development": "Design + build layers",
  "mobile-apps": "Phone layer",
  "seo-analytics": "Search layer",
};
const TIMELINE: Record<string, string> = {
  branding: "2–4 weeks",
  "web-development": "1–3 weeks for a site · 6–16 for an app",
  "mobile-apps": "8–16 weeks",
  "seo-analytics": "Fixes in weeks · growth over 3–6 months",
};

export default function Services() {
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [sequence, setSequence] = useState(false);
  const [drawn, setDrawn] = useState(false);
  const [active, setActive] = useState(0);

  // Decide once whether to stream the sequence.
  useEffect(() => {
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    const ok =
      window.matchMedia("(min-width: 1024px)").matches && !prefersReducedMotion() && !conn?.saveData;
    if (!ok || !root.current) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSequence(true);
          io.disconnect();
        }
      },
      { rootMargin: "900px 0px" }
    );
    io.observe(root.current);
    return () => io.disconnect();
  }, []);

  // Preload frames and scrub them against the service list.
  useGSAP(
    () => {
      if (!sequence || !canvas.current || !root.current) return;
      const ctx = canvas.current.getContext("2d");
      if (!ctx) return;
      const images: HTMLImageElement[] = [];
      let current = -1;
      let painted = false;
      const ready = (im?: HTMLImageElement) => !!im?.complete && !!im.naturalWidth;
      /** The frame asked for, or the closest one that has actually decoded. */
      const nearest = (i: number) => {
        if (ready(images[i])) return i;
        for (let d = 1; d < FRAMES; d++) {
          if (ready(images[i - d])) return i - d;
          if (ready(images[i + d])) return i + d;
        }
        return -1;
      };
      const draw = (want: number) => {
        const i = nearest(want);
        if (i < 0 || i === current) return;
        const im = images[i];
        const c = canvas.current!;
        if (c.width !== im.naturalWidth) {
          c.width = im.naturalWidth;
          c.height = im.naturalHeight;
        }
        ctx.clearRect(0, 0, c.width, c.height);
        ctx.drawImage(im, 0, 0);
        current = i;
        c.dataset.frame = String(i + 1);
        if (!painted) {
          painted = true;
          setDrawn(true);
        }
      };
      let wanted = 0;
      for (let i = 1; i <= FRAMES; i++) {
        const im = new Image();
        im.decoding = "async";
        // A frame finishing late must still be able to correct the canvas,
        // otherwise a fast scroll leaves it stuck on an early frame or blank.
        im.onload = () => draw(wanted);
        im.onerror = () => draw(wanted); // a gap must not strand the canvas
        im.src = frameUrl(i);
        images.push(im);
      }
      const state = { f: 0 };
      gsap.to(state, {
        f: FRAMES - 1,
        ease: "none",
        snap: "f",
        onUpdate: () => {
          wanted = Math.round(state.f);
          draw(wanted);
        },
        scrollTrigger: {
          // The stack arrives whole and holds while the first service reads;
          // it only comes apart once the sticky figure has settled in view.
          trigger: root.current.querySelector("[data-services-list]"),
          start: "top top",
          end: "bottom 75%",
          scrub: 0.4,
        },
      });
    },
    { dependencies: [sequence], scope: root }
  );

  // The figure arrives whole: a short, non-scrubbed entrance before any explode.
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const fig = root.current?.querySelector("[data-stack-figure]");
      if (!fig) return;
      gsap.from(fig, {
        opacity: 0,
        y: 24,
        duration: 0.7,
        ease: "power2.out",
        clearProps: "transform",
        scrollTrigger: { trigger: fig, start: "top 85%", once: true },
      });
    },
    { scope: root }
  );

  // Active service follows the reading position (all devices).
  useGSAP(
    () => {
      gsap.utils.toArray<HTMLElement>("[data-service]").forEach((el, i) => {
        ScrollTrigger.create({
          trigger: el,
          start: "top 60%",
          end: "bottom 60%",
          onToggle: (self) => self.isActive && setActive(i),
        });
      });
    },
    { scope: root }
  );

  return (
    <Sheet id="services" number="A-301" title="Services" labelledBy="services-title">
      <div ref={root} className="grid gap-12 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-6">
          <h2 id="services-title" className="drawing-title text-[clamp(2.25rem,5vw,4.5rem)]">
            One team, every layer
          </h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-muted-foreground">
            Brand, design, build and search are drawn up together, so nothing gets lost between agencies.
          </p>
          {/* The title and intro read once and scroll away; only the drawing sticks,
              so the whole box is in view before anything comes apart. */}
          <figure
            data-stack-figure
            className="relative mt-8 border-[1.5px] rule-ink bg-card lg:sticky lg:top-24"
          >
            <figcaption className="flex items-baseline justify-between border-b rule-hair px-3 py-2">
              <span className="annot text-[10px]">Section through a DevIt project</span>
              <span className="annot text-[10px] text-muted-foreground">Exploded axonometric · NTS</span>
            </figcaption>
            <div className="relative aspect-[5/4] lg:aspect-auto lg:h-[clamp(260px,44vh,460px)]">
              {/* Poster always present: it is the no-JS, mobile and reduced-motion state. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={sequence ? ASSEMBLED : POSTER}
                alt={
                  sequence
                    ? "Line drawing of a project's layers stacked together: brand, website design, phone app, code and search"
                    : "Exploded line drawing of a project's layers: brand, website design, phone app, code and search"
                }
                loading="lazy"
                decoding="async"
                className={`absolute inset-0 h-full w-full object-contain p-4 ${sequence && drawn ? "opacity-0" : ""}`}
              />
              <canvas
                ref={canvas}
                aria-hidden
                className={`absolute inset-0 h-full w-full object-contain p-4 ${sequence ? "" : "hidden"}`}
              />
            </div>
            <ol aria-label="Key" className="grid grid-cols-2 border-t rule-hair">
              {SERVICES.map((sv, i) => (
                <li
                  key={sv.slug}
                  className={`flex items-center gap-2 border-b border-r rule-hair px-3 py-2 text-xs even:border-r-0 ${active === i ? "bg-brand/40" : ""}`}
                >
                  <Balloon n={i + 1} className="size-5 text-[10px]" />
                  <span className="annot text-[10px]">{LAYER[sv.slug]}</span>
                </li>
              ))}
            </ol>
          </figure>
        </div>

        <ol data-services-list className="lg:col-span-6 lg:pt-28">
          {SERVICES.map((s, i) => (
            <li
              key={s.slug}
              data-service
              data-active={active === i ? "" : undefined}
              className="group border-t-[1.5px] rule-ink py-10 first:border-t-0 lg:min-h-[62vh] lg:py-14"
            >
              <h3 className="drawing-title flex items-center gap-3 text-3xl md:text-5xl">
                <Balloon n={i + 1} className="size-7 text-xs group-data-[active]:bg-brand group-data-[active]:text-brand-ink" />
                {s.title}
              </h3>
              <p className="mt-4 max-w-xl text-lg leading-relaxed">{s.tagline}</p>
              <ul className="mt-6 grid gap-x-6 gap-y-2 text-[0.95rem] text-muted-foreground sm:grid-cols-2">
                {s.capabilities.slice(0, 4).map((c) => (
                  <li key={c} className="flex gap-2">
                    <span aria-hidden className="mt-[0.6em] h-px w-3 shrink-0 bg-foreground/60" />
                    {c}
                  </li>
                ))}
              </ul>
              <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t rule-hair pt-4">
                <span className="annot text-[10px] text-dim">Typical · {TIMELINE[s.slug]}</span>
                <Link href={`/services/${s.slug}`} className="inline-flex items-center gap-2 font-semibold hover:underline">
                  {s.title} in detail <ArrowRight />
                </Link>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Sheet>
  );
}
