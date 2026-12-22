import Link from "@/components/SiteLink";

type Item = { href: string; title: string; blurb: string };

/** Shared pool of onward destinations, keyed by section. */
const destinations: Record<string, Item> = {
  characters: {
    href: "/characters",
    title: "Characters",
    blurb: "Meet Lucia and Jason, the dual leads at the heart of the story.",
  },
  setting: {
    href: "/map",
    title: "Map",
    blurb: "Explore Vice City and the state of Leonida — the biggest GTA world yet.",
  },
  vehicles: {
    href: "/vehicles",
    title: "Vehicles",
    blurb: "The vehicle database by class, plus every model spotted in the official trailers.",
  },
  trailers: {
    href: "/trailers",
    title: "Trailers",
    blurb: "Watch every official GTA 6 trailer, including the new Launch Trailer.",
  },
  editions: {
    href: "/editions",
    title: "Editions & Price",
    blurb: "Compare the Standard and Ultimate editions, pricing and bonuses.",
  },
  news: {
    href: "/news",
    title: "News & Updates",
    blurb: "The latest confirmed updates straight from Rockstar Games.",
  },
  community: {
    href: "/community",
    title: "Community",
    blurb: "Fan theories, debates and trailer breakdowns — unofficial and clearly labelled.",
  },
  releaseDate: {
    href: "/release-date",
    title: "Release Date",
    blurb: "Out November 19, 2026: the launch timeline and every delay explained.",
  },
  platforms: {
    href: "/platforms",
    title: "Platforms",
    blurb: "PS5, Xbox, PC and PS4 answered, with how each console runs the game.",
  },
  money: {
    href: "/money",
    title: "Money Methods",
    blurb: "The Hamlet van duplication method is patched: what changed and what still works.",
  },
  howTo: {
    href: "/how-to",
    title: "How-To Guides",
    blurb: "Step-by-step guides with our own in-game screenshots, from vehicle repairs to aircraft.",
  },
  weapons: {
    href: "/weapons",
    title: "Weapons",
    blurb: "All 200 weapons by class, with prices, carry limits and the real guns they resemble.",
  },
  cheats: {
    href: "/cheats",
    title: "Cheat Codes",
    blurb: "Every GTA 6 cheat with its D-Pad code, effect and unlock requirement.",
  },
  blog: {
    href: "/blog",
    title: "Blog",
    blurb: "Long-form guides and breakdowns: the Leonida map guide, preview details and launch prep.",
  },
  missions: {
    href: "/missions",
    title: "Missions & Chapters",
    blurb: "The prologue and five chapters, with mission counts. Names stay hidden until you reveal them.",
  },
  easterEggs: {
    href: "/easter-eggs",
    title: "Easter Eggs",
    blurb: "Secrets players have found in Leonida, with where to look and how to trigger them.",
  },
  gameplay: {
    href: "/gameplay",
    title: "Gameplay Explained",
    blurb: "Switching characters, the six-star wanted system, carry limits and how long it takes.",
  },
  endings: {
    href: "/endings",
    title: "Endings (spoilers)",
    blurb: "Every way the story can finish, and what the best ending needs.",
  },
  choices: {
    href: "/choices",
    title: "Story Choices (spoilers)",
    blurb: "Who you can save, what each decision pays, and how to undo one.",
  },
  wallpapers: {
    href: "/wallpapers",
    title: "Wallpapers",
    blurb: "Official 4K wallpapers for desktop, phone and ultrawide, and where to get them free.",
  },
  online: {
    href: "/online",
    title: "GTA 6 Online",
    blurb: "Is there multiplayer yet? What is official on online, co-op and crossplay.",
  },
  realLife: {
    href: "/real-life-locations",
    title: "GTA 6 vs Real Life",
    blurb: "Vice City next to Miami: the regions, neighborhoods and landmarks matched up.",
  },
  gamesLike: {
    href: "/games-like-gta-6",
    title: "Games Like GTA 6",
    blurb: "Ten games to play next on PS5 and Xbox, sorted by what you liked most.",
  },
  collectors: {
    href: "/collectors-edition",
    title: "Collector's Edition & Controllers",
    blurb: "What is in the $399.99 box, and the two limited edition PS5 controllers.",
  },
  faq: {
    href: "/faq",
    title: "FAQ",
    blurb: "Quick, confirmed answers to the questions people ask most.",
  },
};

export type Section = keyof typeof destinations;

/** Curated onward links for each section: three relevant next stops. */
const related: Record<Section, Section[]> = {
  characters: ["endings", "trailers", "setting"],
  setting: ["realLife", "vehicles", "easterEggs"],
  vehicles: ["missions", "easterEggs", "editions"],
  missions: ["endings", "choices", "howTo"],
  easterEggs: ["missions", "vehicles", "setting"],
  trailers: ["wallpapers", "gameplay", "characters"],
  editions: ["collectors", "platforms", "releaseDate"],
  news: ["releaseDate", "trailers", "community"],
  community: ["news", "blog", "releaseDate"],
  blog: ["setting", "howTo", "news"],
  faq: ["howTo", "releaseDate", "platforms"],
  money: ["howTo", "cheats", "weapons"],
  cheats: ["weapons", "howTo", "easterEggs"],
  howTo: ["vehicles", "weapons", "cheats"],
  weapons: ["vehicles", "cheats", "missions"],
  releaseDate: ["online", "platforms", "editions"],
  platforms: ["online", "gamesLike", "editions"],
  gameplay: ["howTo", "weapons", "missions"],
  endings: ["choices", "missions", "characters"],
  choices: ["endings", "missions", "howTo"],
  wallpapers: ["trailers", "characters", "setting"],
  online: ["platforms", "gamesLike", "editions"],
  realLife: ["setting", "easterEggs", "trailers"],
  gamesLike: ["online", "gameplay", "easterEggs"],
  collectors: ["editions", "platforms", "releaseDate"],
};

/**
 * "Keep exploring" strip shown at the foot of every content page. Giving the
 * reader three relevant next stops is the main lever against single-page
 * bounces: someone who finishes a page has somewhere obvious to go next.
 */
export function RelatedLinks({
  current,
  className = "mx-auto max-w-[1120px] px-5 sm:px-7",
}: {
  current: Section;
  className?: string;
}) {
  const items = related[current].map((key) => destinations[key]);

  return (
    <section
      aria-labelledby="related-heading"
      className={`${className} pb-20 pt-16`}
    >
      <div className="rule-top">
        <h2 id="related-heading" className="eyebrow">
          Keep exploring
        </h2>
      </div>
      <div>
        {items.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="grid grid-cols-[minmax(0,1fr)_28px] items-baseline gap-5 border-b border-line py-6 transition-colors hover:bg-surface"
          >
            <span className="grid gap-2">
              <span className="text-[22px] font-semibold leading-[1.25] tracking-[-0.025em]">
                {item.title}
              </span>
              <span className="serif max-w-[60ch] text-[17px] leading-[1.55] text-tertiary">
                {item.blurb}
              </span>
            </span>
            <span aria-hidden className="text-right text-lg text-accent">
              →
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
