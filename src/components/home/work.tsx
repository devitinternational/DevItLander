import Link from "next/link";
import { Sheet } from "@/components/sheet/primitives";
import CaseList from "@/components/sheet/case-list";
import { PROJECTS } from "@/lib/site";

const HOME_WORK = ["duebox", "devit-learn", "klinik-mediviron", "the-cradle"];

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

      <CaseList projects={projects} />
    </Sheet>
  );
}
