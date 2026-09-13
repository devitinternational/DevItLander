/**
 * Shared Sanity connection settings, read by BOTH the Next app and the
 * standalone Studio.
 *
 * The two toolchains expose env vars differently: Next inlines `NEXT_PUBLIC_*`,
 * while the Sanity CLI only inlines `SANITY_STUDIO_*`. So each value checks both
 * prefixes and then falls back to a literal. That's safe here — the project id
 * and dataset name are public identifiers that ship in every client bundle
 * anyway, not secrets. The only real secret (the webhook signing key) lives in
 * SANITY_REVALIDATE_SECRET and is never imported here.
 */
export const projectId =
  process.env.SANITY_STUDIO_PROJECT_ID ||
  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ||
  "7fbeyzla";

export const dataset =
  process.env.SANITY_STUDIO_DATASET ||
  process.env.NEXT_PUBLIC_SANITY_DATASET ||
  "production";

export const apiVersion =
  process.env.SANITY_STUDIO_API_VERSION ||
  process.env.NEXT_PUBLIC_SANITY_API_VERSION ||
  "2026-09-08";
