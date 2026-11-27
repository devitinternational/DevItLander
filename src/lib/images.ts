/**
 * Image registry — maps the string keys used in `site.ts` to imported
 * StaticImageData. Kept separate from the data module so `site.ts` stays
 * pure data (importable from Server Components that generate metadata).
 *
 * Client/display components import this; metadata/schema code does not.
 */
import type { StaticImageData } from "next/image";

import branding from "@/assets/images/branding.jpeg";
import web from "@/assets/images/web.jpeg";
import mobile from "@/assets/images/mobile.jpeg";
import seo from "@/assets/images/seo.jpeg";
import mediviron from "@/assets/images/project-healthsync.png";
import cradle from "@/assets/images/cradle.png";
import codeChoreo from "@/assets/images/CodeChoreo.jpeg";
import gatePass from "@/assets/images/gatepass.jpeg";
import devitlearn from "@/assets/images/devitlearn.jpg";
import duebox from "@/assets/images/duebox.png";
import sedge from "@/assets/images/sedge.png";
// Viewport captures of live sites (desktop 1440x900, mobile 390x844 @2x), 2026-11-27.
import karaoDesktop from "@/assets/images/shots/karao-desktop.png";
import karaoMobile from "@/assets/images/shots/karao-mobile.png";
import dueboxDesktop from "@/assets/images/shots/duebox-desktop.png";
import dueboxMobile from "@/assets/images/shots/duebox-mobile.png";
import medivironDesktop from "@/assets/images/shots/mediviron-desktop.png";
import medivironMobile from "@/assets/images/shots/mediviron-mobile.png";
import cradleDesktop from "@/assets/images/shots/cradle-desktop.png";
import sedgeDesktop from "@/assets/images/shots/sedge-desktop.png";
import sedgeMobile from "@/assets/images/shots/sedge-mobile.png";
import devitlearnDesktop from "@/assets/images/shots/devitlearn-desktop.png";
import devitlearnMobile from "@/assets/images/shots/devitlearn-mobile.png";

export const IMAGES: Record<string, StaticImageData> = {
  branding,
  web,
  mobile,
  seo,
  mediviron,
  cradle,
  codeChoreo,
  gatePass,
  devitlearn,
  duebox,
  sedge,
  karaoDesktop,
  karaoMobile,
  dueboxDesktop,
  dueboxMobile,
  medivironDesktop,
  medivironMobile,
  cradleDesktop,
  sedgeDesktop,
  sedgeMobile,
  devitlearnDesktop,
  devitlearnMobile,
};

export function img(key: string): StaticImageData {
  return IMAGES[key] ?? branding;
}
