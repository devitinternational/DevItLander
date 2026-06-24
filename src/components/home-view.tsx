"use client";

import dynamic from "next/dynamic";
import Hero from "@/components/hero";
import { StarsBackground } from "@/components/ui/stars-background";

const Services = dynamic(() => import("@/components/services"));
const Portfolio = dynamic(() => import("@/components/portfolio"));
const Process = dynamic(() => import("@/components/process"));

export default function HomeView() {
  return (
    <>
      <StarsBackground>
        <Hero />
      </StarsBackground>
      <Services />
      <Portfolio />
      <Process />
    </>
  );
}
