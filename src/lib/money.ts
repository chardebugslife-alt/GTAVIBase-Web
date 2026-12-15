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

export const moneyUpdated = "2026-12-06";
export const moneyUpdatedLabel = "December 6, 2026";

export const moneyIntro =
  "The GTA 6 van duplication money method no longer works. It doubled your cash by dropping and picking up bags in the warehouse near Hamlet, but Rockstar's latest update to the game stopped it. We keep the steps below as a record of how it worked, not as a guide to follow.";

export const moneyPatchedNote =
  "Status: patched. As of Rockstar's latest game update (checked December 6, 2026) the Hamlet warehouse duplication method no longer works. Do not rely on older videos or guides that still show it.";

export const moneyFaq = [
  {
    question: "Is the GTA 6 money method patched?",
    answer:
      "Yes. The van duplication method at the warehouse near Hamlet no longer works after Rockstar's latest update to the game.",
  },
  {
    question: "Does the GTA 6 duplication glitch still work?",
    answer:
      "No. The bag duplication from the Hamlet warehouse was stopped by Rockstar's latest update, so dropping and picking up the bags no longer doubles your money.",
  },
  {
    question: "What is the best way to make money in GTA 6 now?",
    answer:
      "We have not verified a replacement for the patched duplication method, and Rockstar has not published a money guide. We will update this page when a new method is confirmed.",
  },
];

export const moneyMethods: MoneyMethod[] = [
  {
    id: "van-duplication",
    name: "Money Duplication",
    heading: "Money Duplication (patched)",
    summary:
      "Patched. This method positioned two teddy-bear vans inside a warehouse near Hamlet to force a duplication, giving four vans to loot for nearly $11,000 every 20 seconds. It no longer works.",
    steps: [
      "Go to the warehouse near Hamlet. Refer to the teal star marker in the image below.",
      "Take the product from the back of the van.",
      "Switch character and then switch back. You will notice the product has spawned back.",
      "Repeat until you have filled both bags up.",
      "Crouch and drop both bags.",
      "WITHOUT moving the left analog stick, use the right analog stick to look at your bags and pick them up. You will notice that once you have picked them up, your money has doubled.",
      "Repeat until the method is patched. It now has been, so stop here.",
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
