import type { ReactNode } from "react";
import Image, { type StaticImageData } from "next/image";
import { cn } from "@/lib/utils";

/*
 * Drawing Set primitives. Server-safe (no hooks); motion is applied by
 * SheetMotion through data attributes, so everything renders complete and
 * readable without JavaScript.
 */

const COLS = ["1", "2", "3", "4", "5", "6", "7", "8"];
const ROWS = ["A", "B", "C", "D", "E", "F"];

type SheetProps = {
  id?: string;
  /** Drawing number, e.g. "A-201". Feeds the floating title block. */
  number: string;
  /** Short sheet title for the floating title block, e.g. "Work". */
  title: string;
  labelledBy?: string;
  /** "trace" lays a canary trace-paper sheet over the set (the brief). */
  tone?: "sheet" | "trace";
  /** Pin-and-cover stacking on desktop. Off for very tall sheets. */
  stack?: boolean;
  className?: string;
  innerClassName?: string;
  children: ReactNode;
};

/** One drawing sheet: ink border, zone rulers (1–8 / A–F), content field. */
export function Sheet({
  id,
  number,
  title,
  labelledBy,
  tone = "sheet",
  stack = false,
  className,
  innerClassName,
  children,
}: SheetProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      data-sheet={number}
      data-sheet-title={title}
      {...(stack ? { "data-stack": "" } : {})}
      className={cn("relative bg-background px-2 py-2 sm:px-4 sm:py-3 lg:px-6", className)}
    >
      <div
        data-sheet-face
        className={cn(
          "relative border-[1.5px] rule-ink",
          tone === "trace" ? "bg-brand text-brand-ink" : "bg-background",
          "shadow-[0_-18px_40px_-28px_hsl(var(--foreground)/0.5)]"
        )}
      >
        {/* Zone rulers. Decorative coordinates, like a drawing border. */}
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 hidden h-4 grid-cols-8 border-b rule-hair md:grid">
          {COLS.map((c) => (
            <span key={c} className="annot grid place-items-center border-l rule-hair text-[10px] opacity-60 first:border-l-0">
              {c}
            </span>
          ))}
        </div>
        <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-4 grid-cols-8 border-t rule-hair md:grid">
          {COLS.map((c) => (
            <span key={c} className="annot grid place-items-center border-l rule-hair text-[10px] opacity-60 first:border-l-0">
              {c}
            </span>
          ))}
        </div>
        <div aria-hidden className="pointer-events-none absolute inset-y-4 left-0 hidden w-4 grid-rows-6 border-r rule-hair lg:grid">
          {ROWS.map((r) => (
            <span key={r} className="annot grid place-items-center border-t rule-hair text-[10px] opacity-60 first:border-t-0">
              {r}
            </span>
          ))}
        </div>
        <div aria-hidden className="pointer-events-none absolute inset-y-4 right-0 hidden w-4 grid-rows-6 border-l rule-hair lg:grid">
          {ROWS.map((r) => (
            <span key={r} className="annot grid place-items-center border-t rule-hair text-[10px] opacity-60 first:border-t-0">
              {r}
            </span>
          ))}
        </div>

        <div className={cn("relative px-4 py-10 sm:px-8 md:px-12 md:py-16 lg:px-16 lg:py-20", innerClassName)}>
          {children}
        </div>

        {/* Sheet number tab, bottom-right, like a drawing's sheet reference. */}
        <div
          aria-hidden
          className="absolute bottom-0 right-0 hidden translate-y-[1.5px] border-[1.5px] border-b-0 border-r-0 rule-ink bg-inherit px-3 py-1.5 md:flex md:items-baseline md:gap-3"
        >
          <span className="annot text-[10px] opacity-70">Sheet</span>
          <span className="font-display text-sm font-extrabold font-wide tracking-tight">{number}</span>
          <span className="annot text-[10px] opacity-70">{title}</span>
        </div>
      </div>
    </section>
  );
}

/** Title block: label/value grid with hairline cells. */
export function TitleBlock({
  rows,
  className,
  children,
}: {
  rows: { label: string; value: ReactNode }[];
  className?: string;
  children?: ReactNode;
}) {
  return (
    <div className={cn("border-[1.5px] rule-ink bg-card text-card-foreground", className)}>
      <dl className="grid grid-cols-[minmax(5.5rem,auto)_1fr]">
        {rows.map((r) => (
          <div key={r.label} className="contents">
            <dt className="annot border-b border-r rule-hair px-3 py-2.5 text-[10px] text-muted-foreground">{r.label}</dt>
            <dd className="border-b rule-hair px-3 py-2.5 text-sm font-medium leading-snug">{r.value}</dd>
          </div>
        ))}
      </dl>
      {children}
    </div>
  );
}

/**
 * Dimension line: architectural ticks at both ends, label in dimension blue.
 * SheetMotion draws the two line halves outward from the label.
 */
export function Dimension({
  label,
  className,
  vertical = false,
}: {
  label: ReactNode;
  className?: string;
  vertical?: boolean;
}) {
  if (vertical) {
    return (
      <div data-dim className={cn("flex flex-col items-center gap-1.5 text-dim", className)}>
        <span aria-hidden className="h-[1.5px] w-3 bg-current" />
        <span aria-hidden className="dim-line w-px flex-1 origin-bottom bg-current" />
        <span className="annot whitespace-nowrap text-[10px] [writing-mode:vertical-rl] rotate-180">{label}</span>
        <span aria-hidden className="dim-line w-px flex-1 origin-top bg-current" />
        <span aria-hidden className="h-[1.5px] w-3 bg-current" />
      </div>
    );
  }
  return (
    <div data-dim className={cn("flex items-center gap-1.5 text-dim", className)}>
      <span aria-hidden className="h-3 w-[1.5px] rotate-45 bg-current" />
      <span aria-hidden className="dim-line h-px flex-1 origin-right bg-current" />
      <span className="annot whitespace-nowrap text-[10px]">{label}</span>
      <span aria-hidden className="dim-line h-px flex-1 origin-left bg-current" />
      <span aria-hidden className="h-3 w-[1.5px] rotate-45 bg-current" />
    </div>
  );
}

/** Numbered callout balloon. */
export function Balloon({ n, className }: { n: number | string; className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "inline-grid size-6 shrink-0 place-items-center rounded-full border-[1.5px] border-foreground bg-card font-display text-[10px] font-bold font-semicondensed",
        className
      )}
    >
      {n}
    </span>
  );
}

/** Rubber stamp (revision red). */
export function Stamp({ children, sub, className }: { children: ReactNode; sub?: ReactNode; className?: string }) {
  return (
    <span data-stamp className={cn("stamp text-sm", className)}>
      <span>{children}</span>
      {sub ? <span className="text-[0.62em] font-semibold tracking-[0.14em]">{sub}</span> : null}
    </span>
  );
}

/** Highlighter markup behind a phrase. */
export function Mark({ children }: { children: ReactNode }) {
  return (
    <span data-mark className="mark">
      {children}
    </span>
  );
}

/** A live site drawn as an outlined browser elevation. */
export function BrowserFrame({
  src,
  alt,
  url,
  priority = false,
  sizes = "(min-width: 1024px) 40vw, 92vw",
  className,
  children,
}: {
  src: StaticImageData;
  alt: string;
  url: string;
  priority?: boolean;
  sizes?: string;
  className?: string;
  /** Overlay drawn over the screenshot (callout markers). */
  children?: ReactNode;
}) {
  return (
    <figure className={cn("border-[1.5px] rule-ink bg-card", className)}>
      <div className="flex items-center gap-2 border-b-[1.5px] rule-ink px-3 py-2">
        <span aria-hidden className="size-2 rounded-full border border-foreground/70" />
        <span aria-hidden className="size-2 rounded-full border border-foreground/70" />
        <span aria-hidden className="size-2 rounded-full border border-foreground/70" />
        <span className="annot ml-2 truncate text-[10px] text-muted-foreground">{url}</span>
      </div>
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={src}
          alt={alt}
          sizes={sizes}
          priority={priority}
          placeholder="blur"
          className="h-full w-full object-cover object-top"
        />
        {children}
      </div>
    </figure>
  );
}

/**
 * A callout on a drawing: a dot on the feature (x/y in % of the image), a 1px
 * ink leader, and the balloon set off into clear space by (dx, dy) px, so the
 * feature itself stays readable. Offsets scale with the --mk custom property
 * (set smaller on narrow frames).
 */
export function Marker({
  n,
  x,
  y,
  dx,
  dy,
  className,
}: {
  n: number;
  x: number;
  y: number;
  dx: number;
  dy: number;
  className?: string;
}) {
  const len = Math.hypot(dx, dy);
  const angle = (Math.atan2(dy, dx) * 180) / Math.PI;
  return (
    <span aria-hidden className={cn("absolute z-10", className)} style={{ left: `${x}%`, top: `${y}%` }}>
      <span className="absolute size-2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-card bg-foreground" />
      <span
        className="absolute left-0 top-0 h-px origin-left bg-foreground"
        style={{ width: `calc(${len}px * var(--mk, 1))`, transform: `rotate(${angle}deg)` }}
      />
      <span className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `calc(${dx}px * var(--mk, 1))`, top: `calc(${dy}px * var(--mk, 1))` }}>
        <Balloon n={n} className="bg-brand text-brand-ink" />
      </span>
    </span>
  );
}

/** A live site drawn as an outlined phone elevation. */
export function PhoneFrame({
  src,
  alt,
  className,
  sizes = "(min-width: 1024px) 12vw, 34vw",
  children,
}: {
  src: StaticImageData;
  alt: string;
  className?: string;
  sizes?: string;
  children?: ReactNode;
}) {
  return (
    <figure className={cn("rounded-[1.4rem] border-[1.5px] rule-ink bg-card p-1.5", className)}>
      <div className="relative aspect-[390/780] overflow-hidden rounded-[1rem] border rule-hair">
        <Image src={src} alt={alt} sizes={sizes} placeholder="blur" className="h-full w-full object-cover object-top" />
        {children}
      </div>
    </figure>
  );
}
