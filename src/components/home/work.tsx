import Link from "next/link";
import { Sheet, TitleBlock, BrowserFrame, PhoneFrame, Stamp, Dimension } from "@/components/sheet/primitives";
import { PROJECTS } from "@/lib/site";
import { img } from "@/lib/images";
import { cn } from "@/lib/utils";
import { ArrowUpRight } from "@/components/sheet/icons";

const HOME_WORK = ["duebox", "klinik-mediviron", "the-cradle", "sedge"];

/**
 * Sheet A-201 — shipped work. Each project is a detail with its own title
 * block. Hovering or focusing one isolates its layer: the others drop back
 * like CAD layers switched off (pure CSS via :has()).
 */
export default function Work() {
  const projects = HOME_WORK.map((s) => PROJECTS.find((p) => p.slug === s)!).filter(Boolean);

  return (
    <Sheet id="work" number="A-201" title="Work" labelledBy="work-title">
      <div className="flex flex-wrap items-end justify-between gap-6 border-b-[1.5px] rule-ink pb-6">
        <h2 id="work-title" className="drawing-title text-[clamp(2.25rem,5vw,4.5rem)]">
          Shipped, live, in use
        </h2>
        <Link href="/work" className="btn btn-line">
          All {PROJECTS.length} projects
        </Link>
      </div>

      <ol className="layers [&:has(.layer:hover)_.layer:not(:hover)]:opacity-40 [&:has(.layer:focus-within)_.layer:not(:focus-within)]:opacity-40">
        {projects.map((p, i) => {
          const flip = i % 2 === 1;
          return (
            <li
              key={p.slug}
              className="layer grid gap-8 border-b rule-hair py-12 transition-[opacity,filter] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] lg:grid-cols-12 lg:gap-10 lg:py-16"
            >
              <div className={cn("relative lg:col-span-7", flip && "lg:order-2")}>
                <Dimension
                  className="mb-3"
                  label={p.measured ? `Home page · ${p.measured.kb} KB · layout shift ${p.measured.cls}` : "Home page · not yet measured"}
                />
                <BrowserFrame
                  src={img(p.shots?.desktop ?? p.image)}
                  alt={`${p.title} website, home page`}
                  url={(p.link ?? "").replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}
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
                  <h3 className="drawing-title text-3xl md:text-4xl">{p.title}</h3>
                  <Stamp sub={p.year} className="text-[11px]">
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
                      Visit site
                      <ArrowUpRight />
                    </a>
                  )}
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </Sheet>
  );
}
