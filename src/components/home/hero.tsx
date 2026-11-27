import { Sheet, Dimension, Balloon, BrowserFrame, PhoneFrame, Stamp, Mark, Marker } from "@/components/sheet/primitives";
import HeroChips from "@/components/home/hero-chips";
import { img } from "@/lib/images";
import { ArrowRight } from "@/components/sheet/icons";
import Link from "next/link";
import { PROJECTS } from "@/lib/site";

/** Callouts keyed to markers drawn on the screenshots below. */
const NOTES = [
  "English and Kannada, switched from the header",
  "Full price shown before anyone pays",
  "A printed token, held in the queue for you",
];
const karao = PROJECTS.find((p) => p.slug === "karao");

/**
 * Sheet A-001 — the cover. The headline is the drawing title, a live product
 * sits in the drawing frame with its callouts, and step 1 of the brief is a
 * working control in the title block (not a link to one).
 */
export default function Hero() {
  return (
    <Sheet number="A-001" title="Cover" labelledBy="hero-title" className="pt-[4.25rem] lg:pt-[4.75rem]" innerClassName="lg:pt-14 lg:pb-20">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Drawing title + lede + facts as dimensions */}
        <div className="lg:col-span-7 lg:pt-4">
          <h1 id="hero-title" className="drawing-title text-[clamp(2.5rem,5.2vw,4.9rem)]">
            Websites and apps that <Mark>bring in customers</Mark>.
          </h1>
          <p className="mt-6 max-w-[38rem] text-lg leading-relaxed text-muted-foreground md:text-xl">
            DevIt designs, builds and ranks websites, web apps and mobile apps for businesses in{" "}
            <strong className="font-semibold text-foreground">Malaysia and India</strong>. One team from brand to
            launch, and you own every line of code.
          </p>

          <div className="mt-8 grid max-w-[38rem] gap-4 sm:grid-cols-3">
            <Dimension label="Website · 1–3 weeks" />
            <Dimension label="Mobile app · 8–16 weeks" />
            <Dimension label="First reply · 24 h" />
          </div>

          {/* Title block with step 1 of the brief */}
          <div className="mt-9 max-w-[40rem] border-[1.5px] rule-ink bg-card">
            <div className="flex items-baseline justify-between gap-4 border-b rule-hair px-4 py-3">
              <h2 className="font-display text-lg font-bold">What are you building?</h2>
              <span className="annot text-[10px] text-muted-foreground">Brief · step 1 of 5</span>
            </div>
            <HeroChips />
            <p className="border-t rule-hair px-4 py-3 text-sm text-muted-foreground">
              Five short questions. We reply within 24 hours with a plan and a quote for your project.
            </p>
          </div>
        </div>

        {/* Detail 1: a live product, drawn */}
        <figure className="relative [--mk:0.42] sm:[--mk:0.75] lg:col-span-5 lg:[--mk:1]" aria-labelledby="hero-detail">
          <figcaption id="hero-detail" className="mb-3 flex items-baseline justify-between gap-3 border-b-[1.5px] rule-ink pb-2">
            <span className="flex items-baseline gap-2">
              <Balloon n={1} />
              <span className="font-display text-base font-bold">karao, Bengaluru</span>
            </span>
            <span className="annot text-[10px] text-muted-foreground">Detail 1 · our product · 2026</span>
          </figcaption>

          {karao?.measured && (
            <Dimension
              className="mb-3"
              label={`Home page · ${karao.measured.kb} KB · layout shift ${karao.measured.cls}`}
            />
          )}
          <div className="relative">
            <BrowserFrame
              src={img("karaoDesktop")}
              alt="karao.in home page: 'Someone nearby can stand in that queue', with a printed queue token"
              url="karao.in"
              priority
              sizes="(min-width: 1024px) 38vw, 92vw"
            >
              <Marker n={2} x={81.5} y={4} dx={-44} dy={34} />
              <Marker n={4} x={76} y={39} dx={22} dy={108} />
            </BrowserFrame>
            <div className="absolute -bottom-10 -left-3 w-[27%] min-w-[6rem] sm:-left-6">
              <PhoneFrame src={img("karaoMobile")} alt="karao.in on a phone" />
              <Marker n={3} x={62} y={45} dx={-96} dy={-6} className="hidden sm:block" />
              {/* Below sm the phone sits on the frame edge: drop the balloon under it. */}
              <Marker n={3} x={62} y={45} dx={78} dy={80} className="[--mk:1] sm:hidden" />
            </div>
            <div className="absolute -bottom-7 right-2 sm:right-6">
              <Stamp sub="2026">Our product</Stamp>
            </div>
          </div>

          <ol className="ml-auto mt-16 grid w-[78%] gap-2.5 sm:w-[70%]" aria-label="Callouts">
            {NOTES.map((n, i) => (
              <li key={n} className="flex items-start gap-3 text-sm leading-snug">
                <Balloon n={i + 2} className="mt-[-1px]" />
                <span>{n}</span>
              </li>
            ))}
          </ol>
          <div className="mt-6 flex justify-end">
            <Link href="/work/karao" className="annot inline-flex items-center gap-1.5 text-[10px] text-dim underline decoration-dim/50 underline-offset-4 hover:decoration-dim">
              Read the karao case study <ArrowRight className="size-3.5" />
            </Link>
          </div>
        </figure>
      </div>
    </Sheet>
  );
}
