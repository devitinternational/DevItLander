import Link from "next/link";
import { TitleBlock, BrowserFrame, PhoneFrame, Stamp, Dimension } from "@/components/sheet/primitives";
import { ArrowUpRight } from "@/components/sheet/icons";
import type { Project } from "@/lib/site";
import { img } from "@/lib/images";
import { cn } from "@/lib/utils";

/**
 * Shipped work as drawing details: measured browser elevation + phone, and a
 * title block per project. Hovering or focusing one isolates its layer (the
 * others drop back like switched-off CAD layers, pure CSS via :has()).
 */
export default function CaseList({
  projects,
  headingLevel = "h3",
}: {
  projects: Project[];
  headingLevel?: "h2" | "h3";
}) {
  const H = headingLevel;
  // Layer isolation is a pointer affordance only. On touch, :hover sticks to
  // whatever was last tapped or scrolled over, which left every other project
  // stranded at 40% opacity, so it is gated to devices that really hover.
  return (
    <ol className="[@media(hover:hover)]:[&:has(.layer:hover)_.layer:not(:hover)]:opacity-40 [@media(hover:hover)]:[&:has(.layer:focus-within)_.layer:not(:focus-within)]:opacity-40">
      {projects.map((p, i) => {
        const flip = i % 2 === 1;
        const domain = (p.link ?? "").replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
        return (
          <li
            key={p.slug}
            className="layer grid gap-8 border-b rule-hair py-12 transition-[opacity,filter] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] last:border-b-0 lg:grid-cols-12 lg:gap-10 lg:py-16"
          >
            <div className={cn("relative lg:col-span-7", flip && "lg:order-2")}>
              <Dimension
                className="mb-3"
                label={p.measured ? `Home page · ${p.measured.kb} KB · layout shift ${p.measured.cls}` : "Home page · not yet measured"}
              />
              <BrowserFrame
                src={img(p.shots?.desktop ?? p.image)}
                alt={`${p.title} website, home page`}
                url={domain}
                sizes="(min-width: 1024px) 50vw, 92vw"
              />
              {p.shots?.mobile && (
                <div className={cn("absolute -bottom-6 w-[22%] min-w-[5.5rem]", flip ? "-left-3" : "-right-3")}>
                  <PhoneFrame src={img(p.shots.mobile)} alt={`${p.title} on a phone`} />
                </div>
              )}
            </div>

            <div className={cn("flex flex-col lg:col-span-5", flip && "lg:order-1")}>
              <div className="flex items-start justify-between gap-4">
                <H className="drawing-title text-3xl md:text-4xl">{p.title}</H>
                <Stamp sub={p.year}>
                  {p.owner === "product" ? "Our product" : "As built"}
                </Stamp>
              </div>
              <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{p.description}</p>
              <TitleBlock
                className="mt-8"
                rows={[
                  { label: "Type", value: p.category },
                  { label: "Location", value: p.location },
                  { label: "Built for", value: p.owner === "product" ? "DevIt (our own product)" : "Client project" },
                  { label: "Stack", value: p.tags.join(" · ") },
                  { label: "Live", value: p.year },
                ]}
              />
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href={`/work/${p.slug}`} className="btn btn-ink">
                  Read the case study
                </Link>
                {p.link && (
                  <a href={p.link} target="_blank" rel="noopener noreferrer" className="btn btn-line">
                    Visit {domain}
                    <ArrowUpRight />
                  </a>
                )}
              </div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
