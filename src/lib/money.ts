/**
 * GTA 6 money-method guide at /money. Compiled from the AvrgGmr video
 * walkthrough; descriptions are restated without added commentary.
 */
export type MoneyMethod = {
  id: string;
  name: string;
  /** Keyword-bearing heading shown on the page. */
  heading: string;
  /** Video timestamps as m:ss strings. */
  start: string;
  end: string;
  /** One-sentence quotable summary (also used in structured data). */
  summary: string;
  /** Numbered steps, restated from the walkthrough. */
  steps: string[];
  /** Facts stated in the walkthrough, as short bullets. */
  facts: string[];
};

export const moneyUpdated = "2026-11-28";
export const moneyUpdatedLabel = "November 28, 2026";

export const moneyIntro =
  "This page lists three money methods for Grand Theft Auto VI that rely on looting vans and respawning their contents. The walkthrough they come from covers each one from Chapter 2 onwards. Each method below gives its summary, steps and video timestamps.";

export const moneyMethods: MoneyMethod[] = [
  {
    id: "van-duplication",
    name: "Van duplication",
    heading: "Method 1: Van duplication money method",
    start: "0:28",
    end: "6:26",
    summary:
      "Two teddy-bear vans are positioned inside a warehouse near Hamlet to force a duplication, giving four vans to loot for nearly $11,000 every 20 seconds.",
    steps: [
      "Go to the warehouse near Hamlet shown in the video.",
      "Position the two teddy-bear vans inside the warehouse as shown.",
      "The positioning forces a duplication, which results in four vans.",
      "Loot the four vans.",
    ],
    facts: [
      "Payout: nearly $11,000 every 20 seconds.",
      "Vans: two teddy-bear vans become four after the duplication.",
      "Location: an iconic warehouse near Hamlet.",
      "The same section of the video covers creating stash bags of \"infinite\" value: while carrying a full bag, double-tap the loot prompt.",
    ],
  },
  {
    id: "apartment",
    name: "At your apartment",
    heading: "Method 2: Money method at your apartment",
    start: "6:27",
    end: "9:13",
    summary:
      "Stolen loot vans are parked in the player's apartment parking spaces; the vans' contents respawn after looping around the block or switching characters.",
    steps: [
      "Park the stolen loot vans in your apartment parking spaces.",
      "Loop around the block, or switch characters.",
      "The vans' contents respawn.",
      "Loot the vans again.",
    ],
    facts: [
      "Location: the parking spaces at your apartment (safe house).",
      "Respawn triggers: looping around the block or switching characters.",
    ],
  },
  {
    id: "fence",
    name: "By a fence",
    heading: "Method 3: Money method by a fence",
    start: "9:14",
    end: "11:05",
    summary:
      "A garage near a fence location (such as Port Gellhorn) is used with the Scooter Bros app: after looting the van, the player drives into the garage and resets the vehicle, which respawns the bricks in the van.",
    steps: [
      "Loot the van near a fence location, such as Port Gellhorn.",
      "Drive the van into the nearby garage.",
      "Use the Scooter Bros app to reset the vehicle.",
      "The bricks in the van respawn.",
      "Loot the van again.",
    ],
    facts: [
      "Location: a garage near a fence, for example at Port Gellhorn.",
      "Respawn trigger: resetting the vehicle through the Scooter Bros app.",
      "Character switching is not used in this method.",
    ],
  },
];

export type MoneyFaq = { question: string; answer: string };

export const moneyFaq: MoneyFaq[] = [
  {
    question: "How do you make money in GTA 6?",
    answer:
      "Three methods covered in one walkthrough are van duplication near Hamlet, looting vans parked at your apartment, and looting a van next to a fence such as Port Gellhorn. Each relies on the contents of loot vans respawning.",
  },
  {
    question: "What is the GTA 6 van duplication method?",
    answer:
      "Two teddy-bear vans are positioned inside a warehouse near Hamlet to force a duplication, which results in four vans to loot. The walkthrough reports nearly $11,000 every 20 seconds.",
  },
  {
    question: "Where is the GTA 6 infinite money spot at the apartment?",
    answer:
      "The parking spaces at your own apartment. Loot vans parked there respawn their contents after you loop around the block or switch characters.",
  },
  {
    question: "How does the Scooter Bros app work in the fence money method?",
    answer:
      "After looting the van, the player drives it into a garage near a fence (for example at Port Gellhorn) and uses the Scooter Bros app to reset the vehicle. The reset respawns the bricks in the van.",
  },
  {
    question: "From which chapter can you use these money methods?",
    answer:
      "The walkthrough covers all three methods from Chapter 2 onwards.",
  },
  {
    question: "What is the GTA 6 infinite stash bag?",
    answer:
      "A technique in the van-duplication section: while carrying a full bag, double-tapping the loot prompt creates a stash bag of \"infinite\" value.",
  },
];

export const moneySource = {
  title: "GTA 6 money methods walkthrough",
  publisher: "AvrgGmr (YouTube)",
  url: "https://www.youtube.com/@avrg-gmr",
};
