"use client";

/** Heavier GSAP plugins, registered only by the components that use them. */
import { gsap } from "gsap";
import { SplitText } from "gsap/SplitText";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";

if (typeof window !== "undefined") gsap.registerPlugin(SplitText, DrawSVGPlugin);

export { SplitText, DrawSVGPlugin };
