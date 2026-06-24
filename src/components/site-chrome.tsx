"use client";

import dynamic from "next/dynamic";
import { type ReactNode } from "react";
import Navbar from "@/components/navbar";
import ScrollToTop from "@/components/scroll-to-top";

const Footer = dynamic(() => import("@/components/footer"));

export default function SiteChrome({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navbar />
      {children}
      <Footer />
      <ScrollToTop />
    </div>
  );
}
