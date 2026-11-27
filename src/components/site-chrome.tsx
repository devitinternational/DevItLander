"use client";

import Navbar from "@/components/navbar";
import PageTransition from "@/components/page-transition";
import SheetMotion from "@/components/sheet/sheet-motion";

/**
 * Fixed chrome shared across every route: the register strip (with the
 * mobile brief bar) and the sheet-change wipe between routes. The old
 * magnetic cursor, scroll skew, grain overlay, scroll-to-top button and
 * booking modal were retired in the 2026-11 revamp; every CTA now opens the
 * project brief (see src/hooks/use-brief.ts).
 */
export default function SiteChrome() {
  return (
    <>
      <PageTransition />
      <Navbar />
      <SheetMotion />
    </>
  );
}
