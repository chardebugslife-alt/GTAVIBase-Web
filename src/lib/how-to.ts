/**
 * GTA 6 how-to articles. The hub lives at /how-to and every article has its own
 * page at /how-to/[slug]. Each article is optimised for search (SEO), answer
 * engines (AEO: a quotable quick answer, numbered steps and an FAQ) and
 * generative engines (GEO: clear entities, dates and consistent facts).
 */
import type { TableData } from "@/components/DataTable";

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
  /** May use the inline markup RichText supports, e.g. [label](/path) links. */
  paragraphs?: string[];
  /** Optional table shown after the paragraphs. */
  table?: TableData;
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
  {
    slug: "jet-ski-dog-location",
    title: "Where to Find the Jet Ski Dog in GTA 6",
    seoTitle: "GTA 6 Jet Ski Dog Location: How to Find the Cool Dog",
    description:
      "Find the Jet Ski Dog in GTA 6: swim in open water at Gambit Bay, west of Key Lento, then ride to his hidden beach for $1,218 and free sunglasses.",
    keywords: [
      "gta 6 jet ski dog",
      "gta 6 jet ski dog location",
      "where to find the jet ski dog in gta 6",
      "gta 6 cool dog",
      "gta 6 cool dog location",
      "gta 6 dog on jet ski",
      "gta 6 ski dog",
      "gta 6 dog island",
      "gta 6 dog island location",
      "gta 6 gambit bay",
      "gta 6 gambit bay dog",
      "gta 6 sports wrap shades",
      "gta 6 cool dog sunglasses",
      "gta 6 play fetch",
      "gta 6 dog easter egg",
      "gta 6 random encounters",
      "gta vi jet ski dog",
      "gta6 jet ski dog",
    ],
    quickAnswer:
      "The Jet Ski Dog, also known as the Cool Dog, has no fixed spawn point. He finds you when you are stranded in open water, and Gambit Bay, west of Key Lento, is a good place to try. Take a boat or jet ski far from the shore, small islands and other boats, swim away from it and wait for barking, which can take several minutes. Climb on and he rides you to a hidden beach with $1,218 in cash and a pair of Sports Wrap Shades.",
    thumbnail: {
      src: "/images/how-to-jet-ski-dog-riding-thumb.webp",
      alt: "The Jet Ski Dog in green goggles riding a jet ski with Jason in GTA 6",
    },
    hero: {
      src: "/images/how-to-jet-ski-dog-riding.webp",
      alt: "Jason riding behind the Cool Dog, who wears green goggles and steers a white Aqua Speed jet ski across open water in GTA 6",
      caption:
        "The Cool Dog at the handlebars, with Jason along for the ride. Captured in-game on PS5.",
    },
    published: "2026-12-20",
    updated: "2026-12-20",
    methods: [
      {
        id: "trigger-the-encounter",
        heading: "How to trigger the Cool Dog encounter",
        summary:
          "Get stranded on purpose: ride out to open water, leave your vehicle, swim away from it and wait for the dog to come to you.",
        steps: [
          "Take a boat or jet ski from a nearby dock. Swimming all the way out from the shore takes far too long.",
          "Head for Gambit Bay, west of Key Lento, and keep going until the shoreline, the small islands and any other boats are well behind you.",
          "Leave your vehicle and swim away from it. The encounter only starts when you are stranded in the open sea.",
          "Stay in the water and listen. You should hear barking first, then a jet ski engine. It can take several minutes, so if nothing happens, swim farther from your vehicle.",
          "When the dog pulls up beside you, swim over and press Triangle (PS5) or Y (Xbox) to climb on behind him. You can interact with him first, but you don't have to.",
          "Stay on the jet ski when he first nears a shoreline. Don't jump off until he reaches his hidden beach, where several other dogs are waiting.",
        ],
      },
    ],
    sections: [
      {
        id: "where-to-look",
        heading: "Where does the Jet Ski Dog spawn?",
        paragraphs: [
          "There is no single spawn point. Players have met the Cool Dog in different stretches of open water, so what matters is how isolated you are, not one exact set of coordinates.",
          "Gambit Bay is a sensible first choice because it sits just west of Key Lento, where Jason's first safehouse is, so you can get there early in the game. The encounter can be found as early as Chapter 1. To see the area, open the [random events on our interactive map](/map?category=random-event) and look for the pin named Cool Dog on a Jet Ski.",
        ],
        image: {
          src: "/images/how-to-jet-ski-dog-open-water.webp",
          alt: "Two people on the back of a boat in open blue water with a dolphin surfacing beside them in GTA 6",
          caption:
            "Open water with nothing else around is what you are looking for. Official GTA VI screenshot (Rockstar Games).",
        },
      },
      {
        id: "dog-not-showing-up",
        heading: "Jet Ski Dog not showing up? Check these first",
        list: [
          "You are still too close to your boat or jet ski. Swim farther away from it.",
          "Land is too near. Small islands count, not just the main shoreline.",
          "Other boats are around. Move to an emptier patch of water.",
          "You haven't waited long enough. He can take several minutes, so listen for barking before you give up.",
        ],
      },
      {
        id: "dog-island",
        heading: "What to do on the dog island",
        paragraphs: [
          "The ride ends at a small beach with an overturned boat and several other dogs, which works as a hidden dog playground. Praise the Cool Dog when you get the chance: he did give you a free ride.",
          "You can also play fetch. Look for a Mini Football or one of the Wheee Discs lying on the sand, pick it up, hold L2 / LT to aim and press R2 / RT to throw. One of the dogs chases it and brings it back, so you can keep going as long as you like.",
        ],
        image: {
          src: "/images/how-to-jet-ski-dog-island.webp",
          alt: "An iguana on a tree trunk with a small palm-covered island across the water in the Leonida Keys in GTA 6",
          caption:
            "A small island in the Leonida Keys (not the dog island itself). Official GTA VI screenshot (Rockstar Games).",
        },
      },
      {
        id: "rewards",
        heading: "Rewards: $1,218 and the Sports Wrap Shades",
        paragraphs: [
          "There are two things to collect before you leave, both close to the overturned boat:",
        ],
        list: [
          "$1,218 in cash: spend some time with the dogs and keep an eye on the Cool Dog. He eventually disturbs the branches near the overturned boat and uncovers a wallet in the sand. Walk up to it and pick it up.",
          "Sports Wrap Shades: search around the overturned boat for a small, dark metal strongbox buried in the sand. Inside are wraparound sunglasses with a green frame to match the Cool Dog's goggles, and you keep them after you leave the island.",
        ],
        image: {
          src: "/images/how-to-jet-ski-dog-sunglasses.webp",
          alt: "Jason wearing the green-framed Sports Wrap Shades while sitting on the sand beside the Cool Dog in GTA 6",
          caption:
            "Jason in the Sports Wrap Shades, next to the Cool Dog in his goggles. Captured in-game on PS5.",
        },
      },
      {
        id: "worth-it",
        heading: "Is the Jet Ski Dog worth finding?",
        paragraphs: [
          "For the money alone, no: $1,218 won't go far, and our [GTA 6 money guide](/money) covers where the bigger methods stand. Go for the ride, the game of fetch and the free sunglasses. Once you have the cash and the shades, you have seen nearly everything the encounter offers.",
          "If you like this sort of secret, our [GTA 6 Easter eggs list](/easter-eggs) has more to track down around Leonida.",
        ],
      },
    ],
    faq: [
      {
        question: "Where is the Jet Ski Dog in GTA 6?",
        answer:
          "He has no fixed location. He appears in open water when you are swimming far from shore, small islands and other boats. Gambit Bay, west of Key Lento in the Leonida Keys, is a good place to try.",
      },
      {
        question: "How do you make the Cool Dog appear in GTA 6?",
        answer:
          "Ride a boat or jet ski into open water, leave it and swim away. Wait until you hear barking and a jet ski engine. If nothing happens after several minutes, swim farther from your vehicle.",
      },
      {
        question: "Can you find the Jet Ski Dog in Chapter 1?",
        answer:
          "Yes. The encounter can be found as early as Chapter 1, as long as you can get a boat or jet ski out to open water.",
      },
      {
        question: "Where does the Jet Ski Dog take you?",
        answer:
          "To a hidden beach with an overturned boat, several other dogs and toys you can throw for them. Stay on the jet ski until he gets there, even if he passes close to another shoreline first.",
      },
      {
        question: "How much money do you get from the Jet Ski Dog?",
        answer:
          "$1,218. After you have spent some time on the beach, the Cool Dog uncovers a wallet in the sand near the overturned boat.",
      },
      {
        question: "How do you get the Cool Dog sunglasses in GTA 6?",
        answer:
          "Search around the overturned boat on the dog island for a small, dark metal strongbox buried in the sand. It holds the Sports Wrap Shades, which you keep after leaving.",
      },
      {
        question: "How do you play fetch with the dogs in GTA 6?",
        answer:
          "Pick up a Mini Football or a Wheee Disc from the beach, hold L2 / LT to aim and press R2 / RT to throw. One of the dogs brings it back so you can throw it again.",
      },
    ],
  },
  {
    slug: "cars-without-trackers",
    title: "Best Cars Without Trackers in GTA 6",
    seoTitle: "GTA 6 Best Cars Without Trackers: Locations",
    description:
      "The best GTA 6 cars with no tracker, where to find each one and what it costs to register, plus how to check any car with WAiNK before you steal it.",
    keywords: [
      "gta 6 best cars without trackers",
      "gta 6 cars without trackers",
      "gta 6 cars with no tracker",
      "gta 6 no tracker cars",
      "gta 6 car tracker",
      "gta 6 how to remove tracker",
      "gta 6 standard tracker",
      "gta 6 advanced tracker",
      "gta 6 waink scan car",
      "gta 6 register stolen car",
      "gta 6 royal ruby emerus",
      "gta 6 charred toros",
      "gta 6 andrew node's thrax",
      "gta 6 purple drank emerus",
      "gta 6 vanessa's growler",
      "gta 6 free cars",
    ],
    quickAnswer:
      "The best cars without trackers in GTA 6 are Andrew Node's Thrax on Starfish Island, the Royal Ruby Emerus at Vespucci Mansion, the Purple Drank Emerus on Waxman Island, the Charred Toros in La Perle, the Devil's Rope Gauntlet in Ambrosia and Vanessa's Growler, which is free. To check any other car, scan it with the WAiNK app and look for None in the Tracker field.",
    thumbnail: {
      src: "/images/how-to-no-tracker-cars-thumb.webp",
      alt: "A blue sedan on tall rims driving past painted flyover pillars in Vice City in GTA 6",
    },
    hero: {
      src: "/images/how-to-no-tracker-cars-street.webp",
      alt: "A blue sedan on tall rims, dirt bikes and other cars on a Vice City street lined with painted flyover pillars in GTA 6",
      caption:
        "Any of these could be carrying a tracker. Scan first, steal second. Official GTA VI screenshot (Rockstar Games).",
    },
    published: "2026-12-20",
    updated: "2026-12-20",
    methods: [
      {
        id: "check-for-a-tracker",
        heading: "How to check a car for a tracker",
        summary:
          "Scan the car with the WAiNK app on your phone before you get in. It takes a couple of seconds and tells you everything that matters.",
        steps: [
          "Stand near the car, hold Up on the D-pad and open WAiNK.",
          "Point the phone at the car and press R1 (PS5) or RB (Xbox) to scan it. If nothing happens, hold the button.",
          "Read the Tracker field. It says None, Standard or Advanced, and None is the one you want.",
          "Check the rest of the card while you are there. It also shows the lock, the alarm, the sale value and what the car costs to register.",
          "Already driving? Look above the minimap. A yellow tracker icon means standard and a red one means advanced.",
        ],
      },
      {
        id: "keep-the-car",
        heading: "How to keep an untracked car for good",
        summary:
          "A stolen car is only yours once you register it. For a car with no tracker, you can do that from Chapter 2.",
        steps: [
          "Play Chapter 2 until you have met Moses, who runs an auto shop in Port Gellhorn.",
          "Steal a car with no tracker, then lose any police before you go near the shop.",
          "Make sure you have a free vehicle slot. Without one, there is nowhere to put the car.",
          "Drive to Moses and choose Register. Your first registration with him is free, so save it for something expensive.",
          "From early in Chapter 3, use any Pay 'n' Spray instead. Pick Register in its menu and pay the cost shown on the car's WAiNK card.",
        ],
      },
    ],
    sections: [
      {
        id: "best-cars",
        heading: "The best cars with no tracker, and where to find them",
        paragraphs: [
          "These are the six worth a special trip. Guides agree on where each one is and that it carries no tracker, and all six are pinned on our map under [standout vehicles](/map?category=standout-vehicle).",
        ],
        table: {
          head: ["Car", "Where it is", "Cost to register, and what to expect"],
          rows: [
            [
              "Andrew Node's Thrax",
              "A mansion garage on the south side of Starfish Island",
              "**$70,000.** Scan 10 of the 15 No Flusher tags around Vice Beach to open the garage. Widely rated the fastest car in the game.",
            ],
            [
              "Royal Ruby Emerus",
              "An open garage by the front gate of Vespucci Mansion, Neptune Circle, Vespucci Island",
              "**$29,900.** Armed guards patrol the grounds. The front gate is shut, so plan how you will open it before you drive off.",
            ],
            [
              "Purple Drank Emerus",
              "A shipping container at Chatfield Storage, Waxman Island",
              "**Cost not confirmed,** so check WAiNK. The yard belongs to a crew of car thieves, and it is guarded.",
            ],
            [
              "Charred Toros",
              "The front yard of a San4San house off NW 10th Avenue, La Perle, with a fire station behind it",
              "**$8,950.** It is unlocked, but the yard is full of armed gang members. Coming over the fence from the fire station side is the quieter way in.",
            ],
            [
              "Devil's Rope Gauntlet",
              "The Hog Stars garage in Ambrosia",
              "**About $8,500.** It belongs to the Final Chapter bikers, so expect a fight.",
            ],
            [
              "Vanessa's Growler",
              "A lock-up on Del Rio Boulevard, at the La Perle and Rockridge end",
              "**Free.** Enter the door code 92665 in Chapter 3. You keep the garage as well as the car.",
            ],
          ],
        },
      },
      {
        id: "which-first",
        heading: "Which one should you get first?",
        paragraphs: [
          "**For nothing at all:** Vanessa's Growler. There is no fight and no fee, and the extra garage is worth as much as the car. Collect it as soon as Chapter 3 opens, because some players report that it can be missed if you move on without it.",
          "**For your free registration:** the Royal Ruby Emerus. Moses doesn't charge for the first car you register with him, so using that on a $29,900 supercar beats spending it on a runabout.",
          "**For a tight budget:** the Charred Toros. It is already unlocked, and $8,950 is a small fee for an SUV that looks like nothing else on the road.",
          "**For outright speed:** Andrew Node's Thrax. The tag hunt takes a while, so treat it as a project for later in the story.",
        ],
        image: {
          src: "/images/how-to-no-tracker-cars-bikers.webp",
          alt: "Bikers in Final Chapter leather vests riding in a group along a road in Ambrosia in GTA 6",
          caption:
            "The Final Chapter in Ambrosia. These are the people who own the Devil's Rope Gauntlet. Official GTA VI screenshot (Rockstar Games).",
        },
      },
      {
        id: "everyday-cars",
        heading: "Everyday cars that usually have no tracker",
        paragraphs: [
          "Away from the show cars, the rule is simple: the older and cheaper a car looks, the less likely it is to be tracked. The Vapid Montagne XL ($3,400 to register), the Imponte Ruiner '82 ($6,400) and the Canis '82 Crawler have all been scanned with no tracker by several players.",
          "Treat that as a hint and not a promise. The same model can come up differently from one street to the next, so scan the actual car in front of you. Our [vehicle database](/vehicles) shows how each model compares once you have found a clean one.",
        ],
        image: {
          src: "/images/vehicles/obey-tailgater-s.webp",
          alt: "A red Obey Tailgater S on a Vice City street in GTA 6",
          caption:
            "An Obey Tailgater S. Two parked side by side can give two different scans. Captured in-game.",
        },
      },
      {
        id: "what-trackers-do",
        heading: "What trackers do, and how to get rid of one",
        paragraphs: [
          "Registering the car is what removes a tracker. A respray on its own does not, and neither does a repair. Which shops will take the car depends on the type of tracker and how far you are through the story.",
        ],
        table: {
          head: ["Tracker", "What happens when you drive it", "When you can register it"],
          rows: [
            ["None", "Nothing. Only witnesses and alarms can give you away.", "From Chapter 2 with Moses, or any Pay 'n' Spray from Chapter 3"],
            [
              "Standard (yellow)",
              "Most guides say the police are alerted if you sit still for a few seconds, so keep moving.",
              "From early Chapter 3, at any Pay 'n' Spray",
            ],
            [
              "Advanced (red)",
              "Drive slowly and the police get your position. Stay on fast roads.",
              "Later, once you have finished Randy's car deliveries. Most guides put that in Chapter 4.",
            ],
          ],
        },
      },
      {
        id: "common-mistakes",
        heading: "Mistakes that cost you the car",
        list: [
          "Confusing trackers with alarms. No tracker doesn't mean no alarm, so a clean car can still make plenty of noise when you break in.",
          "Stealing a car right outside Moses's shop. He turns those away, even with no tracker.",
          "Scraping it on the way. Damage lowers what you are paid if you sell.",
          "Leaving it unregistered. A stolen car you haven't registered is temporary and can disappear for good.",
          "Turning up with the police behind you. Lose them first, then drive in.",
        ],
      },
      {
        id: "after-you-register",
        heading: "After you register it",
        paragraphs: [
          "A registered car is one of your personal vehicles, so you can have it repaired and delivered with the Scooter Bros app. Our guide to [repairing your vehicle](/how-to/repair-vehicle) covers that step by step. To find the nearest shop for your next registration, open the [Pay 'n' Spray locations on our map](/map?category=pay-n-spray).",
        ],
      },
    ],
    faq: [
      {
        question: "What is the best car without a tracker in GTA 6?",
        answer:
          "Andrew Node's Thrax, in a mansion garage on Starfish Island, is widely rated the fastest car in the game and has no tracker. It costs $70,000 to register. The Royal Ruby Emerus at Vespucci Mansion is the best one you can get earlier.",
      },
      {
        question: "How do you know if a car has a tracker in GTA 6?",
        answer:
          "Scan it with the WAiNK app and read the Tracker field, which says None, Standard or Advanced. If you are already driving, a yellow icon above the minimap means a standard tracker and a red one means an advanced tracker.",
      },
      {
        question: "How do you remove a tracker in GTA 6?",
        answer:
          "Register the car. Pay 'n' Spray registers cars with standard trackers from early Chapter 3, and cars with advanced trackers once you have finished Randy's car deliveries, which most guides place in Chapter 4. A respray alone does not remove a tracker.",
      },
      {
        question: "Does the Royal Ruby Emerus have a tracker?",
        answer:
          "No. It has no lock and no tracker. It is parked in an open garage at Vespucci Mansion on Neptune Circle, Vespucci Island, and the grounds are guarded.",
      },
      {
        question: "Does the Charred Toros have a tracker?",
        answer:
          "No. The Charred Toros in La Perle is unlocked and has no tracker. The ordinary Pegassi Toros is a different car and has been scanned with an advanced tracker, so don't mix them up.",
      },
      {
        question: "What is the garage code for Vanessa's Growler?",
        answer:
          "92665. It opens the lock-up on Del Rio Boulevard in Vice City during Chapter 3. The car and the garage are both free.",
      },
      {
        question: "Can you keep a stolen car in GTA 6?",
        answer:
          "Yes, if you register it and have a free vehicle slot. Moses in Port Gellhorn registers untracked cars from Chapter 2, and your first one with him is free. An unregistered stolen car is temporary.",
      },
      {
        question: "Is there a tracker jammer in GTA 6?",
        answer:
          "Previews before launch mentioned signal jammers, but we have not found one you can buy or use in the released game. Registering the car is the way to get rid of a tracker.",
      },
    ],
  },
];

export function getHowToArticle(slug: string) {
  return howToArticles.find((a) => a.slug === slug);
}
