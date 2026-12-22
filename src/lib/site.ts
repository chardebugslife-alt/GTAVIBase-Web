/**
 * Central site configuration. Keep all canonical strings (URL, name, social
 * handles) here so metadata, JSON-LD, sitemap and UI stay in sync.
 */

export const siteConfig = {
  name: "GTA VI Base",
  shortName: "GTAVIBase",
  // Override at build/deploy time with NEXT_PUBLIC_SITE_URL.
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.gtavibase.com").replace(
    /\/$/,
    "",
  ),
  tagline: "Your information hub for Grand Theft Auto VI",
  description:
    "Independent GTA 6 guide: step-by-step how-tos with our own screenshots, an interactive Leonida map, vehicle and weapon databases, cheats and missions.",
  locale: "en_US",
  // The real X account (see socialLinks). Drives twitter:site / twitter:creator.
  twitter: "@avrggmryt",
  keywords: [
    "GTA VI",
    "GTA 6",
    "Grand Theft Auto VI",
    "GTA 6 release date",
    "GTA VI characters",
    "Lucia and Jason",
    "Vice City",
    "Leonida",
    "Rockstar Games",
    "GTA 6 trailer",
    "GTA VI platforms",
    "GTA 6 Base",
    "GTA VI Base",
    "GTAVIBase",
  ],
} as const;

/** Confirmed, citable facts about the game. Single source of truth for the UI
 *  and the VideoGame structured data. */
export const gameFacts = {
  title: "Grand Theft Auto VI",
  developer: "Rockstar Games",
  publisher: "Rockstar Games",
  genre: ["Action-adventure", "Open world"],
  // Announced release date (delayed from May 26, 2026 on Nov 6, 2025).
  releaseDate: "2026-11-19",
  releaseDateLabel: "November 19, 2026",
  platforms: ["PlayStation 5", "Xbox Series X", "Xbox Series S"],
  gameMode: ["SinglePlayer"],
  setting: "State of Leonida (Vice City)",
} as const;

/**
 * Editorial identity. Fan-run sites still need clear authorship and an editorial
 * process to satisfy E-E-A-T (Experience, Expertise, Authoritativeness, Trust).
 * We use a truthful team identity and a real, stated process rather than a
 * fabricated named author with invented credentials.
 */
export const editorial = {
  author: "The GTA VI Base Editorial Team",
  authorSlug: "editorial-team",
  role: "Grand Theft Auto VI news & guides",
  /** Shown on article bylines and the About page. */
  bio:
    "GTA VI Base is written and maintained by a small independent team of long-time Grand Theft Auto players. We play the game, capture our own screenshots and turn what we find into clear guides, and we follow every official Rockstar Games update. No leaks, no rumours dressed up as fact.",
  /**
   * Our stated editorial standards, surfaced on the About page. Keep these
   * literally true of the live site: a reviewer who reads "we link the source
   * on every page" and then finds no sources learns not to trust the rest.
   */
  standards: [
    {
      title: "Guides from our own play",
      text: "Step-by-step guides such as vehicle repair, aircraft and the money method are written from our own play of the game and illustrated with screenshots we captured ourselves.",
    },
    {
      title: "Databases only list what agrees",
      text: "Our vehicle, weapon, mission and easter-egg lists include only details that several independent player guides agree on, rewritten in our own words. Ratings are our own estimates and are labelled that way. Where nobody has reliable numbers, we say so rather than invent them.",
    },
    {
      title: "Official news, labelled opinion, no leaks",
      text: "News & Updates covers official Rockstar Games announcements and patch notes. Fan theories and discussion live in the clearly labelled Community section, guesses in the Blog are marked as guesses, and we do not publish or summarise leaked material.",
    },
    {
      title: "Dated and corrected",
      text: "Every guide shows when it was last updated. When the game changes, for example when a patch closes a money method, we update the page and say what changed instead of leaving outdated steps live.",
    },
    {
      title: "Independent and unofficial",
      text: "We are a fan site with no affiliation to Rockstar Games or Take-Two Interactive. Game names and screenshots belong to their owners and are used to illustrate guides and commentary.",
    },
  ],
} as const;

export type NavItem = { href: string; label: string };

export const mainNav: NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/characters", label: "Characters" },
  { href: "/map", label: "Map" },
  { href: "/vehicles", label: "Vehicles" },
  { href: "/trailers", label: "Trailers" },
  { href: "/editions", label: "Editions & Price" },
  { href: "/news", label: "News & Updates" },
  { href: "/community", label: "Community" },
  { href: "/faq", label: "FAQ" },
];

/** The only links shown in the header (desktop bar and mobile menu). */
export const headerNav: NavItem[] = [
  { href: "/map", label: "Map" },
  { href: "/vehicles", label: "Vehicles" },
  { href: "/news", label: "News & Updates" },
  { href: "/how-to", label: "How To" },
  { href: "/weapons", label: "Weapons" },
  { href: "/easter-eggs", label: "Easter Eggs" },
  { href: "/cheats", label: "Cheats" },
];

/** High-demand guides linked from the footer, mobile menu and sitemap. The
 *  desktop header row is already at its limit, so they stay out of mainNav. */
export const guideNav: NavItem[] = [
  { href: "/release-date", label: "Release Date" },
  { href: "/platforms", label: "Platforms" },
  { href: "/gameplay", label: "Gameplay" },
  { href: "/online", label: "GTA 6 Online" },
  { href: "/endings", label: "Endings (spoilers)" },
  { href: "/choices", label: "Story Choices (spoilers)" },
  { href: "/money", label: "Money Methods" },
  { href: "/how-to", label: "How To" },
  { href: "/cheats", label: "Cheat Codes" },
  { href: "/missions", label: "Missions" },
  { href: "/strangers-and-freaks", label: "Strangers & Freaks" },
  { href: "/weapons", label: "Weapons" },
  { href: "/easter-eggs", label: "Easter Eggs" },
  { href: "/collectors-edition", label: "Collector's Edition" },
  { href: "/real-life-locations", label: "GTA 6 vs Real Life" },
  { href: "/games-like-gta-6", label: "Games Like GTA 6" },
  { href: "/wallpapers", label: "Wallpapers" },
  { href: "/blog", label: "Blog" },
];

export type SocialLink = {
  href: string;
  label: string;
  /** Icon key resolved by the Footer's icon map. */
  icon: "youtube" | "instagram" | "tiktok" | "x" | "website";
  /**
   * Whether this URL belongs in the Organization JSON-LD `sameAs`. False for
   * the site's own address: `sameAs` is for *other* pages representing the same
   * entity, and the site's URL is already the Organization's `url`.
   */
  sameAs: boolean;
};

/**
 * Official channels for the site. URLs are stored in canonical form — the
 * share-sheet tracking parameters the mobile apps append (`igsh`, `_t`, `_r`,
 * `s`, `utm_source=qr`) are deliberately stripped: they identify a single share
 * session, add nothing for visitors, and would be published to every reader.
 */
export const socialLinks: SocialLink[] = [
  {
    href: "https://www.youtube.com/@avrg-gmr",
    label: "YouTube",
    icon: "youtube",
    sameAs: true,
  },
  {
    href: "https://www.instagram.com/avrggmr",
    label: "Instagram",
    icon: "instagram",
    sameAs: true,
  },
  {
    href: "https://www.tiktok.com/@avrggmr",
    label: "TikTok",
    icon: "tiktok",
    sameAs: true,
  },
  { href: "https://x.com/avrggmryt", label: "X", icon: "x", sameAs: true },
  {
    href: siteConfig.url,
    label: "Website",
    icon: "website",
    sameAs: false,
  },
];

/**
 * Profile URLs for the Organization JSON-LD `sameAs`, which is how search
 * engines tie this site and its social accounts to one entity.
 */
export const sameAsProfiles: string[] = socialLinks
  .filter((social) => social.sameAs)
  .map((social) => social.href);

/** Absolute URL helper for canonical / OG / sitemap fields. */
export function absoluteUrl(path = ""): string {
  return `${siteConfig.url}${path.startsWith("/") ? path : `/${path}`}`;
}
