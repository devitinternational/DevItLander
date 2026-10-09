import type { Metadata } from "next";
import Contact from "@/components/contact";
import FaqList from "@/components/faq-list";
import PageHeader from "@/components/page-header";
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

      <PageHeader
        eyebrow="Get in touch"
        title="Ready When"
        highlight="You Are"
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ]}
      />

      <Contact />

      <section className="max-w-5xl mx-auto px-6 lg:px-8 pb-32">
        <h2 className="font-display font-bold text-3xl md:text-4xl tracking-tight text-center mb-12">
          Common <span className="text-[#fcbd1c]">questions</span>
        </h2>
        <FaqList faqs={FAQS} />
      </section>
    </>
  );
}
