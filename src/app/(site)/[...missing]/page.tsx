import { notFound } from "next/navigation";

/**
 * Catch-all inside the (site) group so unknown URLs render the designed
 * not-found page with the site layout, instead of Next's bare default 404
 * (the root has no layout of its own; it lives in this route group).
 */
export default function Missing() {
  notFound();
}
