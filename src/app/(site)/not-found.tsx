import type { Metadata } from "next";
import Link from "next/link";
import { Sheet, Stamp } from "@/components/sheet/primitives";
import { ArrowLeft, ArrowRight } from "@/components/sheet/icons";
import { NAV_LINKS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Page Not Found",
  description:
    "The page you're looking for doesn't exist or has moved. Head back to the DevIt home page or explore our services, work, and blogs.",
  // 404s should never be indexed, and must not claim the home canonical.
  robots: { index: false, follow: true },
  alternates: { canonical: undefined },
};

export default function NotFound() {
  return (
    <Sheet number="A-404" title="Missing" labelledBy="nf-title" className="pt-[4.25rem] lg:pt-[4.75rem]">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Stamp sub="Error 404">Sheet missing</Stamp>
          <h1 id="nf-title" className="drawing-title mt-8 text-[clamp(2.5rem,6vw,5rem)]">
            This sheet isn&apos;t in the set
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
            The page doesn&apos;t exist or has moved. Pick a sheet from the register, or go back to the cover.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="/" className="btn btn-ink">
              <ArrowLeft /> Back to the cover
            </Link>
            <Link href="/contact" className="btn btn-line">
              Start a brief
            </Link>
          </div>
        </div>
        <nav aria-label="Drawing register" className="lg:col-span-5">
          <ul className="border-t-[1.5px] rule-ink">
            {NAV_LINKS.map((l) => (
              <li key={l.href} className="border-b rule-hair">
                <Link href={l.href} className="flex items-center justify-between py-4 font-display text-xl font-bold hover:underline">
                  {l.label} <ArrowRight />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </Sheet>
  );
}
