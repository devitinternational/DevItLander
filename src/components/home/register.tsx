import Link from "next/link";
import { Sheet } from "@/components/sheet/primitives";
import { CLIENTS, PROJECTS, STATS, TESTIMONIALS } from "@/lib/site";

/**
 * Sheet A-101 — the register: who the set was drawn for. Set type instead of
 * logo files (none supplied). Testimonials render only once approved.
 */
export default function Register() {
  const products = PROJECTS.filter((p) => p.owner === "product");
  const quotes = TESTIMONIALS.filter((t) => t.approved);

  return (
    <Sheet number="A-101" title="Register" labelledBy="register-title" stack>
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 id="register-title" className="drawing-title text-[clamp(2rem,3.6vw,3.25rem)]">
            Drawn up for clinics, schools, shops and startups
          </h2>
          <p className="mt-6 max-w-sm text-lg leading-relaxed text-muted-foreground">
            Client work and our own products. Every name links to the live site or its case study.
          </p>
        </div>

        <div className="lg:col-span-8">
          <table className="w-full border-collapse text-left">
            <caption className="sr-only">Clients and DevIt products</caption>
            <thead>
              <tr className="border-y-[1.5px] rule-ink">
                <th scope="col" className="annot py-2.5 pr-4 text-[10px] font-semibold">Name</th>
                <th scope="col" className="annot hidden py-2.5 pr-4 text-[10px] font-semibold sm:table-cell">Work</th>
                <th scope="col" className="annot py-2.5 pr-4 text-[10px] font-semibold">Location</th>
                <th scope="col" className="annot py-2.5 text-right text-[10px] font-semibold">Type</th>
              </tr>
            </thead>
            <tbody>
              {CLIENTS.map((c) => (
                <tr key={c.name} className="border-b rule-hair">
                  <th scope="row" className="py-4 pr-4 font-display text-lg font-bold md:text-xl">
                    {c.slug ? (
                      <Link href={`/work/${c.slug}`} className="hover:underline">
                        {c.name}
                      </Link>
                    ) : (
                      c.name
                    )}
                  </th>
                  <td className="hidden py-4 pr-4 text-muted-foreground sm:table-cell">{c.sector}</td>
                  <td className="py-4 pr-4 text-sm">{c.location}</td>
                  <td className="py-4 text-right">
                    <span className="annot text-[10px]">Client</span>
                  </td>
                </tr>
              ))}
              {products.map((p) => (
                <tr key={p.slug} className="border-b rule-hair">
                  <th scope="row" className="py-4 pr-4 font-display text-lg font-bold md:text-xl">
                    <Link href={`/work/${p.slug}`} className="hover:underline">
                      {p.title}
                    </Link>
                  </th>
                  <td className="hidden py-4 pr-4 text-muted-foreground sm:table-cell">{p.category}</td>
                  <td className="py-4 pr-4 text-sm">{p.location}</td>
                  <td className="py-4 text-right">
                    <span className="annot whitespace-nowrap bg-brand px-1.5 py-0.5 text-[10px] text-brand-ink">
                      <span className="hidden sm:inline">Our </span>product
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="annot mt-4 text-[10px] text-muted-foreground">
            {STATS.map((st) => `${st.value}${st.suffix} ${st.label.toLowerCase()}`).join(" · ")}
          </p>

          {quotes.length > 0 && (
            <div className="mt-12 grid gap-8 md:grid-cols-2">
              {quotes.map((t) => (
                <figure key={t.name} className="border-l-[1.5px] rule-ink pl-5">
                  <blockquote className="text-lg leading-relaxed">“{t.quote}”</blockquote>
                  <figcaption className="mt-4 text-sm">
                    <span className="font-semibold">{t.name}</span>
                    <span className="text-muted-foreground">
                      {" "}
                      · {t.role}, {t.company}
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          )}
        </div>
      </div>
    </Sheet>
  );
}
