"use client";

import { useCallback } from "react";
import { useRouter } from "next/navigation";
import { create } from "zustand";
import { scrollToSection } from "@/lib/gsap";
import { track } from "@/lib/track";

/** What the visitor is building. Order = how the chips render. */
export const PROJECT_TYPES = [
  { id: "website", label: "Website" },
  { id: "web-app", label: "Web app" },
  { id: "mobile-app", label: "Mobile app" },
  { id: "brand", label: "Brand identity" },
  { id: "seo", label: "SEO & AEO" },
] as const;

export type ProjectType = (typeof PROJECT_TYPES)[number]["id"];

export function isProjectType(v: unknown): v is ProjectType {
  return PROJECT_TYPES.some((t) => t.id === v);
}

type BriefStore = {
  /** Pre-selected project type, set by any "start a brief" entry point. */
  type: ProjectType | null;
  /** Bumps on every entry so the form can react even if type is unchanged. */
  nonce: number;
  from: string | null;
  preset: (type: ProjectType | null, from: string) => void;
};

export const useBriefStore = create<BriefStore>((set) => ({
  type: null,
  nonce: 0,
  from: null,
  preset: (type, from) => set((s) => ({ type, from, nonce: s.nonce + 1 })),
}));

/**
 * One entry point for every CTA on the site. On a page that renders the brief
 * (#brief), it presets the type and scrolls there; elsewhere it routes to
 * /contact with the type in the query string.
 */
export function useStartBrief() {
  const router = useRouter();
  const preset = useBriefStore((s) => s.preset);

  return useCallback(
    (from: string, type: ProjectType | null = null) => {
      track("cta_click", { from, ...(type ? { type } : {}) });
      if (typeof document !== "undefined" && document.getElementById("brief")) {
        preset(type, from);
        scrollToSection("#brief", 24);
        return;
      }
      const q = type ? `?type=${type}` : "";
      router.push(`/contact${q}#brief`);
    },
    [preset, router]
  );
}
