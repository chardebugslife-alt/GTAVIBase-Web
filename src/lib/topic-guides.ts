/**
 * Long-form reference pages that each answer one popular GTA 6 search:
 * /gameplay, /endings, /choices, /online, /real-life-locations,
 * /games-like-gta-6, /collectors-edition and /wallpapers. All are rendered by
 * src/components/TopicGuide.tsx.
 *
 * Text may use the inline markup RichText supports: **bold**, *italic* and
 * [label](/path). FAQ answers and quick answers are plain text, because they
 * are also published as structured data.
 */
import { mapTotals } from "@/lib/map-seo";
import type { TableData } from "@/components/DataTable";
import type { Section } from "@/components/RelatedLinks";

export type GuideFigure = {
  /** A 1600px-wide WebP under /images. */
  src: string;
  alt: string;
  caption: string;
  /** Height at 1600px wide; 900 when left out. */
  height?: number;
};

export type GuideBlock =
  | { type: "p" | "h3" | "tip"; text: string }
  | { type: "ul" | "ol"; items: string[] }
  | ({ type: "table" } & TableData)
  /** Buttons to official downloads on other sites, which RichText doesn't link. */
  | { type: "downloads"; links: { href: string; label: string }[]; note: string }
  | ({ type: "figure" } & GuideFigure);

export type TopicGuideData = {
  /** Short name for navigation and breadcrumbs. */
  label: string;
  title: string;
  /** Search title, without the site name that gets added to it. */
  seoTitle: string;
  description: string;
  keywords: string[];
  quickAnswer: string;
  /** Shown above the quick answer, e.g. a spoiler warning. */
  warning?: string;
  hero: GuideFigure;
  published: string;
  updated: string;
  sections: { id: string; heading: string; blocks: GuideBlock[] }[];
  faqHeading: string;
  faq: { question: string; answer: string }[];
  /** Which "Keep exploring" set to show. */
  related: Section;
};

const OFFICIAL = "Official GTA VI screenshot (Rockstar Games).";
const markers = mapTotals.markers.toLocaleString("en-US");

const gameplay: TopicGuideData = {
  label: "Gameplay",
  title: "GTA 6 Gameplay Explained",
  seoTitle: "GTA 6 Gameplay: What's New and How It Works",
  description:
    "How GTA 6 plays: switching between Jason and Lucia, the six-star wanted system, carry limits, phone apps, side activities, and how long the story takes.",
  keywords: [
    "gta 6 gameplay",
    "gta 6 gameplay explained",
    "gta 6 how to switch characters",
    "gta 6 wanted system",
    "gta 6 6 star wanted level",
    "gta 6 how long to beat",
    "gta 6 first person",
    "gta 6 vs gta 5",
    "gta 6 activities",
    "gta 6 fishing",
  ],
  quickAnswer:
    "GTA 6 is a single-player open-world crime game with two leads, Jason Duval and Lucia Caminos, whom you swap between with the D-pad. The story has a prologue and five chapters and takes most players about 50 to 60 hours. The biggest changes from GTA 5 are a six-star wanted system that tracks how you look, a limit on how many guns you carry, and a couple whose relationship affects the story.",
  hero: {
    src: "/images/gameplay-swamp-chase.webp",
    alt: "A police helicopter and patrol cars chasing a pickup truck through a flooded swamp in GTA 6",
    caption: `A wanted chase through the Grassrivers swamp. ${OFFICIAL}`,
  },
  published: "2026-12-20",
  updated: "2026-12-20",
  sections: [
    {
      id: "whats-new",
      heading: "GTA 6 vs GTA 5: what changed",
      blocks: [
        {
          type: "p",
          text: "If you know GTA 5, you can pick up GTA 6 and drive off within a minute. These are the parts that will catch you out.",
        },
        {
          type: "table",
          head: ["Feature", "GTA 5", "GTA 6"],
          rows: [
            ["Playable leads", "Three: Michael, Franklin and Trevor", "Two: Jason and Lucia, who are a couple"],
            ["Top wanted level", "Five stars", "Six stars"],
            ["Guns on you", "Everything you own", "Two handguns and two long guns"],
            ["Healing", "Recovers by itself up to a point", "Items you carry, such as Zombix and EpiPens"],
            ["Keeping a stolen car", "Drive it into a garage", "[Scan it for a tracker](/how-to/cars-without-trackers), then register it"],
            ["Story layout", "69 story missions", "A prologue and five chapters"],
            ["Cheats", "Available from the start", "61 codes, after you [finish the story](/cheats)"],
          ],
        },
      ],
    },
    {
      id: "switching",
      heading: "Switching between Jason and Lucia",
      blocks: [
        {
          type: "p",
          text: "Hold Right on the D-pad, then press R1 on PS5 or RB on Xbox to change character. You can't do it straight away, because free switching opens partway through Chapter 2.",
        },
        {
          type: "p",
          text: "The two have a relationship that rises and falls, and each has a criminal profile based on how violent you are. Both carry through to the finale, so the way you play in hour ten can matter in hour fifty. Our [endings guide](/endings) explains how, and it has spoilers.",
        },
      ],
    },
    {
      id: "wanted",
      heading: "How the six-star wanted system works",
      blocks: [
        {
          type: "p",
          text: "Stars now tell you what the police know, as well as how angry they are.",
        },
        {
          type: "table",
          head: ["What you see", "What it means", "What to do"],
          rows: [
            ["Solid white stars", "Officers can see you", "Break their line of sight"],
            ["Flashing stars", "They have lost you and are searching", "Keep out of view and leave the area"],
            ["Red stars", "You are still inside the crime area", "Get out of it before anything else"],
            ["Heat icons", "They know your outfit, weapon, car or partner, or a camera caught you", "Change whatever the icon shows"],
          ],
        },
        {
          type: "p",
          text: "That last row is the big difference. Hiding in an alley is not enough if every officer is looking for a red coupe and a pink shirt. Change clothes and swap cars where nobody can see you, or get a respray. There are 19 [Pay 'n' Spray garages on our map](/map?category=pay-n-spray).",
        },
      ],
    },
    {
      id: "combat",
      heading: "Combat, carry limits and Focus",
      blocks: [
        {
          type: "p",
          text: "You carry two handguns and two long guns, and the rest stay in storage. There is no dual-wielding, so it's worth knowing what each gun is good for before you pick a loadout for a big job. Our [weapons database](/weapons) lists all 200 with prices.",
        },
        {
          type: "p",
          text: "Focus slows things down for a moment, so you can line up a shot or react to a threat. Health doesn't look after itself the way it used to either. Stock up on healing items before a mission, because running out halfway through is a common way to fail one.",
        },
      ],
    },
    {
      id: "phone",
      heading: "The phone runs your life",
      blocks: [
        { type: "p", text: "Press Up on the D-pad to open it. Four apps do most of the work:" },
        {
          type: "ul",
          items: [
            "**WAiNK** scans cars and shows the lock, alarm, tracker and sale value.",
            "**Scooter Bros** repairs and delivers your vehicles. Here is [how to use it](/how-to/repair-vehicle).",
            "**RydeMe** gets you a ride across the map.",
            "**BuckMe** is your bank. Cash in your pocket can be lost, so deposit it.",
          ],
        },
        {
          type: "figure",
          src: "/images/how-to-repair-scooter-bros-step-2.webp",
          alt: "The Scooter Bros app opening on the in-game phone while the player sits in a vehicle in GTA 6",
          caption: "Calling a vehicle with the phone. Captured in-game.",
          height: 906,
        },
      ],
    },
    {
      id: "length",
      heading: "How long is GTA 6?",
      blocks: [
        {
          type: "p",
          text: "Most players who finish the story report 50 to 60 hours, and slower playthroughs reach about 80. Full completion is closer to 200. These numbers come from players, because Rockstar has not published one.",
        },
        {
          type: "p",
          text: "The spread makes sense once you see how much sits next to the main story: 63 Strangers & Freaks missions and 26 other side missions. You can see the structure on our [missions page](/missions), where the names stay hidden until you choose to reveal them.",
        },
      ],
    },
    {
      id: "activities",
      heading: "What there is to do besides missions",
      blocks: [
        {
          type: "p",
          text: `Our [interactive map](/map) has ${markers} locations in ${mapTotals.categories} categories. These are some of the things to do:`,
        },
        {
          type: "table",
          head: ["Activity", "Spots on our map"],
          rows: [
            ["Basketball", "100"],
            ["Races", "54"],
            ["Drone races", "42"],
            ["Fishing", "36"],
            ["BASE jumps", "25"],
            ["Pool", "17"],
          ],
        },
        {
          type: "figure",
          src: "/images/gameplay-dirt-bikes.webp",
          alt: "Muddy dirt bike and quad riders racing past rusting silos in GTA 6",
          caption: `Off-road riding near Mount Kalaga. ${OFFICIAL}`,
        },
        {
          type: "p",
          text: "If you're short on cash for any of it, start with our [money methods](/money).",
        },
      ],
    },
    {
      id: "watch",
      heading: "Where to watch official GTA 6 gameplay",
      blocks: [
        {
          type: "p",
          text: "The best single video is An Extended Look, Rockstar's 27-minute showcase. It covers driving, shooting, robberies and the open world. You can watch it with every other official video on our [trailers page](/trailers).",
        },
      ],
    },
  ],
  faqHeading: "GTA 6 gameplay FAQ",
  faq: [
    {
      question: "How do you switch characters in GTA 6?",
      answer:
        "Hold Right on the D-pad and press R1 on PS5 or RB on Xbox. Free switching between Jason and Lucia opens partway through Chapter 2.",
    },
    {
      question: "How long does it take to beat GTA 6?",
      answer:
        "About 50 to 60 hours for the story, going by player reports, with slower playthroughs near 80. Doing everything takes about 200 hours.",
    },
    {
      question: "Does GTA 6 have a six-star wanted level?",
      answer:
        "Yes. GTA 6 goes up to six stars, one more than GTA 5. The police also track your outfit, weapon, car and partner, so changing those helps you escape.",
    },
    {
      question: "How many weapons can you carry in GTA 6?",
      answer:
        "Two handguns and two long guns at a time. Everything else stays in storage, and there is no dual-wielding.",
    },
    {
      question: "Can you buy planes and helicopters in GTA 6?",
      answer:
        "No. You can find and fly them, but you can't own them. Our how-to guides cover where to find aircraft and how to refuel them.",
    },
    {
      question: "Is GTA 6 gameplay 60fps?",
      answer:
        "No. It runs at 30fps on every console, including PS5 Pro, and there is no performance mode.",
    },
  ],
  related: "gameplay",
};

const endings: TopicGuideData = {
  label: "Endings",
  title: "GTA 6 Endings: How to Get Every One",
  seoTitle: "GTA 6 Endings: How to Get Every Ending",
  description:
    "Every GTA 6 ending explained: the choices that lead to the bridge, tower and swamp finales, the requirements for the best ending, and how to replay the others.",
  keywords: [
    "gta 6 endings",
    "gta 6 all endings",
    "gta 6 best ending",
    "gta 6 ending explained",
    "gta 6 how to get the best ending",
    "gta 6 swim for it or no surrender",
    "gta 6 shoot mendez or take the deal",
    "gta 6 stay down or defend jason",
    "gta 6 how many endings",
  ],
  warning: "Full story spoilers. This page gives away how GTA 6 ends.",
  quickAnswer:
    "GTA 6 has three finales. Shoot Captain Méndez while Jason and Lucia are together and you get the bridge. Shoot him after they have broken up and you get the tower. Take his deal and you get the swamp. The best ending is on the bridge: it needs a Hot Together relationship, a Professional criminal profile, $2,000,000 in the couple's BuckMe savings and the Swim for It choice.",
  hero: {
    src: "/images/endings-hero.webp",
    alt: "GTA VI key art of Jason and Lucia holding weapons while a police helicopter searches the Vice City waterfront at night",
    caption: "Official GTA VI key art (Rockstar Games).",
  },
  published: "2026-12-20",
  updated: "2026-12-20",
  sections: [
    {
      id: "how-many",
      heading: "How many endings does GTA 6 have?",
      blocks: [
        {
          type: "p",
          text: "It depends on what you count. There are three places the story can finish and about eight outcomes that feel different. Guides give totals from 6 to 14, because some count every small change to the closing scenes as its own ending.",
        },
        {
          type: "p",
          text: "Four things decide which one you see: what you do with Captain Méndez, whether Jason and Lucia are still a couple, how violent you have been, and how much they have saved.",
        },
      ],
    },
    {
      id: "every-ending",
      heading: "Every GTA 6 ending and how to get it",
      blocks: [
        {
          type: "table",
          head: ["Finale", "Final choice and conditions", "What happens"],
          rows: [
            [
              "Bridge: the best ending",
              "Swim for It, with Hot Together, a Professional profile and $2,000,000 saved",
              "Jason gives himself up so Lucia can get away. The savings help get him out later, and they are reunited.",
            ],
            [
              "Bridge: Jason takes the fall",
              "Swim for It, with a clean profile but less than $2,000,000",
              "Lucia escapes. Jason goes to prison.",
            ],
            [
              "Bridge: surrender goes wrong",
              "Swim for It, with a Psycho or Irredeemable profile",
              "Jason doesn't come out peacefully, and both of them die.",
            ],
            [
              "Bridge: No Surrender",
              "No Surrender, with any profile",
              "Both die in the shootout. With $2,000,000 saved, the money still reaches the family.",
            ],
            [
              "Tower: Stay Down",
              "Choose Stay Down as Lucia",
              "Jason dies. Lucia lives and makes a deal.",
            ],
            ["Tower: Defend Jason", "Choose Defend Jason as Lucia", "Both die."],
            [
              "Tower: Jason gets away",
              "Break up and keep the violence low (exact conditions disputed)",
              "Both survive, but they go their separate ways.",
            ],
            ["Swamp", "Take Méndez's deal", "He betrays them, and both die."],
          ],
        },
        {
          type: "tip",
          text: "**Where guides disagree.** The bridge and swamp routes are well tested. The tower is not: guides differ on the profile and savings it needs, and some say taking the deal can lead there too. Treat the tower rows as the likely answer.",
        },
      ],
    },
    {
      id: "best-ending",
      heading: "How to get the best ending",
      blocks: [
        {
          type: "p",
          text: "You need to prepare for this one. By the time the last mission starts, three of the four requirements are already fixed.",
        },
        {
          type: "ol",
          items: [
            "**Get the relationship to Hot Together,** the highest of its four levels. Go on dates, pull jobs as a pair, and answer each other's calls and texts quickly.",
            "**Keep a Professional criminal profile.** Use quiet takedowns, don't kill police or bystanders, and pull clean robberies. Avoid Irredeemable completely, because one guide reports you can't come back from it.",
            "**Save $2,000,000 together.** Deposit cash at an ATM, then move it into the couple's savings in the BuckMe app. Our [money methods](/money) will help you get there.",
            "**Make a manual save before Protective Custody,** the second-to-last mission.",
            "**Shoot Méndez** when the mission gives you the chance. Waiting brings up the deal instead.",
            "**Choose Swim for It** at the roadblock in The End of the Road.",
            "**Press Exit as soon as it appears,** so Jason leaves the car and surrenders.",
          ],
        },
        {
          type: "p",
          text: "One guide puts the savings target at $2.5 million. Most say $2 million, so treat $2 million as the minimum and add more if you have it.",
        },
        {
          type: "figure",
          src: "/images/endings-lucia.webp",
          alt: "Lucia Caminos leaning on the edge of a Vice City swimming pool in GTA 6",
          caption: `Lucia Caminos. ${OFFICIAL}`,
        },
      ],
    },
    {
      id: "relationship-profile",
      heading: "Relationship levels and criminal profiles",
      blocks: [
        {
          type: "p",
          text: "These two ratings build up over the whole game. Check them before you start the last missions. Sparing people helps your profile, and our guide to [who you can save](/choices) lists every chance you get.",
        },
        {
          type: "table",
          head: ["Rating", "Levels", "What you want"],
          rows: [
            [
              "Relationship",
              "Running on Empty, Partners in Crime, Crazy in Love, Hot Together",
              "Hot Together for the best ending. The top two levels keep the bridge open.",
            ],
            [
              "Criminal profile",
              "Professional, Hardened, Psycho, Irredeemable",
              "Professional for the best ending. Psycho and Irredeemable ruin the surrender.",
            ],
          ],
        },
        {
          type: "figure",
          src: "/images/endings-jason.webp",
          alt: "Jason Duval resting an arm on the window of a car in GTA 6",
          caption: `Jason Duval. ${OFFICIAL}`,
        },
      ],
    },
    {
      id: "replay",
      heading: "How to see the other endings",
      blocks: [
        {
          type: "p",
          text: "You don't need a new game. After the credits you go back to a point just before the last two missions, so you can play them again and choose differently. That covers the swamp and most of the bridge outcomes.",
        },
        {
          type: "p",
          text: "The tower is harder, because the couple have to be broken up first, so load an older save for that one. That's another reason to make a manual save before Protective Custody: once you start the finale, you can't go back to free roam until it's over.",
        },
        {
          type: "p",
          text: "After the story you keep playing in Leonida, and the [cheat codes](/cheats) unlock. The [missions page](/missions) shows what you have left to finish.",
        },
      ],
    },
  ],
  faqHeading: "GTA 6 endings FAQ",
  faq: [
    {
      question: "How many endings does GTA 6 have?",
      answer:
        "There are three finales (the bridge, the tower and the swamp) and about eight clearly different outcomes. Guides count anywhere from 6 to 14, depending on whether they count small variations.",
    },
    {
      question: "What is the best ending in GTA 6?",
      answer:
        "The bridge ending where you choose Swim for It with a Hot Together relationship, a Professional profile and $2,000,000 in BuckMe savings. Jason surrenders, Lucia gets away, and they are reunited later.",
    },
    {
      question: "Should you shoot Méndez or take the deal in GTA 6?",
      answer:
        "Shoot him. Taking his deal leads to the swamp ending, where he betrays Jason and Lucia and both die. Shooting him is required for the best ending.",
    },
    {
      question: "Should you choose Swim for It or No Surrender?",
      answer:
        "Swim for It. It is the only choice at the bridge that can keep Jason and Lucia alive. No Surrender always ends with both of them dead.",
    },
    {
      question: "Should Lucia Stay Down or Defend Jason?",
      answer:
        "Stay Down keeps Lucia alive, but Jason dies. Defend Jason ends with both of them dead.",
    },
    {
      question: "Can you replay the ending of GTA 6?",
      answer:
        "Yes. After the credits the game returns you to just before the last two missions, so you can replay them with different choices. For the tower ending you need an older save where the couple have broken up.",
    },
    {
      question: "Is there a trophy for a specific GTA 6 ending?",
      answer:
        "Not that guides have found. Finishing the story with any ending is enough for the story trophy.",
    },
  ],
  related: "endings",
};

const online: TopicGuideData = {
  label: "GTA 6 Online",
  title: "GTA 6 Online: Is There Multiplayer?",
  seoTitle: "GTA 6 Online: Is There Multiplayer Yet?",
  description:
    "GTA 6 has no online mode yet. What Rockstar and Take-Two have said, when GTA 6 Online might arrive, and the facts on co-op, crossplay and GTA Online.",
  keywords: [
    "gta 6 online",
    "gta 6 online release date",
    "will gta 6 have online",
    "will gta 6 be cross platform",
    "gta 6 multiplayer",
    "gta 6 2 player",
    "gta 6 co-op",
    "gta 6 crossplay",
    "gta 6 split screen",
    "gta 6 roleplay",
  ],
  quickAnswer:
    "No, GTA 6 does not have an online mode yet. It launched on November 19, 2026 as a single-player game, and as of December 20, 2026 Rockstar has not announced GTA 6 Online, a release date or crossplay. Press reports point to 2027, with summer the most repeated guess, but none of that is official. The current GTA Online is still running.",
  hero: {
    src: "/images/online-hero.webp",
    alt: "GTA VI cover art with Jason, Lucia and other characters, vehicles and an alligator around the logo",
    caption: "Official GTA VI cover art (Rockstar Games).",
  },
  published: "2026-12-20",
  updated: "2026-12-20",
  sections: [
    {
      id: "status",
      heading: "What is official, and what isn't",
      blocks: [
        {
          type: "table",
          head: ["Question", "Answer today", "Official?"],
          rows: [
            ["Can you play GTA 6 online?", "No. It is single-player only.", "Yes"],
            ["Is GTA 6 Online announced?", "No.", "Nothing announced"],
            ["When is it coming?", "2027 is the common expectation.", "No, press reports"],
            ["Will it have crossplay?", "Unknown.", "Nothing announced"],
            ["Is the old GTA Online closing?", "No. Take-Two says support continues.", "Yes"],
            ["Will your GTA Online character carry over?", "Unknown.", "Nothing announced"],
          ],
        },
      ],
    },
    {
      id: "release-date",
      heading: "When could GTA 6 Online come out?",
      blocks: [
        {
          type: "p",
          text: "There is no date. Here is where the dates you may have seen come from:",
        },
        {
          type: "ul",
          items: [
            "**December 3, 2026.** This was arithmetic. GTA Online arrived two weeks after GTA 5, so people added two weeks to the GTA 6 launch. The day passed without an announcement.",
            "**Summer 2027.** A December press report, based on unnamed sources, called this the most likely window and said it could be later. It also dismissed talk of a surprise launch at the end of December.",
            "**2027 in general.** Analysts and other press reports have said the same. They are estimates, not statements from Rockstar.",
          ],
        },
        {
          type: "p",
          text: "Rockstar's own history only helps a little. GTA Online came 14 days after GTA 5 in 2013, and the Red Dead Online beta came about a month after Red Dead Redemption 2 in 2018. GTA 6 has already gone past both gaps.",
        },
      ],
    },
    {
      id: "co-op",
      heading: "Can two people play GTA 6 together?",
      blocks: [
        {
          type: "p",
          text: "No. Having two leads makes people ask, but the story has no online co-op and no split-screen. One person plays both Jason and Lucia, and switches between them. Finishing the story doesn't unlock co-op either.",
        },
        {
          type: "figure",
          src: "/images/online-friends.webp",
          alt: "Jason playing pool in a bar with Cal Hampton in GTA 6",
          caption: `Pool with Cal is as social as it gets for now. ${OFFICIAL}`,
        },
        {
          type: "p",
          text: "If you want something to play with friends tonight, several of the [games like GTA 6](/games-like-gta-6) on our list have co-op or online play.",
        },
      ],
    },
    {
      id: "crossplay",
      heading: "Will GTA 6 be cross-platform?",
      blocks: [
        {
          type: "p",
          text: "There is nothing to connect yet, so there is no crossplay. Rockstar has not said whether PS5 and Xbox Series X|S players will share servers when an online mode arrives, or whether progress will move between consoles.",
        },
        {
          type: "p",
          text: "GTA Online has never had crossplay between PlayStation and Xbox, so if you plan to play with a group later, the safe choice is to buy on the [same console](/platforms) as your friends.",
        },
      ],
    },
    {
      id: "gta-online",
      heading: "What happens to GTA Online and GTA+?",
      blocks: [
        {
          type: "p",
          text: "GTA Online is still running on GTA 5 and still gets events. Take-Two has said more than once that it will keep supporting it after GTA 6. Nobody has said whether characters, cars or money will move across, so don't buy anything there on the assumption that they will.",
        },
        {
          type: "p",
          text: "GTA+ is the paid subscription for GTA Online. It now includes some bonus items for the GTA 6 story as well, but it does not unlock any multiplayer in GTA 6. The [editions guide](/editions) explains which purchases come with a free month.",
        },
        {
          type: "tip",
          text: "**Be careful with sign-ups.** Any site offering a GTA 6 Online beta key, early access or free money is not Rockstar. There is no beta to join.",
        },
      ],
    },
  ],
  faqHeading: "GTA 6 Online FAQ",
  faq: [
    {
      question: "Will GTA 6 have online?",
      answer:
        "Probably, but Rockstar has not announced it. GTA 6 launched on November 19, 2026 as a single-player game. Press reports expect an online mode in 2027.",
    },
    {
      question: "When does GTA 6 Online come out?",
      answer:
        "There is no official date. Press reports and analysts expect 2027, and summer is the most repeated estimate. Rockstar has not confirmed any of them.",
    },
    {
      question: "Will GTA 6 be cross-platform?",
      answer:
        "Rockstar has not said. GTA 6 has no multiplayer yet, so there is no crossplay, and GTA Online has never had crossplay between PlayStation and Xbox.",
    },
    {
      question: "Is GTA 6 two-player?",
      answer:
        "No. The story has no co-op and no split-screen. One player controls both Jason and Lucia.",
    },
    {
      question: "Is GTA Online shutting down?",
      answer:
        "No. Take-Two has said it will keep supporting GTA Online after the release of GTA 6, and it is still getting events.",
    },
    {
      question: "Is there a GTA 6 Online beta?",
      answer:
        "No. Rockstar has not announced a beta. Sites offering beta keys or early access are not from Rockstar.",
    },
  ],
  related: "online",
};

const realLife: TopicGuideData = {
  label: "GTA 6 vs Real Life",
  title: "GTA 6 vs Real Life",
  seoTitle: "GTA 6 vs Real Life: Real Miami Locations",
  description:
    "Where GTA 6 takes place in real life: Leonida is Florida and Vice City is Miami. Compare the regions, neighborhoods and landmarks with the real places.",
  keywords: [
    "gta 6 vs real life",
    "gta 6 versus real life",
    "gta 6 real life locations",
    "where does gta 6 take place",
    "gta 6 is based on which city",
    "gta 6 miami",
    "gta 6 florida",
    "gta 6 vice city real life",
    "gta 6 map vs real life",
    "where is gta 6 airport",
  ],
  quickAnswer:
    "GTA 6 takes place in Leonida, a fictional version of Florida, and its main city, Vice City, is based on Miami and Miami Beach. The Leonida Keys are the Florida Keys, Grassrivers is the Everglades and Ocean Beach is South Beach. The map is squeezed and rearranged, so it feels like a highlight reel of Florida and not a street-by-street copy.",
  hero: {
    src: "/images/real-life-downtown-night.webp",
    alt: "Downtown Vice City at night in GTA 6, with the Sahara Arena, a lit Ferris wheel and high-rise towers",
    caption: `Downtown Vice City, where the arena and the wheel both match real Miami landmarks. ${OFFICIAL}`,
  },
  published: "2026-12-20",
  updated: "2026-12-20",
  sections: [
    {
      id: "regions",
      heading: "GTA 6 regions and their real-life matches",
      blocks: [
        {
          type: "p",
          text: "Rockstar calls the state Leonida and has never published a list of real matches. These come from comparing the game with the real places, and most are widely agreed.",
        },
        {
          type: "table",
          head: ["In GTA 6", "In real life", "How sure is it?"],
          rows: [
            ["Leonida", "Florida", "Certain"],
            ["Vice City", "Miami and Miami Beach", "Certain"],
            ["Vice-Dale County", "Miami-Dade County", "Certain"],
            ["Leonida Keys", "Florida Keys", "Certain"],
            ["Grassrivers", "The Everglades", "Certain"],
            ["Lake Leonida", "Lake Okeechobee", "Strong match"],
            ["Ambrosia", "Clewiston and the sugar country south of Lake Okeechobee", "Strong match"],
            ["Port Gellhorn", "Panama City and Florida's Forgotten Coast", "Strong match"],
            ["Key Lento", "Key Largo", "Strong match"],
            ["Hamlet", "Homestead", "Strong match"],
            ["Mount Kalaga", "Often Providence Canyon in Georgia", "Disputed"],
          ],
        },
      ],
    },
    {
      id: "neighborhoods",
      heading: "Vice City vs Miami, area by area",
      blocks: [
        {
          type: "table",
          head: ["Vice City", "Miami", "What gives it away"],
          rows: [
            ["Ocean Beach", "South Beach and Ocean Drive", "Pastel art deco hotels facing the sand"],
            ["Little Cuba", "Little Havana", "Cafes, murals and Cuban-American street life"],
            ["Stockyard", "Wynwood", "Warehouses covered in murals"],
            ["Downtown", "Downtown Miami and Brickell", "Glass towers on the bay"],
            ["Port Vice City", "PortMiami", "Rows of cruise ships and container cranes"],
            ["Vice City International", "Miami International Airport", "A big hub airport just west of downtown"],
          ],
        },
        {
          type: "figure",
          src: "/images/real-life-vice-beach-hotels.webp",
          alt: "Pastel hotels and apartment blocks along a Vice City canal in GTA 6, with a rooftop basketball court and towers behind",
          caption: `Vice City's beachside blocks borrow heavily from Miami Beach. ${OFFICIAL}`,
        },
      ],
    },
    {
      id: "landmarks",
      heading: "Landmarks you can match",
      blocks: [
        {
          type: "p",
          text: "Some buildings are close enough to spot from a photo. You can open the in-game versions on our [landmark map](/map?category=landmark).",
        },
        {
          type: "table",
          head: ["In GTA 6", "Looks like"],
          rows: [
            ["Sahara Arena", "Kaseya Center, home of the Miami Heat"],
            ["Vice City Ferris Wheel", "Skyviews Miami at Bayside Marketplace"],
            ["Fleeca Field", "loanDepot park, home of the Miami Marlins"],
            ["Megamundo Building", "One Biscayne Tower, Downtown Miami"],
            ["Hotel Dixon", "Hotel Victor, Ocean Drive"],
            ["The Boardwalk", "Hotel Breakwater, Ocean Drive"],
            ["Ocean View Hotel", "The Clevelander, Ocean Drive"],
            ["NINE1NINE nightclub", "E11EVEN, Downtown Miami"],
            ["Vice City Oceanarium", "Miami Seaquarium, Virginia Key"],
            ["T.H. Power Station", "Turkey Point, south of Miami"],
            ["The long Keys bridge", "Seven Mile Bridge, with the old bridge beside it"],
          ],
        },
        {
          type: "figure",
          src: "/images/real-life-keys-bridge.webp",
          alt: "A yellow and white seaplane beside a long causeway bridge over turquoise water in the Leonida Keys in GTA 6",
          caption: `The Keys bridge, with an older span running alongside like the real Seven Mile Bridge. ${OFFICIAL}`,
        },
        {
          type: "p",
          text: "Others are our best guesses: the Rusty Anchor bar looks like the Caribbean Club in Key Largo, and Gellhorn International Raceway looks like Sebring. Real businesses change hands and close, so check before you plan a trip around any of them.",
        },
      ],
    },
    {
      id: "differences",
      heading: "What GTA 6 changes",
      blocks: [
        {
          type: "ul",
          items: [
            "**Distance.** Miami to Key West is about 160 miles by road. In the game you can cross the whole state in one sitting.",
            "**Height.** Florida is nearly flat, and its highest natural point is only 345 feet. Mount Kalaga gives Leonida hills and red canyon walls that the real state doesn't have.",
            "**Missing cities.** There is no convincing match for Orlando, Tampa or Jacksonville, so don't go looking for the theme parks.",
            "**Names.** Almost every business, road and team is renamed, usually with a joke in it.",
            "**Order.** Places that are hours apart in Florida can be neighbors in Leonida.",
          ],
        },
        {
          type: "figure",
          src: "/images/real-life-red-canyon.webp",
          alt: "A road running between tall red canyon walls near Mount Kalaga in GTA 6",
          caption: `The canyon near Mount Kalaga. Nothing in Florida looks like this, which is why many people point to Georgia. ${OFFICIAL}`,
        },
      ],
    },
    {
      id: "wildlife",
      heading: "The wildlife is real too",
      blocks: [
        {
          type: "p",
          text: "The animals are some of the most accurate parts. Alligators fill the wetlands and Florida panthers hunt in the woods. You will also see green iguanas and rhesus macaques, which really do live wild in Florida even though neither is native.",
        },
        {
          type: "figure",
          src: "/images/real-life-airboat.webp",
          alt: "An airboat seen from above among lily pads and alligators in Grassrivers in GTA 6",
          caption: `An airboat in Grassrivers, the game's Everglades. ${OFFICIAL}`,
        },
        {
          type: "p",
          text: "To compare places yourself, open the [interactive map](/map) next to a satellite map of Miami and start with the arena. The bay, the port and the beach all line up from there.",
        },
      ],
    },
  ],
  faqHeading: "GTA 6 real-life locations FAQ",
  faq: [
    {
      question: "Where does GTA 6 take place?",
      answer:
        "In Leonida, a fictional US state based on Florida. The main city is Vice City, which is based on Miami and Miami Beach.",
    },
    {
      question: "Which city is GTA 6 based on?",
      answer:
        "Miami. Vice City borrows its skyline, beaches, port, airport and neighborhoods, including South Beach, Little Havana and Wynwood.",
    },
    {
      question: "Is the GTA 6 map the same as real Florida?",
      answer:
        "No. It uses real places but shrinks the distances, moves things around and adds hills that Florida doesn't have. Orlando, Tampa and Jacksonville have no clear match.",
    },
    {
      question: "Where is the airport in GTA 6?",
      answer:
        "Vice City International is on the west side of Vice City and is modeled on Miami International Airport. It is marked as a landmark on our interactive map.",
    },
    {
      question: "What is Grassrivers in real life?",
      answer:
        "The Everglades, the huge wetland west of Miami. The game has the same airboats, sawgrass and alligators.",
    },
    {
      question: "What is Mount Kalaga based on?",
      answer:
        "Nobody agrees. The red canyon looks most like Providence Canyon in Georgia, but some people point to the hills of north Florida instead. Rockstar has not said.",
    },
  ],
  related: "realLife",
};

const gamesLike: TopicGuideData = {
  label: "Games Like GTA 6",
  title: "10 Games Like GTA 6",
  seoTitle: "10 Games Like GTA 6 for PS5 and Xbox",
  description:
    "Ten games like GTA 6 you can play on PS5 and Xbox Series X|S, sorted by what you enjoyed most: the open world, the crime story, the driving or co-op.",
  keywords: [
    "games like gta 6",
    "gta 6 like games",
    "games similar to gta 6",
    "games like gta 6 for ps5",
    "games like gta 6 for xbox",
    "open world games like gta",
    "what to play after gta 6",
    "crime games like gta",
  ],
  quickAnswer:
    "The closest games to GTA 6 are Red Dead Redemption 2 for the open world and storytelling, GTA 5 for more GTA with an online mode, and Cyberpunk 2077 for a big modern city. For a crime story, pick Mafia: The Old Country or Sleeping Dogs. For co-op, pick Watch Dogs 2 or Saints Row: The Third Remastered.",
  hero: {
    src: "/images/games-like-gta-6-hero.webp",
    alt: "Key art for GTA VI: An Extended Look, with Jason and Lucia wearing bandanas outside a gas station",
    caption: "Jason and Lucia outside a gas station. Official GTA VI key art (Rockstar Games).",
  },
  published: "2026-12-20",
  updated: "2026-12-20",
  sections: [
    {
      id: "at-a-glance",
      heading: "The 10 best games like GTA 6 at a glance",
      blocks: [
        {
          type: "p",
          text: "All ten run on PS5 and Xbox Series X|S. Where it says backward compatible, you are playing the PS4 or Xbox One version on your newer console.",
        },
        {
          type: "table",
          head: ["Game", "Best for", "PS5 and Xbox Series X|S"],
          rows: [
            ["Red Dead Redemption 2", "A living open world", "Backward compatible"],
            ["Grand Theft Auto V", "More GTA, plus online", "Native version"],
            ["Cyberpunk 2077", "A dense modern city", "Native version"],
            ["Mafia: The Old Country", "A focused crime story", "Native version"],
            ["Mafia: Definitive Edition", "1930s gangsters", "Native version"],
            ["Sleeping Dogs: Definitive Edition", "Hand-to-hand fights", "Backward compatible"],
            ["Watch Dogs 2", "Hacking and co-op", "Backward compatible"],
            ["Saints Row: The Third Remastered", "Silly chaos and co-op", "Native version"],
            ["Like a Dragon: Infinite Wealth", "Side activities in the sun", "Native version"],
            ["The Precinct", "Being the police for once", "Native version"],
          ],
        },
      ],
    },
    {
      id: "open-world",
      heading: "If you loved the open world",
      blocks: [
        { type: "h3", text: "Red Dead Redemption 2" },
        {
          type: "p",
          text: "This is the one to play first. It's Rockstar's previous game, and you can see where GTA 6 got its ideas: animals that hunt each other, strangers who remember you, and two carried long guns instead of a pocket arsenal. It's slower and it's a western, but it also has one of the best stories Rockstar has told.",
        },
        {
          type: "figure",
          src: "/images/games-like-gta-6-wildlife.webp",
          alt: "A panther stalking deer at a forest stream near Mount Kalaga in GTA 6",
          caption: `Predators stalking prey in GTA 6. Red Dead Redemption 2 did it first. ${OFFICIAL}`,
        },
        { type: "h3", text: "Cyberpunk 2077" },
        {
          type: "p",
          text: "Night City is the best rival to Vice City for sheer detail. You play in first person, and it leans on role-playing, with skills, dialogue choices and several endings. It had a rough launch in 2020, but the current version is a very different game.",
        },
      ],
    },
    {
      id: "crime-story",
      heading: "If you want a crime story",
      blocks: [
        { type: "h3", text: "Mafia: The Old Country" },
        {
          type: "p",
          text: "Sicily in the early 1900s, with Enzo Favara working his way into a crime family. It's mostly linear and much shorter than GTA 6, which is a relief after 60 hours in Leonida. An update added a free-ride mode if you want to wander.",
        },
        { type: "h3", text: "Mafia: Definitive Edition" },
        {
          type: "p",
          text: "A full remake of the 2002 original, set in the 1930s city of Lost Heaven. It has great cars, sharp suits and a story that knows when to stop. A version for PS5 and Xbox Series X|S arrived in August 2026.",
        },
        { type: "h3", text: "Sleeping Dogs: Definitive Edition" },
        {
          type: "p",
          text: "You are Wei Shen, an undercover officer inside the Hong Kong triads. The melee combat is still better than almost anything in the genre, and the neon city holds up well for a 2014 release. It is often very cheap in sales.",
        },
      ],
    },
    {
      id: "with-friends",
      heading: "If you want to play with friends",
      blocks: [
        {
          type: "p",
          text: "GTA 6 has [no online mode yet](/online), so this is where other games win.",
        },
        { type: "h3", text: "Grand Theft Auto V and GTA Online" },
        {
          type: "p",
          text: "It's the obvious choice. The story still works, and GTA Online has more than ten years of heists, races and businesses to get through with a crew.",
        },
        { type: "h3", text: "Watch Dogs 2" },
        {
          type: "p",
          text: "A sunny San Francisco, a group of likeable hackers, and co-op you can drop into. You can finish many missions without firing a shot, by turning cars, cameras and cranes against people.",
        },
        { type: "h3", text: "Saints Row: The Third Remastered" },
        {
          type: "p",
          text: "Everything GTA takes half-seriously, this doesn't take seriously at all. You can play the entire campaign in two-player co-op.",
        },
      ],
    },
    {
      id: "something-different",
      heading: "If you want something different",
      blocks: [
        { type: "h3", text: "Like a Dragon: Infinite Wealth" },
        {
          type: "p",
          text: "It swaps Florida for Hawaii and shooting for turn-based battles. It still belongs here because of the side activities. There is always something odd to do around the next corner, and the beachfront feels like a cousin of Ocean Beach.",
        },
        { type: "h3", text: "The Precinct" },
        {
          type: "p",
          text: "A top-down police game set in the 1980s. You hand out parking tickets, chase getaway cars and call in helicopters. It looks like the very first GTA games, seen from the other side of the law.",
        },
      ],
    },
    {
      id: "which-first",
      heading: "Which one should you play first?",
      blocks: [
        {
          type: "p",
          text: "Play Red Dead Redemption 2 if you haven't. If you have, choose by time. Mafia: The Old Country is the short one, Cyberpunk 2077 is the long one, and GTA Online never really ends.",
        },
        {
          type: "p",
          text: "If you haven't finished with GTA 6 yet, there are [cheat codes](/cheats), [Easter eggs](/easter-eggs) and [other endings](/endings) to see first.",
        },
      ],
    },
  ],
  faqHeading: "Games like GTA 6 FAQ",
  faq: [
    {
      question: "What game is most like GTA 6?",
      answer:
        "Red Dead Redemption 2 is the closest in how the world behaves, and GTA 5 is the closest in setting and tone. Both are from Rockstar.",
    },
    {
      question: "What should I play after GTA 6?",
      answer:
        "Red Dead Redemption 2 if you want another huge world, Mafia: The Old Country if you want something shorter, or GTA Online if you want to play with friends.",
    },
    {
      question: "What games like GTA 6 have co-op?",
      answer:
        "Watch Dogs 2 and Saints Row: The Third Remastered both have co-op, and GTA 5 has GTA Online. GTA 6 itself has no co-op.",
    },
    {
      question: "Can you play games like GTA 6 on PS4 or Xbox One?",
      answer:
        "Yes. Red Dead Redemption 2, GTA 5, Sleeping Dogs: Definitive Edition, Watch Dogs 2 and Mafia: Definitive Edition all have PS4 and Xbox One versions. GTA 6 doesn't.",
    },
    {
      question: "Are there games like GTA 6 on PC?",
      answer:
        "Yes, all ten games on this list are on PC. GTA 6 is not, and Rockstar has not announced a PC version.",
    },
  ],
  related: "gamesLike",
};

const collectors: TopicGuideData = {
  label: "Collector's Edition & Controllers",
  title: "GTA 6 Collector's Edition and Controllers",
  seoTitle: "GTA 6 Collector's Edition and Controllers",
  description:
    "The GTA 6 collector's box costs $399.99 and has 11 items but no game. See everything inside, plus prices for the white and black GTA 6 PS5 controllers.",
  keywords: [
    "gta 6 collector's edition",
    "gta 6 collectors edition price",
    "gta 6 controller",
    "gta 6 ps5 controller",
    "gta 6 limited edition controller",
    "gta 6 black controller",
    "gta 6 xbox controller",
    "gta 6 the goodtime state",
    "gta 6 ps5 bundle",
    "gta 6 gifts",
  ],
  quickAnswer:
    "The GTA 6 collector's edition is a $399.99 merchandise box called The Goodtime State: Vice City Collection. It has 11 items and is sold only by the Rockstar Store, and it does not include the game. Sony also makes two limited edition GTA 6 DualSense controllers for PS5, in white and black, at $84.99 each. There is no official GTA 6 Xbox controller.",
  hero: {
    src: "/images/collectors-edition-hero.webp",
    alt: "Artwork for The Goodtime State Vice City Collection, with Macca the Gator, a flamingo, a manatee and a purple lowrider",
    caption: "The Goodtime State: Vice City Collection. Official artwork (Rockstar Games).",
  },
  published: "2026-12-20",
  updated: "2026-12-20",
  sections: [
    {
      id: "at-a-glance",
      heading: "GTA 6 special editions and hardware at a glance",
      blocks: [
        {
          type: "table",
          head: ["Product", "US price", "Includes the game?", "Where it's sold"],
          rows: [
            ["Collector's box (The Goodtime State)", "$399.99", "No", "Rockstar Store only"],
            ["White GTA 6 DualSense", "$84.99", "No", "PlayStation Direct and major stores"],
            ["Black GTA 6 DualSense", "$84.99", "No", "PlayStation Direct only in the US"],
            ["GTA 6 Standard Edition", "$79.99", "Yes", "Digital, or a box with a code"],
            ["GTA 6 Ultimate Edition", "$99.99", "Yes", "Digital only"],
          ],
        },
        {
          type: "p",
          text: "If you only want the game, our [editions and price guide](/editions) compares Standard and Ultimate.",
        },
      ],
    },
    {
      id: "whats-inside",
      heading: "What's in the GTA 6 collector's box",
      blocks: [
        {
          type: "p",
          text: "There are 11 items, themed around Macca the Gator and the state of Leonida.",
        },
        {
          type: "table",
          head: ["Item", "Details"],
          rows: [
            ["Macca the Gator figure", "6 inches tall, with a hidden compartment in the base"],
            ["Oakley Frogskins sunglasses", "Matte black with Prizm Sapphire lenses"],
            ["New Era 9FORTY snapback", "A-Frame cap"],
            ["Leonida Keys crossbody bag", "Small shoulder bag"],
            ["Macca the Gator mirror", "Magnetic"],
            ["Chunkee the Manatee shot glass", "One glass"],
            ["Vice City swizzle spoon", "Collectible"],
            ["Vice City keychain", "Shaped like a razor blade"],
            ["Leonida Keys enamel pins", "Nine pins in a metal tin"],
            ["Leonida Keys stickers", "Nine stickers in a stash bag"],
            ["Souvenir poster", "Double-sided, with a map of Leonida on the back"],
          ],
        },
        {
          type: "figure",
          src: "/images/collectors-edition-box.webp",
          alt: "The closed GTA 6 collector's box, black with a silver VI logo on the front and Vice City Leonida on the lid",
          caption: "The box itself. Official product image (Rockstar Games).",
        },
        {
          type: "figure",
          src: "/images/collectors-edition-sunglasses.webp",
          alt: "Matte black Oakley Frogskins sunglasses with blue lenses and a pink logo from the GTA 6 collector's box",
          caption: "The Oakley Frogskins. Official product image (Rockstar Games).",
        },
        {
          type: "figure",
          src: "/images/collectors-edition-poster.webp",
          alt: "Both sides of the Vice City and Leonida souvenir poster from the GTA 6 collector's box",
          caption: "Both sides of the souvenir poster. Official product image (Rockstar Games).",
          height: 1400,
        },
      ],
    },
    {
      id: "does-it-include-the-game",
      heading: "Does the collector's edition include GTA 6?",
      blocks: [
        {
          type: "p",
          text: "No. There is no disc, no download code and no digital license in the box. If you want both, add the price of the game: about $480 in total with the Standard Edition, or $500 with the Ultimate Edition, before shipping and tax.",
        },
        {
          type: "p",
          text: "It costs £349.99 in the UK and €399.99 in Europe. Pre-orders opened on September 24, 2026, and orders started shipping on November 19. Rockstar limits it to one per person and sells it while supplies last, so check the Rockstar Store for current stock before you pay a reseller.",
        },
      ],
    },
    {
      id: "controllers",
      heading: "GTA 6 PS5 controllers: white and black",
      blocks: [
        {
          type: "p",
          text: "Sony announced two limited edition DualSense controllers on September 3, 2026, and both came out with the game on November 19.",
        },
        {
          type: "table",
          head: ["", "White Limited Edition", "Black Limited Edition"],
          rows: [
            ["Theme", "Vice City at daybreak", "Vice City nightlife"],
            ["Finish", "Color-shifting, with molded palm trees", "Color-shifting, with molded palm trees"],
            ["US price", "$84.99", "$84.99"],
            ["UK and Europe", "£74.99 / €84.99", "£74.99 / €84.99"],
            ["Where to buy", "PlayStation Direct, Walmart, Target, GameStop, Best Buy", "PlayStation Direct, plus selected stores outside the US"],
          ],
        },
        {
          type: "p",
          text: "The black one is harder to find because fewer places sell it. Both sold out quickly when pre-orders opened, and the white one has come back in stock at some stores since. Resellers have asked $130 and up, so compare with the $84.99 retail price first.",
        },
        {
          type: "h3",
          text: "Do they play any better?",
        },
        {
          type: "p",
          text: "No. Only the look is different. GTA 6 uses haptic feedback and adaptive triggers on every DualSense, so the one that came with your PS5 feels exactly the same in the game.",
        },
      ],
    },
    {
      id: "xbox-and-bundles",
      heading: "Is there a GTA 6 Xbox controller or PS5 bundle?",
      blocks: [
        {
          type: "p",
          text: "Not an official one. Neither Microsoft nor Rockstar has announced a GTA 6 Xbox controller, and the DualSense doesn't work on Xbox. If you see an Xbox pad with GTA 6 artwork, it is a custom or unlicensed design.",
        },
        {
          type: "p",
          text: "Sony hasn't announced a GTA 6 console or an official PS5 bundle either. Some stores put a PS5 and a game code together themselves. That can be convenient, but add up the separate prices before assuming it's a deal. If you're not sure which console to get, see our [platform comparison](/platforms).",
        },
      ],
    },
    {
      id: "worth-it",
      heading: "Is the collector's box worth it?",
      blocks: [
        {
          type: "p",
          text: "Most people should skip it. Nothing in the box changes the game, and the sunglasses and cap are the only items with obvious value outside a display shelf. If you would wear both and want the figure, the price starts to make sense.",
        },
        {
          type: "p",
          text: "If you're buying for a fan on PS5, a controller is the safer gift. Rockstar's T-shirts, caps and bags cost far less, and you can see them in our [setup and merch guide](/blog/gta-6-setup-and-merch).",
        },
      ],
    },
  ],
  faqHeading: "GTA 6 collector's edition and controller FAQ",
  faq: [
    {
      question: "How much is the GTA 6 collector's edition?",
      answer:
        "$399.99 in the US, £349.99 in the UK and €399.99 in Europe, before shipping and tax. The game is not included.",
    },
    {
      question: "Does the GTA 6 collector's edition come with the game?",
      answer:
        "No. The Goodtime State: Vice City Collection is merchandise only. There is no disc or download code, so you need to buy the game separately.",
    },
    {
      question: "How much is the GTA 6 PS5 controller?",
      answer:
        "$84.99 in the US, £74.99 in the UK and €84.99 in Europe. The white and black versions cost the same.",
    },
    {
      question: "Is there a GTA 6 controller for Xbox?",
      answer:
        "No official one has been announced. The two GTA 6 limited edition controllers are PS5 DualSense controllers, and they don't work on Xbox.",
    },
    {
      question: "Is there a GTA 6 PS5 bundle?",
      answer:
        "Sony has not announced an official GTA 6 PS5 bundle. Some stores sell a PS5 together with a game code, but those are their own packages.",
    },
    {
      question: "Where can I buy the GTA 6 collector's edition?",
      answer:
        "Only from the Rockstar Store, while supplies last, with a limit of one per person. Anyone else selling it is a reseller.",
    },
  ],
  related: "collectors",
};

const choices: TopicGuideData = {
  label: "Story Choices",
  title: "GTA 6 Choices: Who Can You Save?",
  seoTitle: "GTA 6 Choices: Save Nicole, Kill Felipe or Not",
  description:
    "Every GTA 6 choice that decides who lives: how to save Nicole in The Cartel Heist, whether to kill or spare Felipe, if Yago can be saved, and what you get.",
  keywords: [
    "gta 6 choices",
    "gta 6 how to save nicole",
    "gta 6 kill felipe or not",
    "gta 6 kill or spare felipe",
    "gta 6 is it possible to save yago",
    "gta 6 save or leave yago",
    "gta 6 cartel heist perfect run",
    "gta 6 cartel heist 10 million",
    "gta 6 spare or kill arnold",
    "gta 6 do choices matter",
  ],
  warning: "Story spoilers for Chapters 1 to 5. This page names characters who can die.",
  quickAnswer:
    "You can save Nicole in GTA 6 by finishing The Cartel Heist without an alarm and with all $10 million. If you don't, Felipe abandons the crew, and a later mission lets you kill him for $20,000 or spare him for his '80 Impaler. Sparing him is better for your criminal profile. Yago can't be saved, whichever option you pick.",
  hero: {
    src: "/images/choices-hero.webp",
    alt: "Jason and Lucia seen from behind, carrying bags and guns towards a burning car at night in GTA 6",
    caption: OFFICIAL,
  },
  published: "2026-12-20",
  updated: "2026-12-20",
  sections: [
    {
      id: "every-choice",
      heading: "Every choice that decides who lives",
      blocks: [
        {
          type: "p",
          text: "Most deaths in GTA 6 are part of the story and nothing you do will stop them. These are the moments where you get a say, in the order you reach them.",
        },
        {
          type: "table",
          head: ["Who and where", "Can you save them?", "What changes"],
          rows: [
            [
              "Arnold, in Hey Arnold! (Chapter 1)",
              "Yes. Kill or spare.",
              "Sparing keeps your profile cleaner. Some guides also report $10,000 from Brian in Chapter 4.",
            ],
            [
              "Halifax, in Dubious Provenance (Chapter 3)",
              "Yes. Shoot or spare.",
              "Sparing is better for your profile.",
            ],
            [
              "Yago, in Brother to Brother (from Chapter 3)",
              "No. Both options end the same way.",
              "Leaving him marks you as Ruthless. Trying to save him doesn't.",
            ],
            [
              "Nicole, in The Cartel Heist (Chapter 3)",
              "Yes, with a perfect run.",
              "A quiet escape with the full $10 million, and Felipe stays loyal.",
            ],
            [
              "Felipe, in Bad Driver! (Chapter 4)",
              "Yes. Kill or spare.",
              "$20,000 for killing him, or his '80 Impaler for sparing him.",
            ],
            [
              "Omar, in VCIA Takedown (Chapter 4)",
              "Yes. Wound him or knock him out.",
              "Killing him counts against your profile.",
            ],
          ],
        },
        {
          type: "p",
          text: "The last big decision, what to do with Captain Méndez in Chapter 5, changes the ending itself. It has its own page: [every GTA 6 ending](/endings).",
        },
      ],
    },
    {
      id: "save-nicole",
      heading: "How to save Nicole in The Cartel Heist",
      blocks: [
        {
          type: "p",
          text: "Nicole Park is the crew's safe cracker. She lives if you leave the bank with all ten $1 million stacks and no alarm. Take nine, or trip an alarm, and she is shot during the escape.",
        },
        {
          type: "p",
          text: "The vault timer decides it. A good run gives you about 55 seconds inside, which is enough for all ten stacks. A bad one gives you about 31, which isn't. Four earlier missions affect how long you get.",
        },
        {
          type: "table",
          head: ["Mission before the heist", "What to do", "How you know it worked"],
          rows: [
            [
              "Company Property",
              "Stop the police cars ramming Brian's truck",
              "You arrive with every piece of cargo",
            ],
            [
              "Safe Word",
              "Keep practicing on the safe with Nicole",
              "She tells you it was a perfect run",
            ],
            [
              "The Missing Link",
              "Question Monty until he has nothing left",
              "The game shows Fully Interrogated",
            ],
            [
              "Hidden Charges",
              "Ask for help, then plant all three charges",
              "All three cell towers are rigged",
            ],
          ],
        },
        { type: "h3", text: "On the day" },
        {
          type: "ol",
          items: [
            "**Make a manual save** in its own slot before you start The Cartel Heist.",
            "**Turn on Simplified Minigames** in the settings. It makes the safe easier, and you can switch it off afterwards.",
            "**Call Nicole as Lucia** first. Two guides include this step, and it only takes a minute.",
            "**Gather the hostages** in the middle of the lobby and watch the man in the side office, who reaches for a gun. Knock him out. Don't kill anyone.",
            "**Let the guard downstairs switch off the alarms** before you knock him out. Wait for the message that says they're disabled.",
            "**Clear the roof quickly** as Jason, so nobody reaches the alarm panel. Aim for the legs.",
            "**Hook the cable on the safe fast, then listen.** A chime means you have the long timer. If you don't hear it, load the last checkpoint and try that part again.",
            "**Grab the stacks in the middle first,** then work around the edge until you have all ten.",
          ],
        },
        {
          type: "figure",
          src: "/images/choices-raul.webp",
          alt: "Official artwork of Raul Bautista in a pale suit holding a red leather bag in GTA 6",
          caption: "Raul Bautista, who plans the bank job. Official GTA VI artwork (Rockstar Games).",
        },
        {
          type: "tip",
          text: "**One disagreement.** Nearly every guide says Nicole survives a perfect run. One says she can't be saved at all. The perfect run is also the biggest payout, so it's worth doing either way.",
        },
      ],
    },
    {
      id: "felipe",
      heading: "Should you kill or spare Felipe?",
      blocks: [
        {
          type: "p",
          text: "Felipe is the getaway driver who leaves when The Cartel Heist goes wrong. Andrea then asks you to track him down to Jacob's Tavern in Millport, in an optional Chapter 4 mission called Bad Driver!",
        },
        {
          type: "table",
          head: ["What you get", "Kill Felipe", "Spare Felipe"],
          rows: [
            ["Money", "$20,000 from Andrea", "Nothing from Andrea"],
            [
              "Car",
              "None",
              "His Declasse '80 Impaler, which you collect later after he texts you",
            ],
            ["Criminal profile", "No bonus", "A boost toward Professional"],
            ["Story", "No change", "No change"],
          ],
        },
        {
          type: "p",
          text: "**Spare him if you want the best ending,** because that needs a Professional profile. **Kill him if you need the cash.** The Impaler won't make up the difference: it sells for about $2,450, and costs $1,050 to register if you'd rather keep it.",
        },
        {
          type: "p",
          text: "Play Bad Driver! before you start Power Play, or you lose the mission and both rewards. If it never showed up in the first place, that's good news: Felipe stayed, so you got the perfect heist.",
        },
        {
          type: "figure",
          src: "/images/choices-armed.webp",
          alt: "Jason and Lucia standing side by side with guns in a dark building in GTA 6",
          caption: OFFICIAL,
        },
      ],
    },
    {
      id: "yago",
      heading: "Is it possible to save Yago?",
      blocks: [
        {
          type: "p",
          text: "No. At the end of Brother to Brother his car flips, and you can choose Save Yago or Leave Yago. Jason can't get the door open in time, so the car explodes either way.",
        },
        {
          type: "p",
          text: "Pick Save Yago anyway. Leaving him puts a Ruthless mark on Jason's criminal profile. You keep Yago's car whichever you choose. His missions are part of the [Strangers & Freaks](/strangers-and-freaks) list.",
        },
      ],
    },
    {
      id: "do-choices-matter",
      heading: "Do your choices change the ending?",
      blocks: [
        {
          type: "p",
          text: "Not directly. Saving any one person on this list doesn't switch you to a different ending. What counts is the total: each time you spare someone your criminal profile stays cleaner, and the best ending needs a Professional profile, a strong relationship and $2,000,000 saved.",
        },
        {
          type: "p",
          text: "There's no mission replay during the story, and the autosave gets overwritten. Make a manual save before each mission in the first table, because you can't save once a mission has started. The [missions page](/missions) shows where each one falls in its chapter.",
        },
      ],
    },
  ],
  faqHeading: "GTA 6 choices FAQ",
  faq: [
    {
      question: "How do you save Nicole in GTA 6?",
      answer:
        "Finish The Cartel Heist without setting off an alarm and take all ten $1 million stacks. Doing Company Property, Safe Word, The Missing Link and Hidden Charges properly beforehand gives you enough time in the vault.",
    },
    {
      question: "Should you kill Felipe in GTA 6 or not?",
      answer:
        "Spare him if you are aiming for the best ending, since it helps your criminal profile and gets you his Declasse '80 Impaler. Kill him if you would rather have $20,000. The story carries on the same way.",
    },
    {
      question: "Is it possible to save Yago in GTA 6?",
      answer:
        "No. Yago dies in Brother to Brother whichever option you choose. Choosing Save Yago avoids a Ruthless mark on your criminal profile.",
    },
    {
      question: "Why did I not get the Bad Driver! mission?",
      answer:
        "It only appears if Felipe abandoned you, which happens when The Cartel Heist goes loud or you take less than $10 million. It also disappears if you start Power Play first.",
    },
    {
      question: "Should you kill or spare Arnold in GTA 6?",
      answer:
        "Spare him. It keeps your criminal profile cleaner, and some guides report a $10,000 payment from Brian in Chapter 4.",
    },
    {
      question: "Can you replay missions to change a choice in GTA 6?",
      answer:
        "No. There is no mission replay during the story, so the only way back is a manual save from before the mission.",
    },
  ],
  related: "choices",
};

const ROCKSTAR_ARTWORK = "https://www.rockstargames.com/VI/media/artwork-wallpapers";
const ROCKSTAR_SCREENSHOTS = "https://www.rockstargames.com/VI/media/screenshots";

const wallpapers: TopicGuideData = {
  label: "Wallpapers",
  title: "GTA 6 Wallpapers in 4K",
  seoTitle: "GTA 6 Wallpapers: Free 4K and Phone Downloads",
  description:
    "Free official GTA 6 wallpapers in 4K for desktop, phone, tablet and ultrawide: what each one looks like, which size to choose, and where to download them.",
  keywords: [
    "gta 6 wallpaper",
    "gta 6 wallpapers",
    "gta 6 4k wallpaper",
    "gta 6 wallpaper phone",
    "gta 6 wallpaper iphone",
    "gta 6 wallpaper pc",
    "gta 6 ultrawide wallpaper",
    "gta 6 4k screenshots",
    "gta 6 images",
    "gta 6 cover art",
    "gta 6 map poster",
  ],
  quickAnswer:
    "The best GTA 6 wallpapers are free on Rockstar's own website, in the Artwork & Wallpapers section. There are 28 pieces as of December 20, 2026, in 4K for desktop (3840 x 2160), phone (2160 x 4800), tablet and ultrawide (5120 x 2160). You can save one at a time or download them all in a single 324 MB zip file. No account is needed.",
  hero: {
    src: "/images/wallpapers-hero.webp",
    alt: "GTA 6 wallpaper of Jason and Lucia holding each other on a beach at sunset, with palm trees and the Vice City skyline behind them",
    caption: "Jason and Lucia Beach, one of the official wallpapers. Artwork by Rockstar Games.",
  },
  published: "2026-12-20",
  updated: "2026-12-20",
  sections: [
    {
      id: "download",
      heading: "Where to download GTA 6 wallpapers",
      blocks: [
        {
          type: "p",
          text: "Get them from Rockstar. The pictures on this page are smaller previews so you can see what's there. The full-size files are on the official site, they're free, and they have no watermarks.",
        },
        {
          type: "downloads",
          links: [
            { href: ROCKSTAR_ARTWORK, label: "Official wallpapers" },
            { href: ROCKSTAR_SCREENSHOTS, label: "Official 4K screenshots" },
          ],
          note: "Both open rockstargames.com in a new tab.",
        },
        {
          type: "ol",
          items: [
            "Open the official wallpapers page and pick a piece you like.",
            "Click it to see the sizes, then choose the one that fits your screen.",
            "For everything at once, use Download All at the top. The zip file is 324 MB, so do that on Wi-Fi.",
          ],
        },
      ],
    },
    {
      id: "sizes",
      heading: "Which size should you pick?",
      blocks: [
        {
          type: "p",
          text: "Most pieces come in six shapes. Picking the right one matters more than the number of pixels, because the wrong shape gets cropped.",
        },
        {
          type: "table",
          head: ["Size name", "Pixels", "Best for"],
          rows: [
            ["Landscape", "3840 x 2160 (4K)", "PC, Mac and TV"],
            ["Ultrawide", "5120 x 2160", "21:9 monitors"],
            ["Phone", "2160 x 4800", "iPhone and Android lock screens"],
            ["Tablet", "Up to 3840 x 3840", "iPad and Android tablets, either way up"],
            ["Portrait", "2160 x 3840", "Monitors turned on their side"],
            ["Square", "2160 x 2160", "Profile pictures"],
          ],
        },
        {
          type: "p",
          text: "Versions with the GTA VI logo only come in landscape, portrait and square. For a phone, use the plain version, which leaves room for the clock.",
        },
      ],
    },
    {
      id: "phone",
      heading: "Best GTA 6 phone wallpapers",
      blocks: [
        {
          type: "figure",
          src: "/images/wallpapers-phone.webp",
          alt: "Four tall GTA 6 phone wallpapers side by side: Jason and Lucia on a car, on a beach, on a rooftop with a police helicopter, and the Vice City postcard",
          caption: "Four of the phone versions. Artwork by Rockstar Games.",
        },
        {
          type: "ul",
          items: [
            "**Jason and Lucia Rooftop** has the most empty sky, so your clock and widgets stay readable.",
            "**Jason and Lucia 01** is the original key art, with the pair sitting on a car under the palms.",
            "**The postcards** keep the picture in the middle and a plain color around it, which suits a home screen full of icons.",
          ],
        },
        { type: "h3", text: "How to set it" },
        {
          type: "ul",
          items: [
            "**iPhone:** save the picture to Photos, then open Settings, Wallpaper, Add New Wallpaper.",
            "**Android:** open the picture in your gallery app and choose Set as wallpaper from the menu.",
            "**Windows:** right-click the file and choose Set as desktop background.",
            "**Mac:** open System Settings, Wallpaper, then add the photo.",
          ],
        },
      ],
    },
    {
      id: "desktop",
      heading: "Best 4K desktop wallpapers",
      blocks: [
        {
          type: "figure",
          src: "/images/wallpapers-robbery.webp",
          alt: "GTA 6 wallpaper of Jason and Lucia pulling up bandanas outside a gas station at dusk",
          caption: "Jason and Lucia Robbery. Artwork by Rockstar Games.",
        },
        {
          type: "p",
          text: "**Jason and Lucia Robbery** works well on a desktop because the pair stand to the right, so icons on the left don't cover any faces. **Rooftop** does the same with the whole city behind it. If you want every character at once, choose the **Official Cover Art**.",
        },
        {
          type: "figure",
          src: "/images/wallpapers-characters.webp",
          alt: "Six GTA 6 character wallpapers in a grid: Boobie Ike, Brian Heder, Cal Hampton, Dre'Quan Priest, Raul Bautista and Real Dimez",
          caption:
            "Boobie Ike, Brian Heder and Cal Hampton, then Dre'Quan Priest, Raul Bautista and Real Dimez. Artwork by Rockstar Games.",
          height: 610,
        },
        {
          type: "p",
          text: "The main supporting characters have one each. If you're not sure who somebody is, our [characters page](/characters) introduces them all.",
        },
      ],
    },
    {
      id: "postcards",
      heading: "Leonida postcards and posters",
      blocks: [
        {
          type: "figure",
          src: "/images/wallpapers-postcards.webp",
          alt: "Six GTA 6 postcard wallpapers: Vice City, Leonida Keys, Grassrivers, Port Gellhorn, Ambrosia and Mount Kalaga National Park",
          caption: "One postcard for each region of Leonida. Artwork by Rockstar Games.",
          height: 610,
        },
        {
          type: "p",
          text: "There's a postcard for each of the six regions. The same section has two posters, the cover art and the map of Leonida, and both come in a larger version made for printing. For a map you can search, use our [interactive map](/map) instead.",
        },
      ],
    },
    {
      id: "screenshots",
      heading: "GTA 6 images and 4K screenshots",
      blocks: [
        {
          type: "p",
          text: "If you'd rather have a picture from the game itself, Rockstar also has 138 screenshots to download. The ones we checked are all 3840 x 2160, so they fill a 4K screen without stretching. They come in landscape only.",
        },
        {
          type: "figure",
          src: "/images/wallpapers-skyline.webp",
          alt: "The Vice City skyline lit up at dusk under a purple sky in GTA 6",
          caption: "Vice City 27, one of the 4K screenshots. Official GTA VI screenshot (Rockstar Games).",
        },
        {
          type: "p",
          text: "There's also an animated version of the cover art in the videos section, if your computer can use a video as its background.",
        },
        {
          type: "tip",
          text: "**About using them.** They're free to download for your own screens, but the artwork still belongs to Rockstar Games. Don't sell prints or put them on products.",
        },
      ],
    },
  ],
  faqHeading: "GTA 6 wallpaper FAQ",
  faq: [
    {
      question: "Where can I download GTA 6 wallpapers for free?",
      answer:
        "From the Artwork & Wallpapers section of Rockstar's official GTA VI website. Every piece is free, has no watermark and needs no account.",
    },
    {
      question: "Are there GTA 6 wallpapers in 4K?",
      answer:
        "Yes. The landscape versions are 3840 x 2160, which is 4K, and the ultrawide versions are 5120 x 2160.",
    },
    {
      question: "What size is a GTA 6 phone wallpaper?",
      answer:
        "The official phone versions are 2160 x 4800 pixels, a tall 20:9 shape that suits current iPhones and Android phones.",
    },
    {
      question: "How many official GTA 6 wallpapers are there?",
      answer:
        "Rockstar lists 28 pieces of artwork and wallpapers as of December 20, 2026, most of them in six sizes. It has added more over time.",
    },
    {
      question: "Is there a GTA 6 wallpaper without the logo?",
      answer:
        "Yes. The Jason and Lucia pieces come without a logo by default, and most also have a separate version with the logo added.",
    },
    {
      question: "Where can I get GTA 6 screenshots in 4K?",
      answer:
        "From the Screenshots section of Rockstar's official GTA VI website. It has 138 screenshots, which you can save one by one or together.",
    },
  ],
  related: "wallpapers",
};

export const topicGuides = {
  gameplay,
  endings,
  choices,
  online,
  "real-life-locations": realLife,
  "games-like-gta-6": gamesLike,
  "collectors-edition": collectors,
  wallpapers,
} satisfies Record<string, TopicGuideData>;

export type GuideSlug = keyof typeof topicGuides;
