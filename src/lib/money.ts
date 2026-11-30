/**
 * GTA 6 money-method guide at /money. Descriptions are restated without added
 * commentary.
 */
export type MoneyMethod = {
  id: string;
  name: string;
  /** Keyword-bearing heading shown on the page. */
  heading: string;
  /** One-sentence quotable summary (also used in structured data). */
  summary: string;
  /** Numbered steps, restated step by step. */
  steps: string[];
  /** Optional reference image shown under a step, keyed by step index. */
  stepImages?: Record<number, { src: string; alt: string }>;
};

export const moneyUpdated = "2026-11-30";
export const moneyUpdatedLabel = "November 30, 2026";

export const moneyIntro =
  "Looking for the best money method in GTA 6, or the quickest way to make money in GTA6? This van duplication method is a fast GTA VI money glitch that doubles your cash by dropping and picking up your bags. It works from Chapter 2 onwards, and the steps are below.";

export const moneyMethods: MoneyMethod[] = [
  {
    id: "van-duplication",
    name: "Money Duplication",
    heading: "Money Duplication",
    summary:
      "Two teddy-bear vans are positioned inside a warehouse near Hamlet to force a duplication, giving four vans to loot for nearly $11,000 every 20 seconds.",
    steps: [
      "Go to the warehouse near Hamlet. Refer to the teal star marker in the image below.",
      "Take the product from the back of the van.",
      "Switch character and then switch back. You will notice the product has spawned back.",
      "Repeat until you have filled both bags up.",
      "Crouch and drop both bags.",
      "WITHOUT moving the left analog stick, use the right analog stick to look at your bags and pick them up. You will notice that once you have picked them up, your money has doubled.",
      "Repeat until the method has been patched by Rockstar.",
    ],
    stepImages: {
      0: {
        src: "/images/money-van-duplication-step-1.webp",
        alt: "GTA 6 map showing the warehouse location near Hamlet in South Vice-Dale County",
      },
      1: {
        src: "/images/money-van-duplication-step-2.webp",
        alt: "Player character taking the product from the back of a teddy-bear van in GTA 6",
      },
      2: {
        src: "/images/money-van-duplication-step-3.webp",
        alt: "GTA 6 character switch screen showing the Jason and Lucia portraits with the R1 switch prompt",
      },
      3: {
        src: "/images/money-van-duplication-step-4.webp",
        alt: "Player character looting a teddy-bear van inside the warehouse in GTA 6, with a $12,000 stash and a +$1,200 pickup",
      },
      4: {
        src: "/images/money-van-duplication-step-5.webp",
        alt: "Player character crouching to drop both bags on the ground in GTA 6",
      },
      5: {
        src: "/images/money-van-duplication-step-6.webp",
        alt: "Player character carrying both bags after picking them up in GTA 6, with the balance showing $57,600",
      },
    },
  },
];
