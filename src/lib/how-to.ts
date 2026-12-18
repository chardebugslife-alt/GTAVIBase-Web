/**
 * GTA 6 how-to articles. The hub lives at /how-to and every article has its own
 * page at /how-to/[slug]. Each article is optimised for search (SEO), answer
 * engines (AEO: a quotable quick answer, numbered steps and an FAQ) and
 * generative engines (GEO: clear entities, dates and consistent facts).
 */
export type HowToStepImage = { src: string; alt: string };

/** A figure in the article body: the hero or a section image (1600px WebP). */
export type HowToFigure = HowToStepImage & {
  /** Visible caption, e.g. marking official artwork as Rockstar's. */
  caption?: string;
};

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
  /** Optional figure shown at the end of the section. */
  image?: HowToFigure;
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
  /** Optional image under the quick answer. */
  hero?: HowToFigure;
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
  {
    slug: "refuel-boats-planes-helicopters",
    title: "Can You Refuel Boats, Planes, and Helicopters in GTA 6?",
    seoTitle: "Can You Refuel Boats, Planes & Helicopters in GTA 6?",
    description:
      "No: GTA 6 has no way to refuel boats, planes or helicopters, and jerry cans won't help. The save-reload workaround, the boats you own and low-fuel tips.",
    keywords: [
      "can you refuel boats in gta 6",
      "can you refuel planes in gta 6",
      "can you refuel helicopters in gta 6",
      "gta 6 refuel boat",
      "gta 6 refuel plane",
      "gta 6 refuel helicopter",
      "how to refuel a boat gta 6",
      "how to refuel a plane gta 6",
      "gta 6 boat fuel",
      "gta 6 aircraft fuel",
      "gta 6 helicopter fuel",
      "gta 6 run out of fuel",
      "gta 6 jerry can refuel",
      "gta 6 gas station boat",
      "gta 6 bombora s23 ccs",
      "gta 6 shitzu squalo",
      "can you own a boat in gta 6",
      "gta vi refuel",
      "gta6 refuel boat",
    ],
    quickAnswer:
      "No. GTA 6's story mode has no way to put fuel in a boat, plane or helicopter. Gas station pumps only offer service to cars and motorcycles, there is no hangar or boat pump that tops anything up, and jerry cans are only for starting fires. The one workaround is to save and reload: the boats you own reappear at their usual spot with a full tank, and some aircraft reset the same way.",
    thumbnail: {
      src: "/images/how-to-refuel-thumb.webp",
      alt: "Dozens of boats rafted together at a party on the water off the Leonida Keys in GTA 6",
    },
    hero: {
      src: "/images/how-to-refuel-boat-party.webp",
      alt: "Dozens of boats rafted together at a party on the water off the Leonida Keys in GTA 6",
      caption: "Official GTA VI screenshot (Rockstar Games).",
    },
    published: "2026-12-18",
    updated: "2026-12-18",
    methods: [
      {
        id: "save-and-reload",
        heading: "The only workaround: save and reload",
        summary:
          "Reloading a save puts the boats you own back at their spawn point, repaired and with a full tank, however much fuel you burned.",
        steps: [
          "Use one of the boats you own: Jason's Bombora S23 CCS near his safehouse (Chapter 1), or the Shitzu Squalo at Washington Beach (Chapter 4, Ultimate Edition only).",
          "Save your game.",
          "Load that save.",
          "Head back to where the boat spawns. It is waiting there with a fresh tank, no matter how low it was before.",
        ],
      },
    ],
    sections: [
      {
        id: "planes-and-helicopters",
        heading: "Why you can't refuel planes and helicopters",
        paragraphs: [
          "Some stations around Leonida look as if they should serve aircraft, but none of them do. Even if you set a plane or helicopter down next to a gas pump, the Service prompt never appears: it only shows up for cars and motorcycles, so an aircraft can't be refueled or repaired there.",
          "Airfields are no better. No hangar puts fuel into a plane or helicopter, so once the tank runs low it is time to land and find another way around.",
          "Reloading a save can bring some aircraft back to where they spawn in their original condition, which is the closest thing to a refill. You still can't keep one: aircraft can't be registered or owned.",
        ],
        image: {
          src: "/images/how-to-refuel-helicopter.webp",
          alt: "A red and white news helicopter banking over a wooded ridge at sunset in GTA 6",
          caption: "Official GTA VI screenshot (Rockstar Games).",
        },
      },
      {
        id: "boats",
        heading: "Why you can't refuel boats",
        paragraphs: [
          "There is no fuel pump for boats anywhere on the map. Tying up at a dock doesn't refill the tank either; that one is a myth.",
          "Reloading a save is the only reset, and it is most useful for the boats you actually own, because they always return to the same spot.",
        ],
        image: {
          src: "/images/how-to-refuel-speedboat.webp",
          alt: "A speedboat running toward stilt houses in the Grassrivers, with the Vice City skyline in the distance",
          caption: "Official GTA VI screenshot (Rockstar Games).",
        },
      },
      {
        id: "owned-boats",
        heading: "Which boats do you own in GTA 6?",
        paragraphs: [
          "You can't buy or register a boat: only land vehicles such as cars and motorcycles can be registered. The story does give you two boats that are yours without stealing them:",
        ],
        list: [
          "Bombora S23 CCS (Chapter 1): Jason's own boat, near his safehouse.",
          "Shitzu Squalo (Chapter 4): an Ultimate Edition bonus, waiting at Washington Beach.",
        ],
      },
      {
        id: "jerry-cans",
        heading: "Do jerry cans refuel anything?",
        paragraphs: [
          "No. In GTA 6 the jerry can is purely for starting fires. It can't refuel a boat or an aircraft, and it can't top up a car or motorcycle either.",
        ],
      },
      {
        id: "low-fuel-tips",
        heading: "Tips for flying and sailing on a low tank",
        list: [
          "Treat every boat, plane and helicopter as a ride for one trip: when the tank gets low, plan your next vehicle.",
          "Aircraft climb high, so be careful on a low tank and keep a parachute for a quick exit. Most aircraft give you one when you get in.",
          "Airstrips and helipads in all six regions have parked planes and helicopters you can take when you need a fresh one.",
          "Seaplanes can land on water, so you aren't tied to an airstrip when it is time to swap rides.",
          "Save before a long flight or boat trip, so a reload can put things back if you get stranded.",
        ],
        image: {
          src: "/images/how-to-refuel-seaplane.webp",
          alt: "A seaplane flying low over the water in the Leonida Keys, with a causeway bridge behind it",
          caption: "Official GTA VI screenshot (Rockstar Games).",
        },
      },
      {
        id: "future-updates",
        heading: "Could an update add refueling?",
        paragraphs: [
          "Being unable to refuel boats and aircraft, or to buy them, is one of the complaints players raise most often about GTA 6.",
          "GTA 5's online mode went on to add a long list of features its story mode never had, so a future GTA 6 Online could do something similar. So far, Rockstar Games hasn't announced any change to fuel or vehicle ownership.",
          "Everything on this page covers GTA 6's single-player story. An online mode may handle fuel differently.",
        ],
      },
    ],
    faq: [
      {
        question: "Can you refuel a boat in GTA 6?",
        answer:
          "No. No pump refuels boats and docking doesn't refill the tank. The only reset is reloading a save, which puts the boats you own back at their spawn point with a full tank.",
      },
      {
        question: "Can you refuel a plane or helicopter in GTA 6?",
        answer:
          "No. Gas pumps only offer the Service option to cars and motorcycles, and no hangar refuels aircraft. Reloading a save can return some aircraft to their original condition.",
      },
      {
        question: "Can you use a jerry can to refuel in GTA 6?",
        answer:
          "No. Jerry cans only start fires. They can't refuel boats, aircraft, cars or motorcycles.",
      },
      {
        question: "Can you land a helicopter at a gas station to refuel it?",
        answer:
          "You can land there, but the pump won't offer the Service option, so the helicopter can't be refueled or repaired.",
      },
      {
        question: "Does docking a boat refuel it in GTA 6?",
        answer: "No, that is a myth. Docking does nothing for the tank.",
      },
      {
        question: "Can you own a boat or plane in GTA 6?",
        answer:
          "You can't buy or register boats or aircraft; only cars and motorcycles can be registered. The story does give you two boats: Jason's Bombora S23 CCS in Chapter 1 and, with the Ultimate Edition, the Shitzu Squalo in Chapter 4.",
      },
      {
        question: "Will GTA 6 add a way to refuel boats and aircraft?",
        answer:
          "Rockstar Games hasn't announced one. A future online mode could add it, much as GTA Online added features to GTA 5, but nothing is confirmed.",
      },
    ],
  },
];

export function getHowToArticle(slug: string) {
  return howToArticles.find((a) => a.slug === slug);
}
