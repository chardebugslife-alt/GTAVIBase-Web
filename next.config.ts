import type { NextConfig } from "next";
import { retiredNews, retiredCommunity, retiredBlog } from "./src/lib/retired";

/**
 * Security response headers applied to every route. These are framework- and
 * ad-safe (they don't touch script/style sources, so AdSense, YouTube embeds
 * and Vercel Analytics keep working). A full Content-Security-Policy is left as
 * follow-up work — it needs Google's maintained AdSense/YouTube source lists
 * and should be shipped in report-only mode first.
 */
const securityHeaders = [
  // Force HTTPS for two years, including subdomains, and allow preload-list
  // inclusion. Safe because the site is HTTPS-only in production.
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  // Stop browsers from MIME-sniffing responses away from their declared type.
  { key: "X-Content-Type-Options", value: "nosniff" },
  // Send only the origin on cross-origin navigations; full URL same-origin.
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  // Disallow the site being framed elsewhere (clickjacking / ad-fraud wrappers).
  // Note: this governs OUR pages being framed, not the YouTube iframes we embed.
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  // Deny powerful device APIs the site never uses.
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), browsing-topics=()",
  },
];

type Redirect = { source: string; destination: string; permanent: boolean };

/**
 * Point every redirect straight at its final page. Retired pages were folded
 * into pages that were later retired themselves, which left 2-hop chains
 * (e.g. the festival article -> a community post -> /community). Crawlers
 * follow a single hop more reliably, and visitors get there faster.
 */
function collapseChains(list: Redirect[]): Redirect[] {
  const next = new Map(list.map((r) => [r.source, r.destination]));
  return list.map((r) => {
    let destination = r.destination;
    const seen = new Set([r.source]);
    while (next.has(destination) && !seen.has(destination)) {
      seen.add(destination);
      destination = next.get(destination)!;
    }
    return { ...r, destination };
  });
}

const nextConfig: NextConfig = {
  // Don't advertise the framework (and its version) in every response.
  poweredByHeader: false,
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      // Our content is not licensed for AI training, scraping or agent use.
      {
        source: "/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noai, noimageai" }],
      },
      // Map tiles and pin icons never change at the same URL: cache for a year.
      {
        source: "/map-tiles-game/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
      {
        source: "/map-icons/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
      // Marker data: serve from cache for a day, refresh in the background.
      {
        source: "/data/map.json",
        headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }],
      },
    ];
  },
  // Permanent redirects for pages consolidated into deeper pillar articles, so
  // old inbound links and any indexed URLs keep working (301, preserving SEO).
  async redirects() {
    return collapseChains([
      ...Object.entries(retiredNews).map(([slug, destination]) => ({ source: `/news/${slug}`, destination, permanent: true })),
      ...Object.entries(retiredCommunity).map(([slug, destination]) => ({ source: `/community/${slug}`, destination, permanent: true })),
      ...Object.entries(retiredBlog).map(([slug, destination]) => ({ source: `/blog/${slug}`, destination, permanent: true })),
      {
        // The pre-launch guide hub promised "full guide November 19" for
        // questions it never answered; the real step-by-step guides live on
        // /how-to and the facts on /editions, /platforms and /release-date.
        source: "/guides",
        destination: "/how-to",
        permanent: true,
      },
      {
        // The item-locations hub held one card; it is now a section of the
        // How-To hub. Individual /locations/<slug> guides are unchanged.
        source: "/locations",
        destination: "/how-to",
        permanent: true,
      },
      {
        // Map & Setting was folded into the interactive map.
        source: "/setting",
        destination: "/map",
        permanent: true,
      },
      {
        source: "/news/release-date-set",
        destination: "/release-date",
        permanent: true,
      },
      {
        source: "/news/release-date-november-2026",
        destination: "/release-date",
        permanent: true,
      },
      {
        source: "/news/platforms-and-editions",
        destination: "/platforms",
        permanent: true,
      },
      {
        source: "/news/trailer-1-released",
        destination: "/news/trailer-2-released",
        permanent: true,
      },
      {
        source: "/community/story-length-75-hour-leak",
        destination: "/community/lucia-and-jason-ending-theories",
        permanent: true,
      },
      {
        source: "/community/how-long-should-the-story-be",
        destination: "/community/lucia-and-jason-ending-theories",
        permanent: true,
      },
      {
        source: "/community/launch-week-contract-meme",
        destination: "/community/is-gta6-a-100-dollar-game",
        permanent: true,
      },
      {
        // Leak coverage was withdrawn; send it to the official footage instead.
        source: "/community/august-2026-gameplay-leak",
        destination: "/news/extended-look-netflix-premiere",
        permanent: true,
      },
      {
        source: "/community/vice-city-secret-messages",
        destination: "/community/trailer-2-hidden-details",
        permanent: true,
      },
    ]);
  },
  images: {
    // Game imagery is hotlinked from Rockstar Games' own domains, plus the
    // press stills credited on the vehicles page.
    remotePatterns: [
      {
        // Our own R2 bucket, which hosts copies of the artwork below
        // (see NEXT_PUBLIC_MEDIA_BASE and scripts/upload-media.sh).
        protocol: "https",
        hostname: "media.gtavibase.com",
      },
      { protocol: "https", hostname: "www.rockstargames.com", pathname: "/VI/**" },
      {
        protocol: "https",
        hostname: "media-rockstargames-com.akamaized.net",
        pathname: "/tina-uploads/**",
      },
      {
        // Rockstar Store edition artwork (Contentful space h1rqp7q66d54).
        protocol: "https",
        hostname: "images.ctfassets.net",
        pathname: "/h1rqp7q66d54/**",
      },
      {
        // Thumbnails of our own YouTube videos (item-location cards).
        protocol: "https",
        hostname: "i.ytimg.com",
        pathname: "/vi/**",
      },
      {
        // GTA VI stills from Red Bull's vehicle roundup, credited and linked
        // on /vehicles. The underlying imagery is Rockstar's.
        protocol: "https",
        hostname: "img.redbull.com",
        pathname: "/images/**",
      },
    ],
  },
};

export default nextConfig;
