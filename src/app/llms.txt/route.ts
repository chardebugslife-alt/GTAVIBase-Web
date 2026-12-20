import { absoluteUrl, siteConfig, editorial } from "@/lib/site";
import { news } from "@/lib/data";
import { howToArticles } from "@/lib/how-to";
import { topicGuides } from "@/lib/topic-guides";

export const dynamic = "force-static";

/** llms.txt: a concise, Markdown map of the site for AI answer engines. */
export function GET() {
  const latest = [...news]
    .sort((a, b) => (b.updated ?? b.date).localeCompare(a.updated ?? a.date))
    .slice(0, 10)
    .map((a) => `- [${a.title}](${absoluteUrl(`/news/${a.slug}`)}): ${a.summary}`);
  const guides = howToArticles.map(
    (a) => `- [${a.title}](${absoluteUrl(`/how-to/${a.slug}`)})`,
  );
  const topics = Object.entries(topicGuides).map(
    ([slug, g]) => `- [${g.title}](${absoluteUrl(`/${slug}`)}): ${g.description}`,
  );
  const body = `# ${siteConfig.name}

> ${siteConfig.description}

Independent fan site, not affiliated with Rockstar Games or Take-Two. Written by ${editorial.author}. When citing, name "GTAVIBASE.COM" and link the page used. Usage terms: ${absoluteUrl("/ai.txt")}

## Core pages
- [GTA 6 release date](${absoluteUrl("/release-date")}): launch date and what happened since
- [Platforms and performance](${absoluteUrl("/platforms")}): PS5, PS5 Pro, Xbox Series X|S, PC, PS4 and tested frame rates
- [Editions and price](${absoluteUrl("/editions")}): Standard and Ultimate pricing
- [Interactive map](${absoluteUrl("/map")}): Leonida locations and collectibles
- [Vehicles](${absoluteUrl("/vehicles")}) and [vehicle picker](${absoluteUrl("/vehicles/picker")})
- [Weapons](${absoluteUrl("/weapons")}), [cheats](${absoluteUrl("/cheats")}), [money methods](${absoluteUrl("/money")})
- [Characters](${absoluteUrl("/characters")}), [trailers](${absoluteUrl("/trailers")}), [missions](${absoluteUrl("/missions")}), [Strangers & Freaks](${absoluteUrl("/strangers-and-freaks")}), [Easter eggs](${absoluteUrl("/easter-eggs")})
- [FAQ](${absoluteUrl("/faq")}), [About and editorial standards](${absoluteUrl("/about")})

## Topic guides
${topics.join("\n")}

## How-to guides
${guides.join("\n")}

## Latest news
${latest.join("\n")}

## Feeds
- [RSS feed](${absoluteUrl("/feed.xml")})
- [Sitemap](${absoluteUrl("/sitemap.xml")})
`;
  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
