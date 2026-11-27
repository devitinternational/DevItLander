import type { Metadata } from "next";
import PageHeader from "@/components/page-header";
import ClosingBrief from "@/components/closing-brief";
import CaseList from "@/components/sheet/case-list";
import { Sheet } from "@/components/sheet/primitives";
import { CLIENTS, PROJECTS } from "@/lib/site";
import { pageMeta, breadcrumbLd, JsonLd } from "@/lib/seo";
import { collectionLd } from "@/lib/collection-ld";

export const metadata: Metadata = pageMeta({
  title: "Our Work: Web & App Case Studies",
  description:
    "Case studies from DevIt: a Bengaluru errands marketplace, a tuition centre platform, clinic and school websites, and a developer internship platform, in Malaysia and India.",
  path: "/work",
  keywords: ["software portfolio", "case studies", "web development projects", "app development work"],
});

export default function WorkPage() {
  const clients = PROJECTS.filter((p) => p.owner === "client");
  const products = PROJECTS.filter((p) => p.owner === "product");

  return (
    <>
      <JsonLd
        data={[
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Work", path: "/work" },
          ]),
          collectionLd({
            path: "/work",
            name: "DevIt International case studies",
            items: PROJECTS.map((p) => ({ name: p.title, path: `/work/${p.slug}` })),
          }),
        ]}
      />

      <PageHeader
        eyebrow="Work"
        title="Websites and apps we have"
        highlight="shipped"
        intro={`${PROJECTS.length} live projects: ${clients.length} built for clients and ${products.length} of our own products, across Malaysia and India. Every one links to the live site.`}
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Work", path: "/work" },
        ]}
      />

      <Sheet number="A-201" title="Client work" labelledBy="client-work">
        <h2 id="client-work" className="drawing-title border-b-[1.5px] rule-ink pb-6 text-[clamp(2rem,4vw,3.25rem)]">
          Built for clients
        </h2>
        <CaseList projects={clients} />
        <p className="annot mt-8 text-[10px] text-muted-foreground">
          Also on the register: {CLIENTS.filter((c) => !c.slug).map((c) => `${c.name} (${c.sector}, ${c.location})`).join(" · ")}
        </p>
      </Sheet>

      <Sheet number="A-202" title="Our products" labelledBy="our-products">
        <h2 id="our-products" className="drawing-title border-b-[1.5px] rule-ink pb-6 text-[clamp(2rem,4vw,3.25rem)]">
          Our own products
        </h2>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
          We build and run these ourselves, which is how we know what a product needs after launch.
        </p>
        <CaseList projects={products} />
      </Sheet>

      <ClosingBrief
        number="A-299"
        title="Want yours on this sheet?"
        body="Send the brief. We reply within 24 hours with a plan, a timeline and a quote."
        from="work_hub"
      />
    </>
  );
}
