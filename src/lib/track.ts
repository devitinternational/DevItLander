import { track as vercelTrack } from "@vercel/analytics";

/**
 * Funnel events. One vocabulary for every CTA so Vercel Web Analytics can show
 * the brief → call funnel end to end. Keep property values low-cardinality
 * (no free text, no emails).
 */
export type FunnelEvent =
  | "cta_click" // any "start a brief" entry point; props: { from }
  | "brief_open" // brief UI shown; props: { from, prefill? }
  | "brief_step" // step completed; props: { step, value? }
  | "brief_submit" // brief stored + emailed; props: { type, budget, timeline }
  | "brief_error" // submit failed; props: { step }
  | "call_booked" // scheduler confirmed a slot
  | "whatsapp_click" // props: { from }
  | "email_click"; // props: { from }

export function track(event: FunnelEvent, props?: Record<string, string | number | boolean>) {
  try {
    vercelTrack(event, props);
  } catch {
    /* analytics must never break the UI */
  }
}
