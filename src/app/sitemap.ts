import type { MetadataRoute } from "next";
import { absoluteUrl, mainNav, guideNav } from "@/lib/site";
import { news, community } from "@/lib/data";
import { blogPosts } from "@/lib/blog";
import { howToArticles } from "@/lib/how-to";
import { itemLocations } from "@/lib/locations";
import { topicGuides } from "@/lib/topic-guides";

export default function sitemap(): MetadataRoute.Sitemap {
  // Hub pages change when content is added, so date them by the newest
  // article instead of the build time (which would flag every page as
  // modified on every deploy).
  const latestContent = new Date(
    Math.max(
      ...news.map((a) => new Date(a.updated ?? a.date).getTime()),
      ...community.map((p) => new Date(p.date).getTime()),
      ...blogPosts.map((p) => new Date(p.updated ?? p.date).getTime()),
      ...howToArticles.map((a) => new Date(a.updated).getTime()),
      ...Object.values(topicGuides).map((g) => new Date(g.updated).getTime()),
    ),
  );
  // Topic guides carry their own date, so one edit doesn't re-date the rest.
  const guideUpdated = new Map(
    Object.entries(topicGuides).map(([slug, g]) => [`/${slug}`, new Date(g.updated)]),
  );
  // Legal/about pages are edited rarely; bump this when they change.
  const staticPagesUpdated = new Date("2026-12-20");

  const pages: MetadataRoute.Sitemap = [...mainNav, ...guideNav].map((item) => ({
    url: absoluteUrl(item.href),
    lastModified: guideUpdated.get(item.href) ?? latestContent,
    changeFrequency:
      item.href === "/" || item.href === "/news" || item.href === "/community" ||
      item.href === "/blog"
        ? "daily"
        : "weekly",
    priority:
      item.href === "/"
        ? 1
        : item.href === "/release-date" || item.href === "/platforms" || item.href === "/money" || item.href === "/how-to" || item.href === "/cheats"
          ? 0.9
          : 0.8,
  }));

  const extraPages: MetadataRoute.Sitemap = [
    "/vehicles/picker",
    "/about",
    "/contact",
    "/privacy",
    "/terms",
  ].map((path) => ({
    url: absoluteUrl(path),
    lastModified: staticPagesUpdated,
    changeFrequency: "yearly",
    priority: 0.3,
  }));

  const articles: MetadataRoute.Sitemap = news.map((a) => ({
    url: absoluteUrl(`/news/${a.slug}`),
    lastModified: new Date(a.updated ?? a.date),
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  const communityPosts: MetadataRoute.Sitemap = community.map((p) => ({
    url: absoluteUrl(`/community/${p.slug}`),
    lastModified: new Date(p.date),
    changeFrequency: "monthly",
    priority: 0.5,
  }));

  const blog: MetadataRoute.Sitemap = blogPosts.map((p) => ({
    url: absoluteUrl(`/blog/${p.slug}`),
    lastModified: new Date(p.updated ?? p.date),
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  const locations: MetadataRoute.Sitemap = itemLocations.map((l) => ({
    url: absoluteUrl(`/locations/${l.slug}`),
    lastModified: new Date(l.updated),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const howTos: MetadataRoute.Sitemap = howToArticles.map((a) => ({
    url: absoluteUrl(`/how-to/${a.slug}`),
    lastModified: new Date(a.updated),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...pages, ...extraPages, ...articles, ...communityPosts, ...blog, ...howTos, ...locations];
}
