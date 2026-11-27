import type { Metadata } from "next";
import PageHeader from "@/components/page-header";
import { Sheet } from "@/components/sheet/primitives";
import { TermsPolicyContent } from "@/components/legal-content";
import { pageMeta, breadcrumbLd, JsonLd } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Terms & Conditions",
  description: "The terms that govern use of devitinternational.com, operated by DevIt International, Kuala Lumpur, Malaysia.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Terms", path: "/terms" },
        ])}
      />
      <PageHeader
        eyebrow="Legal"
        title="Terms and conditions"
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Terms", path: "/terms" },
        ]}
      />
      <Sheet number="L-002" title="Terms" labelledBy="terms-body">
        <div id="terms-body" className="max-w-[70ch] text-muted-foreground [&_a]:text-dim [&_a]:underline">
          <TermsPolicyContent />
        </div>
      </Sheet>
    </>
  );
}
