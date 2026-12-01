import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/page-header";
import ClosingBrief from "@/components/closing-brief";
import { Sheet, BrowserFrame } from "@/components/sheet/primitives";
import { ArrowRight } from "@/components/sheet/icons";
import { INDUSTRIES, PROJECTS } from "@/lib/site";
import { img } from "@/lib/images";
import { pageMeta, breadcrumbLd, JsonLd } from "@/lib/seo";
import { collectionLd } from "@/lib/collection-ld";

export const metadata: Metadata = pageMeta({
  title: "Industries: Clinics, Schools & Tuition Centres",
  description:
    "Websites and software for clinics, schools and preschools, and tuition centres in Malaysia and India, each backed by a live project we built.",
  path: "/industries",
  keywords: ["clinic website design", "school website design", "tuition centre software", "Malaysia", "India"],
});

export default function IndustriesPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Industries", path: "/industries" },
          ]),
          collectionLd({
            path: "/industries",
            name: "Industries DevIt International builds for",
            items: INDUSTRIES.map((i) => ({ name: i.name, path: `/industries/${i.slug}` })),
          }),
        ]}
      />

      <PageHeader
        eyebrow="Industries"
        title="Websites and software for"
        highlight="clinics, schools and tuition centres"
        intro="Every industry page here is backed by a live project we built, so you can check the work before you write to us."
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Industries", path: "/industries" },
        ]}
      />

      <Sheet number="A-901" title="Industries" labelledBy="industries-list">
        <h2 id="industries-list" className="sr-only">
          Industries
        </h2>
        <ol className="[@media(hover:hover)]:[&:has(.layer:hover)_.layer:not(:hover)]:opacity-40">
          {INDUSTRIES.map((ind) => {
            const p = PROJECTS.find((x) => x.slug === ind.caseSlugs[0]);
            return (
              <li key={ind.slug} className="layer grid gap-8 border-b rule-hair py-12 transition-opacity duration-300 first:pt-0 last:border-b-0 lg:grid-cols-12 lg:gap-12">
                <div className="lg:col-span-6">
                  <h3 className="drawing-title text-3xl md:text-5xl">
                    <Link href={`/industries/${ind.slug}`} className="hover:underline">
                      {ind.name}
                    </Link>
                  </h3>
                  <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">{ind.intro}</p>
                  <Link href={`/industries/${ind.slug}`} className="btn btn-ink mt-8">
                    {ind.name} <ArrowRight />
                  </Link>
                </div>
                {p && (
                  <Link href={`/work/${p.slug}`} className="block lg:col-span-6" aria-label={`${p.title} case study`}>
                    <BrowserFrame
                      src={img(p.shots?.desktop ?? p.image)}
                      alt={`${p.title} website`}
                      url={(p.link ?? "").replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}
                      sizes="(min-width: 1024px) 45vw, 92vw"
                    />
                    <span className="annot mt-3 block text-[10px] text-muted-foreground">
                      Case study · {p.title} · {p.location}
                    </span>
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
        <p className="mt-10 border-t rule-hair pt-6 text-muted-foreground">
          Running a shop or e-commerce brand? We build Shopify and custom stores too.{" "}
          <Link href="/services/web-development" className="font-semibold text-foreground underline underline-offset-4">
            See web development
          </Link>
          .
        </p>
      </Sheet>

      <ClosingBrief
        number="A-999"
        title="Your industry not listed?"
        body="Most of what we build is for small and mid-sized businesses. Tell us about yours in the brief."
        from="industries_hub"
      />
    </>
  );
}
