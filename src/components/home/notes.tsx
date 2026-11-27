import Link from "next/link";
import { Sheet } from "@/components/sheet/primitives";
import { ArrowRight } from "@/components/sheet/icons";
import { FAQS, SERVICES } from "@/lib/site";
import { JsonLd, faqLd } from "@/lib/seo";
import { getAllPosts } from "@/lib/blogs";

/**
 * Sheet A-601 — general notes (the FAQ, answers always visible so readers and
 * answer engines both get them) beside the reference documents (latest
 * guides, server-rendered so the links are in the HTML).
 */
export default async function Notes() {
  const posts = (await getAllPosts()).slice(0, 5);
  const costNotes = SERVICES.map((s) => s.faqs.find((f) => /cost/i.test(f.question))).filter(
    (f): f is { question: string; answer: string } => !!f
  );
  const notes = [...FAQS.map(({ question, answer }) => ({ question, answer })), costNotes[1]].filter(Boolean);

  return (
    <Sheet id="notes" number="A-601" title="Notes" labelledBy="notes-title">
      <JsonLd data={faqLd(notes)} />
      <div className="grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h2 id="notes-title" className="drawing-title text-[clamp(2.25rem,4.6vw,4rem)]">
            General notes
          </h2>
          <ol className="mt-10 border-t-[1.5px] rule-ink">
            {notes.map((n, i) => (
              <li key={n.question} className="grid grid-cols-[2.25rem_1fr] gap-x-3 border-b rule-hair py-6">
                <span aria-hidden className="font-display text-lg font-extrabold text-muted-foreground">
                  {i + 1}.
                </span>
                <div>
                  <h3 className="font-display text-xl font-bold leading-snug">{n.question}</h3>
                  <p className="mt-2 max-w-[62ch] leading-relaxed text-muted-foreground">{n.answer}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <aside className="lg:col-span-5" aria-labelledby="refs-title">
          <div className="lg:sticky lg:top-24">
            <h2 id="refs-title" className="font-display text-2xl font-bold">
              Reference documents
            </h2>
            <p className="mt-2 text-muted-foreground">Plain guides on cost, timelines and choices, in RM and ₹.</p>
            <ul className="mt-6 border-t-[1.5px] rule-ink">
              {posts.map((p, i) => (
                <li key={p.slug} className="border-b rule-hair">
                  <Link href={`/blogs/${p.slug}`} className="group grid grid-cols-[3.25rem_1fr] gap-3 py-4">
                    <span className="annot pt-1 text-[10px] text-muted-foreground">R-{String(i + 1).padStart(2, "0")}</span>
                    <span>
                      <span className="font-semibold leading-snug group-hover:underline">{p.title}</span>
                      <span className="annot mt-1.5 block text-[10px] text-muted-foreground">
                        {new Date(p.updated ?? p.date).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })} · {p.readingTime}
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/blogs" className="mt-6 inline-flex items-center gap-2 font-semibold hover:underline">
              All guides <ArrowRight />
            </Link>
          </div>
        </aside>
      </div>
    </Sheet>
  );
}
