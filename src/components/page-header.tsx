import Link from "next/link";
import { Mark } from "@/components/sheet/primitives";

type Crumb = { name: string; path: string };

/** Sheet numbers by section, matching the register strip. */
const SECTION_SHEET: Record<string, string> = {
  services: "A-300",
  work: "A-200",
  about: "A-800",
  blogs: "A-700",
  contact: "A-500",
  industries: "A-900",
};

/**
 * Inner-page cover: a drawing sheet header. Breadcrumbs read as the sheet
 * reference, the H1 is the drawing title (an optional phrase gets highlighter
 * markup at the same weight), and the title block on the right carries the
 * subject. Server-rendered and visible without JS; SheetMotion sweeps the
 * highlighter in.
 */
export default function PageHeader({
  eyebrow,
  title,
  highlight,
  intro,
  crumbs,
}: {
  /** Subject shown in the title block (never above the heading). */
  eyebrow: string;
  title: string;
  highlight?: string;
  intro?: string;
  crumbs?: Crumb[];
}) {
  const section = crumbs?.[1]?.path.split("/")[1] ?? "";
  const depth = (crumbs?.length ?? 1) - 1;
  const sheet = SECTION_SHEET[section]
    ? SECTION_SHEET[section].replace(/00$/, depth > 1 ? "10" : "00")
    : "A-900";
  const sheetTitle = crumbs?.[crumbs.length - 1]?.name ?? title;

  return (
    <header
      data-sheet={sheet}
      data-sheet-title={sheetTitle}
      className="bg-background px-2 pt-[4.25rem] sm:px-4 lg:px-6 lg:pt-[4.75rem]"
    >
      <div className="grid border-[1.5px] rule-ink lg:grid-cols-12">
        <div className="px-4 py-12 sm:px-8 md:px-12 md:py-16 lg:col-span-9 lg:px-16 lg:py-20">
          {crumbs && crumbs.length > 0 && (
            <nav aria-label="Breadcrumb">
              <ol className="annot flex flex-wrap items-center gap-2 text-[10px] text-muted-foreground">
                {crumbs.map((c, i) => (
                  <li key={c.path} className="flex items-center gap-2">
                    {i > 0 && <span aria-hidden>/</span>}
                    {i < crumbs.length - 1 ? (
                      <Link href={c.path} className="hover:text-foreground hover:underline">
                        {c.name}
                      </Link>
                    ) : (
                      <span aria-current="page" className="text-foreground">
                        {c.name}
                      </span>
                    )}
                  </li>
                ))}
              </ol>
            </nav>
          )}

          <h1 className="drawing-title mt-6 max-w-5xl text-[clamp(2.5rem,6vw,5.5rem)]">
            {title}
            {highlight ? (
              <>
                {" "}
                <Mark>{highlight}</Mark>
              </>
            ) : null}
          </h1>

          {intro && <p className="mt-7 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">{intro}</p>}
        </div>

        <dl className="grid content-end border-t-[1.5px] rule-ink lg:col-span-3 lg:border-l-[1.5px] lg:border-t-0">
          {[
            ["Subject", eyebrow],
            ["Sheet", sheet],
            ["Drawn", "DevIt International"],
          ].map(([k, v]) => (
            <div key={k} className="grid grid-cols-[5.5rem_1fr] border-b rule-hair last:border-b-0">
              <dt className="annot border-r rule-hair px-3 py-3 text-[10px] text-muted-foreground">{k}</dt>
              <dd className="px-3 py-3 text-sm font-medium">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </header>
  );
}
