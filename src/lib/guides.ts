/**
 * How-to and where-to guide hub. Questions are modelled on the evergreen
 * "how do I / where do I" searches that drive GTA V traffic, rewritten for
 * GTA VI. Until launch (2026-11-19) only Rockstar-confirmed facts are stated;
 * everything else says plainly that it is not yet announced. After launch,
 * replace `known` with the tested walkthrough and flip `status` to "live".
 */
export type GuideQuestion = {
  id: string;
  category: string;
  question: string;
  /** Short, quotable answer built only from confirmed facts. */
  known: string;
  /** Internal link that already holds the confirmed detail. */
  link?: { href: string; label: string };
  status: "coming" | "live";
};

export const guidesPublishedAt = "2026-11-08";
export const guidesLaunchLabel = "November 19, 2026";

export const guideCategories = [
  "Money & progression",
  "Map & exploration",
  "Vehicles & travel",
  "Missions & story",
  "Setup & saves",
] as const;

export const guideQuestions: GuideQuestion[] = [
  // Money & progression
  {
    id: "make-money-fast",
    category: "Money & progression",
    question: "How to make money fast in GTA 6",
    known:
      "Rockstar has not published money methods. The van duplication method near Hamlet has been patched by Rockstar's latest update; our money page records what changed.",
    link: { href: "/money", label: "GTA 6 money methods" },
    status: "live",
  },
  {
    id: "best-heists",
    category: "Money & progression",
    question: "What are the best heists and robberies in GTA 6?",
    known:
      "Heists have not been detailed by Rockstar. Trailer footage shows robberies, but a trailer is not a mission list. We will map every heist, its payout and its requirements after launch.",
    link: { href: "/trailers", label: "What the trailers actually show" },
    status: "coming",
  },
  {
    id: "buy-property",
    category: "Money & progression",
    question: "How to buy property and businesses in GTA 6",
    known:
      "No property or business system has been announced. We will list what can be bought, where, and what it costs on launch day.",
    status: "coming",
  },
  {
    id: "cheats",
    category: "Money & progression",
    question: "What are the GTA 6 cheat codes and how do you enter them?",
    known:
      "Rockstar has not announced cheat codes for GTA 6. Treat any list published before launch as invented. We will test and publish only codes that work.",
    status: "coming",
  },
  // Map & exploration
  {
    id: "map-locations",
    category: "Map & exploration",
    question: "Where is everything on the GTA 6 map?",
    known:
      "The game is set in the state of Leonida, centred on Vice City. Rockstar has not released a full interactive map, so unofficial downloads are not authoritative. Our setting guide covers what is confirmed.",
    link: { href: "/map", label: "GTA 6 map and setting" },
    status: "coming",
  },
  {
    id: "collectibles",
    category: "Map & exploration",
    question: "Where to find all collectibles and hidden packages in GTA 6",
    known:
      "Collectibles have not been announced. We will publish verified locations, with the area of the map for each, after launch.",
    status: "coming",
  },
  {
    id: "stunt-jumps",
    category: "Map & exploration",
    question: "Where are the stunt jumps and secrets in GTA 6?",
    known:
      "Nothing official yet. Easter eggs and secrets are only worth listing once they are confirmed in the released game.",
    status: "coming",
  },
  {
    id: "map-size",
    category: "Map & exploration",
    question: "How big is the GTA 6 map compared with GTA 5?",
    known:
      "Rockstar has not published a size in square miles or kilometres. Our map guide separates what is confirmed from fan estimates.",
    link: { href: "/map", label: "Map size, answered" },
    status: "coming",
  },
  // Vehicles & travel
  {
    id: "best-cars",
    category: "Vehicles & travel",
    question: "Where to find the best cars and supercars in GTA 6",
    known:
      "Our vehicles page lists the cars, bikes, boats and aircraft found so far by class, with our own speed, acceleration and handling ratings, a side-by-side comparison and the location of some cars on the map.",
    link: { href: "/vehicles", label: "Vehicles seen in the trailers" },
    status: "coming",
  },
  {
    id: "fast-travel",
    category: "Vehicles & travel",
    question: "How to get around quickly in GTA 6: boats, bikes, aircraft",
    known:
      "Boats and motorcycles appear in official footage. Rockstar has not confirmed a fast-travel system or the full list of flyable vehicles.",
    link: { href: "/vehicles", label: "Bikes, boats and cars so far" },
    status: "coming",
  },
  {
    id: "customise-vehicles",
    category: "Vehicles & travel",
    question: "How to customise and store your cars in GTA 6",
    known:
      "Vehicle customisation and garages have not been described by Rockstar. We will explain both once we have played them.",
    status: "coming",
  },
  // Missions & story
  {
    id: "play-both",
    category: "Missions & story",
    question: "How to switch between Lucia and Jason in GTA 6",
    known:
      "Lucia Caminos and Jason Duval are the two leads. Rockstar has not explained how the game moves between them, so this guide waits for launch.",
    link: { href: "/characters", label: "Meet Lucia and Jason" },
    status: "coming",
  },
  {
    id: "start-missions",
    category: "Missions & story",
    question: "How to start missions and find side activities in GTA 6",
    known:
      "Mission structure has not been detailed. Our walkthrough will cover how each mission starts, and where side activities are found, after launch.",
    status: "coming",
  },
  {
    id: "how-long",
    category: "Missions & story",
    question: "How long does it take to beat GTA 6?",
    known:
      "No official length has been given. We will publish measured main-story and completion times after launch, not estimates.",
    status: "coming",
  },
  {
    id: "online",
    category: "Missions & story",
    question: "How to play GTA 6 online with friends",
    known:
      "Rockstar has announced nothing about an online mode. We will update this the day it does.",
    link: { href: "/faq", label: "GTA 6 FAQ" },
    status: "coming",
  },
  // Setup & saves
  {
    id: "preload",
    category: "Setup & saves",
    question: "How to pre-load GTA 6 and how much space you need",
    known:
      "Pre-load opened November 10, 2026 on PS5 and Xbox Series X|S and is live now for digital pre-orders; it needs up to 212 GB. Boxed copies are a download code with no disc.",
    link: { href: "/release-date", label: "Pre-load and release dates" },
    status: "coming",
  },
  {
    id: "pre-order",
    category: "Setup & saves",
    question: "How to pre-order GTA 6 and which edition to buy",
    known:
      "Standard is $79.99 and Ultimate is $99.99 in US digital pricing. Ordering before November 20 includes the Vintage Vice City Pack.",
    link: { href: "/editions", label: "Editions and price compared" },
    status: "coming",
  },
  {
    id: "pc",
    category: "Setup & saves",
    question: "How to play GTA 6 on PC",
    known:
      "There is no PC version announced. GTA 6 launches on PS5 and Xbox Series X|S only.",
    link: { href: "/platforms", label: "Platforms guide" },
    status: "coming",
  },
  {
    id: "save-game",
    category: "Setup & saves",
    question: "How to save your game and where are GTA 6 save files",
    known:
      "Rockstar has not detailed saving, cloud saves or save locations. We will document them on launch day.",
    status: "coming",
  },
  {
    id: "settings",
    category: "Setup & saves",
    question: "What are the best GTA 6 settings for performance on PS5 and Xbox?",
    known:
      "Performance modes, resolution and frame rate have not been confirmed. We will test each mode after launch.",
    link: { href: "/platforms", label: "What is known about performance" },
    status: "coming",
  },
];
