import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/page-header";
import Programme from "@/components/home/programme";
import ClosingBrief from "@/components/closing-brief";
import NoteList from "@/components/sheet/note-list";
import { Sheet, TitleBlock } from "@/components/sheet/primitives";
import { PROJECTS, SERVICES, STATS, SITE } from "@/lib/site";
import { pageMeta, breadcrumbLd, JsonLd } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "About Us: Software Studio in Kuala Lumpur",
  description:
    "DevIt International is a software studio in Kuala Lumpur, Malaysia, building websites, web apps, mobile apps and brands for businesses in Malaysia and India. How we work and what we commit to.",
  path: "/about",
  keywords: [
    "about DevIt International",
    "software studio Malaysia",
    "software development agency Malaysia",
    "web development company India",
    "DevIt International",
  ],
});

/** The one quotable definition of the business (reuse it, don't paraphrase it). */
const DEFINITION = `${SITE.legalName} is a software studio based in Kuala Lumpur, Malaysia, that designs, builds and ranks websites, web apps and mobile apps for businesses in Malaysia and India. One team covers brand, design, engineering and search. We also build and run our own products, including Duebox for tuition centres and karao in Bengaluru. Clients own the code and design once a project is delivered and paid.`;

const COMMITMENTS = [
  {
    question: "You sign off before we build",
    answer:
      "You approve the scope and the key designs before any production code is written, so what gets built is what you agreed to.",
  },
  {
    question: "You own what you paid for",
    answer: "Code, design and source files are yours once the project is delivered and paid. No licence fees and no lock-in.",
  },
  {
    question: "We run products of our own",
    answer:
      "Duebox, karao and DevIt Learn are ours. Running them is how we know what a product needs after launch day.",
  },
  {
    question: "You always know the timeline",
    answer: "The quote comes with a detailed timeline, and you see working progress at every milestone.",
  },
];

export default function AboutPage() {
  const products = PROJECTS.filter((p) => p.owner === "product");

  return (
    <>
      <JsonLd
        data={[
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "About", path: "/about" },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "AboutPage",
            url: `${SITE.url}/about`,
            name: "About DevIt International",
            description: DEFINITION,
            about: { "@id": `${SITE.url}/#organization` },
          },
        ]}
      />

      <PageHeader
        eyebrow="About"
        title="A software studio for businesses in"
        highlight="Malaysia and India"
        intro={DEFINITION}
        crumbs={[
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ]}
      />

      <Sheet number="A-801" title="Studio" labelledBy="studio-title">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 id="studio-title" className="drawing-title text-[clamp(2rem,4vw,3.25rem)]">
              What we commit to
            </h2>
            <div className="mt-8">
              <NoteList notes={COMMITMENTS} />
            </div>
          </div>
          <aside className="lg:col-span-5" aria-label="Studio title block">
            <TitleBlock
              rows={[
                { label: "Name", value: SITE.legalName },
                { label: "Based", value: "Kuala Lumpur, Malaysia" },
                { label: "Clients in", value: "Malaysia and India" },
                {
                  label: "Services",
                  value: SERVICES.map((s, i) => (
                    <span key={s.slug}>
                      {i > 0 && " · "}
                      <Link href={`/services/${s.slug}`} className="underline underline-offset-4">
                        {s.title}
                      </Link>
                    </span>
                  )),
                },
                {
                  label: "Products",
                  value: products.map((p, i) => (
                    <span key={p.slug}>
                      {i > 0 && " · "}
                      <Link href={`/work/${p.slug}`} className="underline underline-offset-4">
                        {p.title}
                      </Link>
                    </span>
                  )),
                },
                { label: "Record", value: STATS.map((s) => `${s.value}${s.suffix} ${s.label.toLowerCase()}`).join(" · ") },
              ]}
            />
          </aside>
        </div>
      </Sheet>

      <Programme />

      <ClosingBrief
        number="A-899"
        title="Tell us what you're building"
        body="Five short questions. We reply within 24 hours with a plan, a timeline and a quote."
        from="about"
      />
    </>
  );
}
