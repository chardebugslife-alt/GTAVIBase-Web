import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site";

/** AI training and bulk-scraping crawlers. AI search and answer bots (e.g.
 *  OAI-SearchBot, ChatGPT-User, PerplexityBot, Claude-SearchBot) are left
 *  allowed so the site can be cited; see the Terms page and /ai.txt. */
const aiCrawlers = [
  "GPTBot",
  "ClaudeBot",
  "Claude-Web",
  "anthropic-ai",
  "Google-Extended",
  "Google-CloudVertexBot",
  "GoogleOther",
  "Applebot-Extended",
  "CCBot",
  "Bytespider",
  "Amazonbot",
  "meta-externalagent",
  "FacebookBot",
  "cohere-ai",
  "Diffbot",
  "ImagesiftBot",
  "Omgilibot",
  "PetalBot",
  "Timpibot",
  "ai2bot",
  "Scrapy",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: aiCrawlers, disallow: "/" },
    ],
    sitemap: absoluteUrl("/sitemap.xml"),
    host: absoluteUrl(),
  };
}
