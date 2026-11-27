import { Sheet } from "@/components/sheet/primitives";
import { PROCESS_STEPS } from "@/lib/site";

/**
 * Sheet A-401 — the programme. A construction-style bar chart of how long each
 * kind of project takes, built from the timelines DevIt actually quotes. The
 * solid bar runs to the shortest typical timeline; the hatched tail to the
 * longest. Phases split each bar in the same order every time.
 */

const WEEKS = 16;
const ROWS = [
  { label: "Marketing website", min: 1, max: 3 },
  { label: "Brand identity", min: 2, max: 4 },
  { label: "Web application", min: 6, max: 16 },
  { label: "Mobile app", min: 8, max: 16 },
];
/** Share of the build each phase usually takes. */
const SPLIT = [0.15, 0.25, 0.45, 0.15];
const PHASE_TONE = ["bg-foreground/15", "bg-brand", "bg-foreground/80", "bg-dim"];

export default function Programme() {
  return (
    <Sheet id="process" number="A-401" title="Programme" labelledBy="programme-title" stack>
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 id="programme-title" className="drawing-title text-[clamp(2.25rem,4.4vw,4rem)]">
            Nothing moves until you sign it off
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            Four phases, in the same order on every project. You approve each one before the next starts, and we
            stay on after launch.
          </p>
        </div>

        <div className="lg:col-span-8">
          <figure>
            <figcaption className="sr-only">
              Typical timelines: marketing website 1 to 3 weeks, brand identity 2 to 4 weeks, web application 6 to
              16 weeks, mobile app 8 to 16 weeks.
            </figcaption>
            {/* Week scale */}
            <div aria-hidden className="grid grid-cols-[8.5rem_1fr] border-b-[1.5px] rule-ink pb-2 sm:grid-cols-[11rem_1fr]">
              <span className="annot text-[10px] text-muted-foreground">Weeks</span>
              <div className="relative h-4">
                {[0, 4, 8, 12, 16].map((w) => (
                  <span
                    key={w}
                    className="annot absolute -translate-x-1/2 text-[10px] text-muted-foreground first:translate-x-0 last:-translate-x-full"
                    style={{ left: `${(w / WEEKS) * 100}%` }}
                  >
                    {w}
                  </span>
                ))}
              </div>
            </div>

            <ul>
              {ROWS.map((r) => {
                const solid = (r.min / WEEKS) * 100;
                const tail = ((r.max - r.min) / WEEKS) * 100;
                return (
                  <li key={r.label} className="grid grid-cols-[8.5rem_1fr] items-center border-b rule-hair py-4 sm:grid-cols-[11rem_1fr]">
                    <span className="pr-3 text-sm font-semibold leading-tight">
                      {r.label}
                      <span className="annot mt-1 block text-[10px] font-semibold text-dim">
                        {r.min}–{r.max} weeks
                      </span>
                    </span>
                    <div className="relative h-7">
                      {/* gridlines */}
                      <div aria-hidden className="absolute inset-0 grid grid-cols-4">
                        {[0, 1, 2, 3].map((g) => (
                          <span key={g} className="border-l rule-hair" />
                        ))}
                      </div>
                      <div data-bar className="absolute inset-y-1 left-0 flex origin-left" style={{ width: `${solid + tail}%` }}>
                        <div className="flex h-full border-[1.5px] rule-ink" style={{ width: `${(solid / (solid + tail)) * 100}%` }}>
                          {SPLIT.map((p, i) => (
                            <span key={i} className={`${PHASE_TONE[i]} h-full border-r rule-ink last:border-r-0`} style={{ width: `${p * 100}%` }} />
                          ))}
                        </div>
                        {tail > 0 && <div className="hatch h-full flex-1 border-y-[1.5px] border-r-[1.5px] rule-ink" />}
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </figure>

          <ol className="mt-10 grid gap-x-8 gap-y-6 sm:grid-cols-2">
            {PROCESS_STEPS.map((s, i) => (
              <li key={s.title} className="grid grid-cols-[1.25rem_1fr] gap-3">
                <span aria-hidden className={`mt-1 size-4 border-[1.5px] rule-ink ${PHASE_TONE[i]}`} />
                <div>
                  <h3 className="font-display text-lg font-bold">{s.title}</h3>
                  <p className="mt-1 text-[0.95rem] leading-relaxed text-muted-foreground">{s.description}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="annot mt-8 text-[10px] text-muted-foreground">
            Solid bar: shortest typical timeline. Hatched: longest. You get a detailed timeline for your project with the quote.
          </p>
        </div>
      </div>
    </Sheet>
  );
}
