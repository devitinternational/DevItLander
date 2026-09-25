/**
 * Minimal Sanity HTTP client for the blog scripts. Plain fetch, no SDK, so the
 * scripts run anywhere Node 18+ runs.
 *
 * Connection values mirror src/sanity/env.ts. The write token is read from the
 * environment or from .env.local / .env at the repo root (both gitignored).
 */
import { readFileSync, existsSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { createHmac } from "node:crypto";

const ROOT = resolve(fileURLToPath(import.meta.url), "../../..");

function loadEnvFiles() {
  for (const name of [".env.local", ".env"]) {
    const p = join(ROOT, name);
    if (!existsSync(p)) continue;
    for (const line of readFileSync(p, "utf8").split(/\r?\n/)) {
      const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
      if (m && process.env[m[1]] === undefined) process.env[m[1]] = m[2].replace(/^["']|["']$/g, "");
    }
  }
}
loadEnvFiles();

export const projectId =
  process.env.SANITY_STUDIO_PROJECT_ID || process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "7fbeyzla";
export const dataset =
  process.env.SANITY_STUDIO_DATASET || process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
const apiVersion = "v2026-09-08";
const SITE_URL = process.env.SITE_URL || "https://www.devitinternational.com";

const base = `https://${projectId}.api.sanity.io/${apiVersion}/data`;

export function token() {
  return process.env.SANITY_API_WRITE_TOKEN || process.env.SANITY_API_TOKEN || "";
}

export async function query(groq, params = {}) {
  const url = new URL(`${base}/query/${dataset}`);
  url.searchParams.set("query", groq);
  for (const [k, v] of Object.entries(params)) url.searchParams.set(`$${k}`, JSON.stringify(v));
  const headers = token() ? { Authorization: `Bearer ${token()}` } : {};
  const res = await fetch(url, { headers });
  if (!res.ok) throw new Error(`Sanity query failed: ${res.status} ${await res.text()}`);
  return (await res.json()).result;
}

export async function mutate(mutations) {
  if (!token()) {
    throw new Error(
      "No SANITY_API_WRITE_TOKEN. Create an Editor token at sanity.io/manage → project → API → Tokens, " +
        "then put SANITY_API_WRITE_TOKEN=... in .env.local."
    );
  }
  const res = await fetch(`${base}/mutate/${dataset}?returnIds=true&visibility=sync`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${token()}` },
    body: JSON.stringify({ mutations }),
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(`Sanity mutate failed: ${res.status} ${JSON.stringify(json)}`);
  return json;
}

/**
 * Busts the site's `blogs` cache tag by calling /api/revalidate with a Sanity-
 * style signature (base64url HMAC-SHA256 of `${ms}.${body}`, as @sanity/webhook
 * computes it). Only needed when the Sanity webhook isn't configured; with it,
 * publishing revalidates on its own. Returns a status string, never throws.
 */
export async function revalidateSite() {
  const secret = process.env.SANITY_REVALIDATE_SECRET;
  if (!secret) return "skipped (no SANITY_REVALIDATE_SECRET; relies on the Sanity webhook)";
  const body = JSON.stringify({ _type: "blog" });
  const t = Date.now();
  const sig = createHmac("sha256", secret).update(`${t}.${body}`).digest("base64url");
  try {
    const res = await fetch(`${SITE_URL}/api/revalidate`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "sanity-webhook-signature": `t=${t},v1=${sig}` },
      body,
    });
    return `${res.status} ${await res.text()}`;
  } catch (e) {
    return `failed: ${e.message}`;
  }
}
