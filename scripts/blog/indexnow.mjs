#!/usr/bin/env node
/**
 * IndexNow: tells Bing (and through it ChatGPT search and Copilot), Yandex,
 * Naver and Seznam that URLs changed, instead of waiting for a crawl.
 * Google doesn't use IndexNow; it reads the sitemap.
 *
 *   node scripts/blog/indexnow.mjs https://www.devitinternational.com/blogs/x ...
 *   node scripts/blog/indexnow.mjs --sitemap    # submit every URL in the live sitemap
 *
 * The key is public by design: search engines verify it by fetching
 * https://www.devitinternational.com/<KEY>.txt (public/<KEY>.txt in the repo).
 */
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

export const INDEXNOW_KEY = "9fc3619d5f08aa465752989f726dd590";
const SITE_URL = process.env.SITE_URL || "https://www.devitinternational.com";

/** Submits URLs on this host. Returns a status string; never throws. */
export async function indexNow(urls) {
  const urlList = [...new Set(urls)].filter((u) => u.startsWith(SITE_URL));
  if (!urlList.length) return "skipped (no URLs)";
  try {
    const res = await fetch("https://api.indexnow.org/indexnow", {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({
        host: new URL(SITE_URL).host,
        key: INDEXNOW_KEY,
        keyLocation: `${SITE_URL}/${INDEXNOW_KEY}.txt`,
        urlList,
      }),
    });
    // 200 = accepted, 202 = accepted pending key check; anything else is worth reading.
    return `${res.status} for ${urlList.length} URL(s)${res.ok ? "" : `: ${(await res.text()).slice(0, 200)}`}`;
  } catch (e) {
    return `failed: ${e.message}`;
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2);
  let urls = args.filter((a) => !a.startsWith("--"));
  if (args.includes("--sitemap")) {
    const xml = await (await fetch(`${SITE_URL}/sitemap.xml`)).text();
    urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  }
  console.log(`indexnow: ${await indexNow(urls)}`);
}
