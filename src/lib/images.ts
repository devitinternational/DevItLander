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
};

export function img(key: string): StaticImageData {
  return IMAGES[key] ?? branding;
}
