#!/usr/bin/env node
/**
 * Checks every page in the sitemap for a <title> and meta description that
 * fit in search results: titles up to 60 characters (the " | GTA VI Base"
 * suffix included), descriptions between 70 and 160. Longer ones get cut off
 * in Google's snippet, and site audits flag them.
 *
 * Where to fix a long one: page metadata (pageMetadata in each page.tsx), or
 * the seoTitle / metaTitle / summary fields in src/lib (how-to, news,
 * community, blog). Keep page titles to about 46 characters before the suffix.
 *
 * Usage: npm run check:seo                        (the live site)
 *        npm run check:seo http://localhost:4173  (a local build)
 * Exits with 1 if any page is out of range.
 */
const origin = (process.argv[2] || "https://www.gtavibase.com").replace(/\/+$/, "");
const TITLE_MAX = 60;
const DESC_MIN = 70;
const DESC_MAX = 160;

const decode = (s) =>
  s
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");

// The live site answers bursts with 429 Too Many Requests: wait and try again.
async function get(url) {
  for (let attempt = 0; ; attempt++) {
    const res = await fetch(url);
    if (res.status !== 429 || attempt === 4) return res;
    const wait = Number(res.headers.get("retry-after")) || 2 ** attempt * 2;
    await new Promise((r) => setTimeout(r, wait * 1000));
  }
}

const sitemapRes = await get(`${origin}/sitemap.xml`).catch((e) => {
  console.log(`Could not reach ${origin}: ${e.cause?.code ?? e.message}`);
  process.exit(1);
});
if (!sitemapRes.ok) {
  console.log(`Could not read ${origin}/sitemap.xml: HTTP ${sitemapRes.status}`);
  process.exit(1);
}
const sitemap = await sitemapRes.text();
const paths = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(
  (m) => new URL(m[1]).pathname,
);
if (!paths.length) {
  console.log(`${origin}/sitemap.xml lists no pages.`);
  process.exit(1);
}

const problems = [];
let next = 0;
async function worker() {
  while (next < paths.length) {
    const path = paths[next++];
    const res = await get(origin + path);
    if (!res.ok) {
      problems.push(`${path}: HTTP ${res.status}`);
      continue;
    }
    const html = await res.text();
    const title = decode(html.match(/<title[^>]*>([\s\S]*?)<\/title>/)?.[1] ?? "");
    const desc = decode(html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? "");
    if (title.length > TITLE_MAX) problems.push(`${path}: title is ${title.length} characters (max ${TITLE_MAX}): ${title}`);
    if (desc.length > DESC_MAX || desc.length < DESC_MIN)
      problems.push(`${path}: description is ${desc.length} characters (${DESC_MIN}-${DESC_MAX}): ${desc}`);
  }
}
// Fewer requests at once against the live site than a local build.
const workers = /^https?:\/\/(localhost|127\.0\.0\.1)/.test(origin) ? 8 : 3;
await Promise.all(Array.from({ length: workers }, worker));

if (problems.length) {
  console.log(problems.sort().join("\n"));
  console.log(`\n${problems.length} problem(s) on ${paths.length} pages.`);
  process.exit(1);
}
console.log(`All ${paths.length} pages have a title of ${TITLE_MAX} characters or less and a description of ${DESC_MIN}-${DESC_MAX}.`);
