/**
 * Homepage "Trending in GTA 6" list. Hand-curated: edit this array (newest or
 * most-searched first) and bump `trendingUpdated` to change the landing page.
 */
export type TrendingItem = {
  href: string;
  tag: string;
  title: string;
  blurb: string;
};

export const trendingUpdated = "2026-11-28";

export const trending: TrendingItem[] = [
  {
    href: "/money",
    tag: "Money",
    title: "GTA 6 money methods",
    blurb:
      "Van duplication near Hamlet, vans at your apartment and the Scooter Bros fence method, with steps and timestamps.",
  },
  {
    href: "/locations/ski-mask",
    tag: "Item location",
    title: "Ski Mask location",
    blurb: "Where to find the Ski Mask in Vice Dail County, with an in-game video.",
  },
  {
    href: "/map",
    tag: "Map",
    title: "Interactive GTA 6 map",
    blurb: "Browse Leonida and Vice City on the interactive map.",
  },
  {
    href: "/easter-eggs",
    tag: "Secrets",
    title: "Easter eggs found in Leonida",
    blurb: "Secrets players have found, with where to look and how to trigger them.",
  },
  {
    href: "/missions",
    tag: "Story",
    title: "Missions and chapters",
    blurb: "The prologue and five chapters, with mission counts.",
  },
];
