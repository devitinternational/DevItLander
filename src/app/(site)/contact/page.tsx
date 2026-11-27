import type { Metadata } from "next";
import Brief from "@/components/brief/brief";
import { Sheet } from "@/components/sheet/primitives";
import ContactChannels from "@/components/contact-channels";
import { FAQS, SITE } from "@/lib/site";
import { pageMeta, breadcrumbLd, faqLd, JsonLd } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Contact Us: Start a Web or App Project",
  description:
    "Tell us about your website, app or brand project in Malaysia or India: what it's for, your timeline and budget. We reply within 24 hours.",
  path: "/contact",
  keywords: ["contact DevIt", "hire software studio", "start a project", "book a call"],
});

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Contact", path: "/contact" },
          ]),
          faqLd(FAQS),
          {
            "@context": "https://schema.org",
            "@type": "ContactPage",
            url: `${SITE.url}/contact`,
            name: "Contact DevIt",
          },
        ]}
      />

      <Sheet id="brief" number="A-500" title="Brief" tone="trace" labelledBy="brief-title" className="pt-[4.25rem] lg:pt-[4.75rem]">
        <Brief heading="Tell us what you're building" headingLevel="h1" />
      </Sheet>

      <Sheet number="A-501" title="Contact" labelledBy="channels-title">
        <ContactChannels />
        <div className="mt-16 border-t-[1.5px] rule-ink pt-10">
          <h2 className="drawing-title text-[clamp(1.75rem,3.4vw,2.75rem)]">Before you write</h2>
          <ol className="mt-8 grid gap-x-12 md:grid-cols-2">
            {FAQS.map((f, i) => (
              <li key={f.question} className="grid grid-cols-[2rem_1fr] border-b rule-hair py-5">
                <span aria-hidden className="font-display font-extrabold text-muted-foreground">{i + 1}.</span>
                <div>
                  <h3 className="font-display text-lg font-bold leading-snug">{f.question}</h3>
                  <p className="mt-1.5 leading-relaxed text-muted-foreground">{f.answer}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Sheet>
    </>
  );
}
