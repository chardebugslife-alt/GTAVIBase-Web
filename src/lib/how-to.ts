/**
 * GTA 6 how-to articles. The hub lives at /how-to and every article has its own
 * page at /how-to/[slug]. Each article is optimised for search (SEO), answer
 * engines (AEO: a quotable quick answer, numbered steps and an FAQ) and
 * generative engines (GEO: clear entities, dates and consistent facts).
 */
export type HowToStepImage = { src: string; alt: string };

export type HowToMethod = {
  id: string;
  heading: string;
  /** One-sentence quotable summary (also used in structured data). */
  summary: string;
  steps: string[];
  /** Optional reference image shown under a step, keyed by step index. */
  stepImages?: Record<number, HowToStepImage>;
};

/** Free-form section shown after the methods: paragraphs and/or a bullet list. */
export type HowToSection = {
  id: string;
  heading: string;
  paragraphs?: string[];
  list?: string[];
};

export type HowToFaq = { question: string; answer: string };

export type HowToArticle = {
  slug: string;
  /** The H1 shown on the page. */
  title: string;
  /** <title> tag; keyword-first, under ~60 characters where possible. */
  seoTitle: string;
  /** Meta description, ~150 characters. */
  description: string;
  keywords: string[];
  /** Answer-first paragraph at the top, written to be quoted by answer engines. */
  quickAnswer: string;
  /** Card/OG image (WebP, ~800px wide). */
  thumbnail: HowToStepImage;
  /** ISO dates. */
  published: string;
  updated: string;
  methods: HowToMethod[];
  sections?: HowToSection[];
  faq: HowToFaq[];
};

export const howToHubIntro =
  "Step-by-step how-to guides for Grand Theft Auto VI, each with screenshots and a quick answer at the top.";

export const howToArticles: HowToArticle[] = [
  {
    slug: "repair-vehicle",
    title: "How to Repair Your Vehicle in GTA 6",
    seoTitle: "How to Repair Your Vehicle in GTA 6 (Scooter Bros, 2026/2027)",
    description:
      "Fix your damaged car in GTA 6 in five quick steps with screenshots, using the Scooter Bros app. Includes the repair cost.",
    keywords: [
      "how to repair vehicle gta 6",
      "how to repair car gta 6",
      "how to fix car gta 6",
      "how to fix vehicle gta 6",
      "how to repair your car in gta 6",
      "gta 6 repair vehicle",
      "gta 6 repair car",
      "gta 6 vehicle repair cost",
      "gta 6 scooter bros app",
      "gta 6 scooter bros repair",
      "gta vi how to repair vehicle",
      "gta6 how to repair car",
    ],
    quickAnswer:
      "To repair your vehicle in GTA 6, sit in the damaged vehicle, press up on the D-pad, open the Scooter Bros app, select the vehicle you are in and click Repair. In the example shown, the repair cost $825: a $100 base rate plus $725 for repairs.",
    thumbnail: {
      src: "/images/how-to-repair-vehicle-thumb.webp",
      alt: "Damaged, smoking blue SUV on the roadside in GTA 6, ready to be repaired with the Scooter Bros app",
    },
    published: "2026-11-28",
    updated: "2026-11-28",
    methods: [
      {
        id: "scooter-bros-app",
        heading: "Method 1: Repair with the Scooter Bros app",
        summary:
          "Use the Scooter Bros app on your in-game phone to repair the vehicle you are sitting in.",
        steps: [
          "Be seated in your damaged vehicle.",
          "Press the up arrow on the D-pad and click on the Scooter Bros app.",
          "Select the vehicle you are in.",
          "Click on Repair vehicle.",
          "And that's it, your vehicle is now fixed.",
        ],
        stepImages: {
          0: {
            src: "/images/how-to-repair-scooter-bros-step-1.webp",
            alt: "Player seated in a damaged, smoking blue SUV on the roadside in GTA 6",
          },
          1: {
            src: "/images/how-to-repair-scooter-bros-step-2.webp",
            alt: "Scooter Bros app opening on the in-game phone while the player sits in a vehicle in GTA 6",
          },
          2: {
            src: "/images/how-to-repair-scooter-bros-step-3.webp",
            alt: "Scooter Bros app My Vehicles list showing the Cavalcade XL selected, with Growler and Baller ST-D below",
          },
          3: {
            src: "/images/how-to-repair-scooter-bros-step-4.webp",
            alt: "Scooter Bros app vehicle screen with the Repair option highlighted, priced at $825 ($100 base rate plus $725 for repairs)",
          },
          4: {
            src: "/images/how-to-repair-scooter-bros-step-5.webp",
            alt: "Scooter Bros notification saying the Cavalcade XL has been delivered, repaired, after the $825 charge",
          },
        },
      },
    ],
    faq: [
      {
        question: "How do you repair a vehicle in GTA 6?",
        answer:
          "Sit in the damaged vehicle, press up on the D-pad, open the Scooter Bros app, select the vehicle you are in and click Repair. The vehicle is then fixed.",
      },
      {
        question: "Which app repairs vehicles in GTA 6?",
        answer:
          "The Scooter Bros app on your in-game phone. Its vehicle screen has a Repair option, alongside Set Destination and Rename.",
      },
      {
        question: "How much does it cost to repair a vehicle in GTA 6?",
        answer:
          "In the example shown, repairing a Cavalcade XL with Scooter Bros cost $825: a $100 base rate plus $725 for repairs.",
      },
      {
        question: "What is Scooter Bros Premium in GTA 6?",
        answer:
          "The Scooter Bros app offers an Upgrade to Premium option: a one-time fee to unlock 3 free deliveries a day.",
      },
    ],
  },
  {
    slug: "get-helicopters-and-planes",
    title: "How to Get Helicopters and Planes in GTA 6",
    seoTitle: "How to Get Helicopters and Planes in GTA 6 (2026/2027 Guide)",
    description:
      "How to get a helicopter or plane in GTA 6: where to find aircraft, how to steal one, seaplanes, flying controls, and whether you can own them.",
    keywords: [
      "how to get helicopters gta 6",
      "how to get planes gta 6",
      "how to get a helicopter in gta 6",
      "how to get a plane in gta 6",
      "how to get a helicopter and plane gta 6",
      "gta 6 helicopter locations",
      "gta 6 plane locations",
      "gta 6 airstrip locations",
      "gta 6 helipad locations",
      "gta 6 aircraft locations",
      "how to steal a helicopter gta 6",
      "how to steal a plane gta 6",
      "gta 6 seaplane",
      "gta 6 flying controls",
      "gta 6 how to fly a plane",
      "gta 6 how to fly a helicopter",
      "can you own a helicopter in gta 6",
      "can you buy a plane in gta 6",
      "gta vi helicopters and planes",
      "gta6 helicopter location",
    ],
    quickAnswer:
      "To get a helicopter or plane in GTA 6, go to an airstrip or helipad, climb into a parked aircraft and take off; you do not need to wait for chapter progression. Some higher-class aircraft need the door broken open or hotwiring first. You cannot register or keep aircraft: you can only use stolen ones temporarily.",
    thumbnail: {
      src: "/images/how-to-helicopters-planes-thumb.webp",
      alt: "Polished silver propeller plane parked on a runway at Wild Hog Point in GTA 6",
    },
    published: "2026-11-28",
    updated: "2026-11-28",
    methods: [
      {
        id: "steal-an-aircraft",
        heading: "Method 1: Steal an aircraft at an airstrip or helipad",
        summary:
          "Airstrips and helipads across Leonida hold parked helicopters and planes you can take straight away.",
        steps: [
          "Head to an airstrip or helipad. Both appear in every region: Leonida Keys, Grassrivers, Vice City, Ambrosia, Port Gellhorn and Mount Kalaga National Park.",
          "Pick a helicopter or plane parked in the open. Open spaces make stealing one hassle-free.",
          "Get in. Some higher-class aircraft ask you to break the door open or hotwire them first.",
          "Take off and fly. Most aircraft equip you with a parachute when you get in.",
        ],
      },
    ],
    sections: [
      {
        id: "aircraft-locations",
        heading: "Where to find helicopters and planes in GTA 6",
        paragraphs: [
          "Aircraft spawn at airstrips and helipads. The map lists 53 of these travel points across six regions: 10 airstrips and 43 helipads.",
        ],
        list: [
          "Leonida Keys",
          "Grassrivers",
          "Vice City",
          "Ambrosia",
          "Port Gellhorn",
          "Mount Kalaga National Park",
        ],
      },
      {
        id: "stealing-and-the-police",
        heading: "Stealing aircraft and the police",
        paragraphs: [
          "Most aircraft sit in open ground, so taking one is easy. If you take one from somewhere like a hotel roof, you may be reported for trespassing, and the police can send Air-1 after you. Getting busted for stealing an aircraft is rare, and aircraft are among the easier vehicles to steal and get away with.",
        ],
      },
      {
        id: "seaplanes",
        heading: "Seaplanes and sea helicopters",
        paragraphs: [
          "Seaplanes are dual-purpose aircraft that work as a helicopter or plane and as a boat on water. You can take off and land on water, so you do not need an airstrip.",
        ],
      },
      {
        id: "flying-controls",
        heading: "GTA 6 flying controls",
        paragraphs: ["The main controls for planes and helicopters:"],
        list: [
          "RT: accelerate and ascend",
          "LT: slow down and land",
          "RB: fire guns",
          "Square / X: rotate left",
          "Circle / B: rotate right",
          "Left stick down: retract or deploy the landing gear",
          "Left stick: turn, or barrel roll",
          "A / X: handbrake",
          "A / X in the air: deploy your parachute",
        ],
      },
      {
        id: "owning-aircraft",
        heading: "Can you own or register a helicopter or plane?",
        paragraphs: [
          "Not at the moment. There is no way to register or save a helicopter or plane, so you can only steal them for temporary use. That could change with an Online mode, but for now you cannot own aircraft.",
        ],
      },
    ],
    faq: [
      {
        question: "How do you get a helicopter in GTA 6?",
        answer:
          "Go to a helipad, get into a parked helicopter and take off. If it asks, break the door open or hotwire it first.",
      },
      {
        question: "How do you get a plane in GTA 6?",
        answer:
          "Go to an airstrip, get into a parked plane and take off. Higher-class planes may need the door broken open or hotwiring.",
      },
      {
        question: "Can you own a helicopter or plane in GTA 6?",
        answer:
          "No. There is currently no way to register or save aircraft, so you can only use stolen ones temporarily. This could change with an Online mode.",
      },
      {
        question: "Will the police chase you for stealing an aircraft in GTA 6?",
        answer:
          "Possibly. Taking one from somewhere like a hotel roof can get you reported for trespassing and bring Air-1, but being busted for stealing an aircraft is rare.",
      },
      {
        question: "Can you take off from water in GTA 6?",
        answer:
          "Yes, in a seaplane. These dual-purpose aircraft also work as boats and can take off and land on water.",
      },
      {
        question: "Do you get a parachute in GTA 6 aircraft?",
        answer:
          "Most aircraft equip you with a parachute when you get in. Press A / X in the air to deploy it.",
      },
    ],
  },
];

export function getHowToArticle(slug: string) {
  return howToArticles.find((a) => a.slug === slug);
}
