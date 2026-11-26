/** Item location guides. Each entry is one page at /locations/[slug]. */
export type ItemLocation = {
  slug: string;
  name: string;
  /** Short label for hub cards. */
  summary: string;
  seoTitle: string;
  description: string;
  youtubeId: string;
  /** Generic description paragraphs shown below the video. */
  body: string[];
  /** ISO date the guide was published or last updated. */
  updated: string;
};

export const itemLocations: ItemLocation[] = [
  {
    slug: "ski-mask",
    name: "Ski Mask",
    summary: "Ski Mask location in Vice Dail County.",
    seoTitle: "GTA 6 Ski Mask Location: Where to Find It",
    description:
      "Where to find the Ski Mask in Grand Theft Auto VI: it is in Vice Dail County. Watch the in-game video showing its location, plus tips on using it.",
    youtubeId: "J6jGWiehHx8",
    updated: "2026-11-25",
    body: [
      "The Ski Mask is one of the most recognisable pieces of gear in the Grand Theft Auto series, and it is back in Grand Theft Auto VI. The Ski Mask is located in Vice Dail County, and the video above shows the exact spot in the game so you can see where to go and what to look for.",
      "Play the video from the start and follow along in your own game. Landmarks, streets and surroundings are easier to match on screen than to describe in text, so watch the route once before you set off.",
      "Once you have the Ski Mask, check your outfit or wardrobe options to put it on. Masks change how your character looks, and they are a staple of heist-style play. Items and unlocks can differ between players and updates, so if something looks different in your game, check our map and guides for other places to explore.",
    ],
  },
];

export function getLocation(slug: string) {
  return itemLocations.find((l) => l.slug === slug);
}
