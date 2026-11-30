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
    "GTA VI Base (GTA 6 Base, also searched as GTA Base) is the go-to information hub for Grand Theft Auto VI — release date, characters Lucia and Jason, the state of Leonida and Vice City, trailers, platforms and a constantly updated FAQ.",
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
    "GTA Base",
    "GTA 6 Base",
    "GTA VI Base",
    "GTA6 Base",
    "GTAVIBase",
    "GTA Base GTA 6",
    "GTA Base vehicles",
    "GTA Base cars",
    "GTA Base website",
    "GTA Base guide",
    "GTA Base release date",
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
  gameMode: ["SinglePlayer", "MultiPlayer"],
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
    "GTA VI Base is written and maintained by a small independent team of long-time Grand Theft Auto players. We track every official Rockstar Games announcement about Grand Theft Auto VI and turn it into clear, verifiable guides — no leaks, no rumours dressed up as fact.",
  /** Our stated editorial standards, surfaced on the About page. */
  standards: [
    {
      title: "Official sources first",
      text: "Every factual claim on our news and guide pages traces back to Rockstar Games — its trailers, Newswire posts and store listings. We link the primary source on each page so you can check it yourself.",
    },
    {
      title: "No leaks, speculation labelled",
      text: "We don't publish or summarise leaked material from unreleased builds. Fan theories and speculation live in our clearly-marked Community section and are labelled as guesses in the Blog, never in the factual News, and we tell you plainly when something is speculation.",
    },
    {
      title: "Dated and corrected",
      text: "Time-sensitive posts carry a visible date, and we update them when Rockstar's plans change — as we did across GTA VI's two release-date delays — rather than leaving stale information live.",
    },
    {
      title: "Independent and unofficial",
      text: "We are a fan site with no affiliation to Rockstar Games or Take-Two Interactive. We use official promotional imagery under fair-use for news and commentary, always credited to its owner.",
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
  { href: "/money", label: "Money Methods" },
  { href: "/how-to", label: "How To" },
  { href: "/easter-eggs", label: "Easter Eggs" },
  { href: "/cheats", label: "Cheats" },
];

/** High-demand guides linked from the footer, mobile menu and sitemap. The
 *  desktop header row is already at its limit, so they stay out of mainNav. */
export const guideNav: NavItem[] = [
  { href: "/release-date", label: "Release Date" },
  { href: "/platforms", label: "Platforms" },
  { href: "/guides", label: "Guides & How-To" },
  { href: "/money", label: "Money Methods" },
  { href: "/how-to", label: "How To" },
  { href: "/cheats", label: "Cheat Codes" },
  { href: "/missions", label: "Missions" },
  { href: "/strangers-and-freaks", label: "Strangers & Freaks" },
  { href: "/weapons", label: "Weapons" },
  { href: "/easter-eggs", label: "Easter Eggs" },
  { href: "/locations", label: "Item Locations" },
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
