import { absoluteUrl, siteConfig } from "@/lib/site";
import { news } from "@/lib/data";

export const dynamic = "force-static";

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** RSS 2.0 feed of news articles, for readers, aggregators and AI crawlers. */
export function GET() {
  const items = [...news]
    .sort((a, b) => (b.updated ?? b.date).localeCompare(a.updated ?? a.date))
    .slice(0, 30)
    .map((a) => {
      const url = absoluteUrl(`/news/${a.slug}`);
      return `<item><title>${esc(a.title)}</title><link>${url}</link><guid isPermaLink="true">${url}</guid><pubDate>${new Date(a.updated ?? a.date).toUTCString()}</pubDate><description>${esc(a.summary)}</description></item>`;
    })
    .join("");
  const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>${esc(siteConfig.name)} News</title><link>${siteConfig.url}</link><description>${esc(siteConfig.description)}</description><language>en-us</language><atom:link href="${absoluteUrl("/feed.xml")}" rel="self" type="application/rss+xml"/>${items}</channel></rss>`;
  return new Response(xml, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
