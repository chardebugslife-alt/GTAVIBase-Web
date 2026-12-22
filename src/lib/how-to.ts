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
    seoTitle: "How to Repair Your Car in GTA 6 (Scooter Bros)",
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
          "Sit in your damaged vehicle.",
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
    seoTitle: "How to Get Helicopters and Planes in GTA 6",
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
      "To get a helicopter or plane in GTA 6, go to an airstrip or helipad, climb into a parked aircraft and take off. You don't have to wait for a later chapter. Some higher-class aircraft need the door broken open or hotwiring first. You cannot register or keep aircraft: you can only use stolen ones temporarily.",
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
          "Pick a helicopter or plane parked in the open, where it is easiest to steal.",
          "Get in. Some higher-class aircraft ask you to break the door open or hotwire them first.",
          "Take off and fly. Most aircraft give you a parachute when you get in.",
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
          "Not at the moment. There is no way to register or save a helicopter or plane, so you can only steal them for temporary use. That could change with an Online mode.",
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
    seoTitle: "Can You Refuel Boats and Aircraft in GTA 6?",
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
    seoTitle: "GTA 6 Jet Ski Dog Location: Find the Cool Dog",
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
      "The Jet Ski Dog, also known as the Cool Dog, has no fixed spawn point. He finds you when you are stranded in open water, and Gambit Bay, west of Key Lento, is a good place to try. Take a boat or jet ski far from the shore, small islands and other boats, swim away from it and wait for barking, which can take several minutes. Climb on and he takes you to a hidden beach with $1,218 in cash and a pair of Sports Wrap Shades.",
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
          "There is no single spawn point. Players have met the Cool Dog in different stretches of open water, so how isolated you are counts for more than any exact coordinates.",
          "Gambit Bay is a sensible first choice because it sits just west of Key Lento, where Jason's first safehouse is, so you can get there early in the game. The encounter can be found as early as Chapter 1. To see the area, open the [random events on our interactive map](/map?category=random-event) and look for the pin named Cool Dog on a Jet Ski.",
        ],
        image: {
          src: "/images/how-to-jet-ski-dog-open-water.webp",
          alt: "Two people on the back of a boat in open blue water with a dolphin surfacing beside them in GTA 6",
          caption:
            "Look for open water with nothing else around. Official GTA VI screenshot (Rockstar Games).",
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
          "The ride ends at a small beach with an overturned boat and several other dogs, a sort of hidden dog playground. Praise the Cool Dog when you get the chance: he did give you a free ride.",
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
          "For the money alone, no: $1,218 won't go far, and our [GTA 6 money guide](/money) covers the methods that pay more. Go for the ride, the game of fetch and the free sunglasses. Once you have the cash and the shades, you have seen nearly everything the encounter offers.",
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
        "Any of these could be carrying a tracker, so scan before you steal. Official GTA VI screenshot (Rockstar Games).",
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
          "If you are already driving, look above the minimap. A yellow tracker icon means standard and a red one means advanced.",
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
            "The Final Chapter in Ambrosia, the bikers who own the Devil's Rope Gauntlet. Official GTA VI screenshot (Rockstar Games).",
        },
      },
      {
        id: "everyday-cars",
        heading: "Everyday cars that usually have no tracker",
        paragraphs: [
          "Away from the show cars, the older and cheaper a car looks, the less likely it is to be tracked. Several players have scanned the Vapid Montagne XL ($3,400 to register), the Imponte Ruiner '82 ($6,400) and the Canis '82 Crawler and found no tracker.",
          "That is only a hint. The same model can come up differently from one street to the next, so scan the actual car in front of you. Our [vehicle database](/vehicles) shows how each model compares once you have found a clean one. One more to look for is the ['85 Sentinel](/how-to/85-sentinel-location), which has no tracker and costs $6,000 to register. Newer cars may also need the [key cloner](/how-to/key-cloner) to open.",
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
          "Registering the car removes a tracker. A respray on its own does not, and neither does a repair. Which shops will take the car depends on the type of tracker and how far you are through the story.",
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
  {
    slug: "85-sentinel-location",
    title: "'85 Sentinel Location in GTA 6",
    seoTitle: "GTA 6 '85 Sentinel Location: Where to Find It",
    description:
      "Where to find the Übermacht '85 Sentinel in GTA 6: the Southside showroom and the Capri garage on a map, plus its tracker, price, stats and real-life car.",
    keywords: [
      "85 sentinel gta 6",
      "gta 6 85 sentinel",
      "gta 6 85 sentinel location",
      "gta 6 sentinel location",
      "gta 6 ubermacht sentinel",
      "gta 6 ubermacht dealership location",
      "gta 6 bmw e30",
      "gta 6 red convertible",
      "gta 6 85 sentinel tracker",
      "gta 6 85 sentinel clear tail lights",
      "gta 6 85 sentinel price",
    ],
    quickAnswer:
      "The most reliable '85 Sentinel in GTA 6 is inside the Übermacht showroom on El Joven Boulevard in Southside, Vice City. A second one is often parked in the covered garage by Brewtiful Coffee Co. in the middle of Capri. The car has no tracker and costs $6,000 to register at a Pay 'n' Spray.",
    thumbnail: {
      src: "/images/how-to-85-sentinel-thumb.webp",
      alt: "Map of Southside, Vice City with a pink pin on the Übermacht showroom on El Joven Boulevard",
    },
    hero: {
      src: "/images/how-to-85-sentinel-southside.webp",
      alt: "Map of Southside, Vice City with a pink pin on the Übermacht showroom, between an EV charger to the north and a Payday Loans Store to the south",
      caption:
        "The Übermacht showroom in Southside, on the east side of El Joven Boulevard. Pin placed on our own map.",
    },
    published: "2026-12-20",
    updated: "2026-12-20",
    methods: [
      {
        id: "southside-showroom",
        heading: "Spot 1: the Übermacht showroom in Southside",
        summary:
          "Go here first. The car is on display behind glass at the north end of Southside, right beside the elevated highway.",
        steps: [
          "Drive to the north end of El Joven Boulevard in Southside. The showroom is on the east side of the road, with the highway directly behind it.",
          "Look through the big front windows. The '85 Sentinel is parked on the showroom floor, and the color can be different from the red one in the story.",
          "Scan it with the WAiNK app. This one shows Locked, Alarmed and no tracker.",
          "Plan your way out before you touch it. The alarm will bring attention, and the highway is the quickest way to leave.",
          "Break in, take the car and lose any police.",
          "Drive to the Salton Pay 'n' Spray, the closest one, and choose Register. It costs $6,000.",
        ],
      },
      {
        id: "capri-garage",
        heading: "Spot 2: the covered garage in Capri",
        summary:
          "Capri is the town on the west coast, in Mariana County. It's a long drive from Vice City, but players report a Sentinel here with clear tail lights.",
        steps: [
          "Set a marker on the Brewtiful Coffee Co. in the middle of Capri, just east of the round park.",
          "Go into the ground floor of the covered parking garage by the coffee shop. It sits under a pink apartment building.",
          "Walk the rows and look for a red convertible. Bring up WAiNK to check you have the right car.",
          "If it isn't there, save the game, then load that save. It can take a few tries before the car appears.",
          "Take it to a Pay 'n' Spray to register it. Scrapes lower what it's worth, so drive it gently if you might sell it.",
        ],
        stepImages: {
          0: {
            src: "/images/how-to-85-sentinel-capri.webp",
            alt: "Map of Capri with a pink pin on Brewtiful Coffee Co., east of the round park and the Capri Police Station",
          },
        },
      },
    ],
    sections: [
      {
        id: "story-car",
        heading: "Can you keep the red one from the story?",
        paragraphs: [
          "This is the one most people are looking for: Jason and Lucia arrive in Vice City in a red '85 Sentinel at the start of Chapter 3, and you drive it from the Jack of Hearts club to the apartment in Welcome to Vice City.",
          "It isn't yours automatically. Register it at a Pay 'n' Spray while you still have it and it stays in your collection. If you leave it behind, it goes, and you'll need one of the two spots above to replace it.",
        ],
      },
      {
        id: "details",
        heading: "'85 Sentinel stats, price and tracker",
        paragraphs: [
          "The scores below are out of 10. They put it mid-table for a sports car, which is fair for something built in 1985.",
        ],
        table: {
          head: ["Detail", "'85 Sentinel"],
          rows: [
            ["Maker and class", "Übermacht, Sports Cars"],
            ["Body", "Two-door convertible with two seats"],
            ["Drive", "Rear-wheel drive"],
            ["Real-life car", "BMW 3 Series (E30) convertible"],
            ["Speed", "4.7"],
            ["Acceleration", "4.9"],
            ["Handling on the road", "4.2"],
            ["Tracker", "None"],
            ["Lock and alarm", "Locked and alarmed in both spots"],
            ["Cost to register", "$6,000"],
            ["Sale value", "Up to about $1,600, less at a Pay 'n' Spray"],
          ],
        },
      },
      {
        id: "worth-it",
        heading: "Is the '85 Sentinel worth it?",
        paragraphs: [
          "**To keep, yes.** It's easy to slide, it takes a long list of tuner parts and it looks right on Ocean Beach at sunset. [Vice Auto Customs](/map?category=vehicle-mod-shop) is the tuner specialist, so take it there for parts.",
          "**To sell, no.** You'd pay $6,000 to register a car that sells for under $2,000. If you only want the cash, skip the registration and look for something newer.",
          "**For a getaway, only if you have to.** Most modern sports cars will leave it behind. Our [vehicle picker](/vehicles/picker) ranks better choices for that job.",
        ],
      },
      {
        id: "other-places",
        heading: "Other places it turns up",
        paragraphs: [
          "The '85 Sentinel also drives around as ordinary traffic. Players report it most around Southside, Hamlet and West Vice-Dale County. Traffic is random, so treat that as luck and use the showroom when you want one now.",
          "Having no tracker makes it one of the simpler cars to keep. Our list of the [best cars without trackers](/how-to/cars-without-trackers) has six more, from a free one to a $70,000 supercar.",
        ],
      },
    ],
    faq: [
      {
        question: "Where is the '85 Sentinel in GTA 6?",
        answer:
          "Inside the Übermacht showroom on El Joven Boulevard, at the north end of Southside in Vice City. Another is often parked in the covered garage by Brewtiful Coffee Co. in Capri, on the west coast.",
      },
      {
        question: "Does the '85 Sentinel have a tracker?",
        answer:
          "No. WAiNK shows None in the Tracker field. It is locked and alarmed, though, so expect noise when you break in.",
      },
      {
        question: "How much does the '85 Sentinel cost in GTA 6?",
        answer:
          "You steal it, so the only cost is the $6,000 registration fee at a Pay 'n' Spray. It sells for up to about $1,600.",
      },
      {
        question: "What car is the '85 Sentinel in real life?",
        answer:
          "It is based on the BMW 3 Series from the 1980s, known as the E30, in its convertible form.",
      },
      {
        question: "What is the red convertible Jason and Lucia drive in GTA 6?",
        answer:
          "The car they arrive in Vice City with at the start of Chapter 3 is a red Übermacht '85 Sentinel. Register it at a Pay 'n' Spray if you want to keep it.",
      },
      {
        question: "Why is the '85 Sentinel not in the Capri garage?",
        answer:
          "It doesn't appear every time. Save the game next to the garage and load the save until it does, or use the showroom in Southside.",
      },
    ],
  },
  {
    slug: "key-cloner",
    title: "How to Get the Key Cloner in GTA 6",
    seoTitle: "GTA 6 Key Cloner: When and How to Get It",
    description:
      "When you get the key cloner in GTA 6, which mission unlocks it, how to use it on a keyless car, and what to do when the Clone Key prompt doesn't show up.",
    keywords: [
      "gta 6 key cloner",
      "gta 6 when do you get the key cloner",
      "gta 6 how to get key cloner",
      "gta 6 clonin keys makin gs",
      "gta 6 how to use key cloner",
      "gta 6 clone key not working",
      "gta 6 keyless cars",
      "gta 6 steal supercars",
      "gta 6 slim jim",
      "gta 6 randy missions",
    ],
    quickAnswer:
      "You get the key cloner in Chapter 3 of GTA 6, in Randy's mission Clonin' Keys, Makin' GS, which opens after Crosstown Traffic. It is a free phone app, so you can't buy it or get it early. To use it, stand at the driver's door of a keyless car, press Triangle on PS5 or Y on Xbox, and hold the right stick where the signal turns pink.",
    thumbnail: {
      src: "/images/how-to-key-cloner-thumb.webp",
      alt: "Jason holding his phone under a tree on Ocean Beach at night in GTA 6, with a sports car driving past",
    },
    hero: {
      src: "/images/how-to-key-cloner-hero.webp",
      alt: "Jason holding his phone under a tree on Ocean Beach at night in GTA 6, with a sports car driving past",
      caption:
        "The key cloner is an app on this phone. Official GTA VI screenshot (Rockstar Games).",
    },
    published: "2026-12-20",
    updated: "2026-12-20",
    methods: [
      {
        id: "get-the-key-cloner",
        heading: "How to unlock the key cloner",
        summary:
          "It comes from one Chapter 3 mission. Follow the main story and you can't miss it.",
        steps: [
          "Play through Chapter 3 until you finish Crosstown Traffic.",
          "Wait for Randy to call, then start Clonin' Keys, Makin' GS.",
          "Install the app on your phone when the mission tells you to. It's listed as key_cloner_v1.6.9.",
          "Drive to the Hathaway Apartments on the seafront in Ocean Beach.",
          "Find the red Granforma Zorrusso on the ground floor of the parking garage, on the east side.",
          "Stand at the driver's door, clone the key and get in.",
          "Deliver the car to Randy without slowing down. It has an advanced tracker, and driving slowly gives the police your position.",
        ],
        stepImages: {
          3: {
            src: "/images/how-to-key-cloner-map.webp",
            alt: "Map of Ocean Beach with a pink pin on the Hathaway Apartments, beside the beach and east of Thompson Avenue",
          },
        },
      },
      {
        id: "use-the-key-cloner",
        heading: "How to use the key cloner on any keyless car",
        summary:
          "It's a short signal-matching minigame. The trick is to hold the stick still once you find the right spot.",
        steps: [
          "Scan the car with WAiNK first. The card tells you whether it needs the key cloner, and whether it has an alarm or a tracker.",
          "Stand right beside the driver's door until the Clone Key prompt appears.",
          "Press Triangle on PS5 or Y on Xbox.",
          "Turn the right stick slowly until the indicator turns pink.",
          "Hold the stick exactly there until the ring fills. If it springs back, the ring stops.",
          "Get in and drive off.",
        ],
      },
    ],
    sections: [
      {
        id: "which-tool",
        heading: "Key cloner, Slim Jim or registration: which one do you need?",
        paragraphs: [
          "The key cloner only solves one problem: the keyless lock. These are the three jobs people mix up.",
        ],
        table: {
          head: ["Problem", "What fixes it", "When you get it"],
          rows: [
            ["Ordinary car lock", "Slim Jim", "Chapter 2, from Moses"],
            ["Keyless lock on a newer car", "Key cloner", "Chapter 3, from Randy"],
            [
              "Tracker",
              "Registering the car",
              "From early Chapter 3 at a Pay 'n' Spray. Advanced trackers come later.",
            ],
          ],
        },
      },
      {
        id: "which-cars",
        heading: "Which cars need the key cloner?",
        paragraphs: [
          "Mostly new and expensive ones. Cars that players have scanned as keyless include the Granforma Zorrusso, Grotti Itali RSX, Invetero Coquette D10, Ocelot Jugular, Benefactor Dubsta, Dundreary Landstalker XL and Gallivanter Baller.",
          "The solid gold Gilded Dubsta on Starfish Island, one of the best-looking cars on our map, needs the key cloner too. It has a standard tracker, and you can find it under [standout vehicles](/map?category=standout-vehicle).",
          "Randy wants several keyless cars delivered too. Every one is marked under [vehicle requests](/map?category=vehicle-request).",
        ],
        image: {
          src: "/images/how-to-key-cloner-cars.webp",
          alt: "A woman taking a photo on the hood of a pink and purple muscle car at a car meet on the Vice City waterfront in GTA 6",
          caption:
            "A car meet on the Vice City waterfront. Official GTA VI screenshot (Rockstar Games).",
        },
      },
      {
        id: "not-working",
        heading: "Clone Key prompt not showing? Try this",
        list: [
          "Check the story. If you haven't finished Clonin' Keys, Makin' GS, you don't have the app yet.",
          "Check the app is installed. Look in your phone's settings for the key cloner and install it if it's still waiting.",
          "Check the car. An older car with an ordinary lock never shows the prompt, so use a Slim Jim on it instead.",
          "Move. The prompt only appears at the driver's door, not at the passenger side or the trunk.",
          "Try another keyless car. Some parked cars, such as the ones outside Jack of Hearts, can't be stolen at all.",
        ],
      },
      {
        id: "before-you-have-it",
        heading: "Can you steal a keyless car before Chapter 3?",
        paragraphs: [
          "Not a parked one. Smashing the window gets you a broken window, because the car still won't start without its key.",
          "You can still take one while its owner is driving it. It's loud, there will be witnesses, and you'll have police to lose before you can do anything with it. If you only want something quick for free, our list of [cars without trackers](/how-to/cars-without-trackers) has better options.",
        ],
      },
    ],
    faq: [
      {
        question: "When do you get the key cloner in GTA 6?",
        answer:
          "In Chapter 3, during Randy's mission Clonin' Keys, Makin' GS. The mission opens after you finish Crosstown Traffic.",
      },
      {
        question: "Can you buy the key cloner in GTA 6?",
        answer:
          "No. It is a free app that Randy's mission adds to your phone. No shop sells it.",
      },
      {
        question: "How do you use the key cloner?",
        answer:
          "Stand at the driver's door of a keyless car and press Triangle on PS5 or Y on Xbox. Turn the right stick until the indicator turns pink, then hold it still until the ring fills.",
      },
      {
        question: "Can both Jason and Lucia use the key cloner?",
        answer: "Yes. Once the mission is done, both of them have the app.",
      },
      {
        question: "Does the key cloner remove trackers?",
        answer:
          "No. It only unlocks and starts the car. To get rid of a tracker you have to register the car at a Pay 'n' Spray.",
      },
      {
        question: "Where is the Zorrusso for the key cloner mission?",
        answer:
          "On the ground floor of the parking garage at the Hathaway Apartments, on the Ocean Beach seafront. It is red and parked on the east side.",
      },
    ],
  },
  {
    slug: "rob-bank-vaults",
    title: "How to Rob Bank Vaults in GTA 6",
    seoTitle: "How to Rob Bank Vaults in GTA 6: All 8 Banks",
    description:
      "How to open bank vaults in GTA 6: when they unlock, how to follow the security van, how to escape four stars, and all 8 vault banks on a map with payouts.",
    keywords: [
      "gta 6 how to rob bank vaults",
      "gta 6 bank vaults",
      "gta 6 how to open bank vault",
      "gta 6 bank robbery",
      "gta 6 bank heist",
      "gta 6 bank locations",
      "gta 6 best bank to rob",
      "gta 6 security van",
      "gta 6 dye pack jammer",
      "gta 6 marked bills",
      "gta 6 that's where the money is",
      "gta 6 yasmani",
    ],
    quickAnswer:
      "To rob a bank vault in GTA 6, follow an armored security van to one of the eight large banks, wait for the guard to open the vault, then go in while it is open. Vault jobs unlock through Yasmani's optional mission That's Where the Money Is…, after VCIA Takedown at the end of Chapter 4. Depending on the bank, a vault holds between $65,000 and $205,000. Codes, drills and explosives don't open the vault door.",
    thumbnail: {
      src: "/images/how-to-bank-vaults-thumb.webp",
      alt: "Jason and Lucia in black tactical gear standing in the doorway of an open bank vault in GTA 6",
    },
    hero: {
      src: "/images/how-to-bank-vaults-hero.webp",
      alt: "Jason and Lucia in black tactical gear standing in the doorway of an open bank vault in GTA 6, with bills in the air",
      caption: "Official GTA VI screenshot (Rockstar Games).",
    },
    published: "2026-12-20",
    updated: "2026-12-20",
    methods: [
      {
        id: "unlock-vaults",
        heading: "How to unlock bank robberies and vaults",
        summary:
          "Small banks open in Chapter 3. The eight with vaults open near the end of Chapter 4.",
        steps: [
          "Finish Credit Check in Chapter 3. It gives you the Dye Pack Jammer, which stops the money being ruined, and opens up small banks.",
          "Rob two payday loan stores and finish Yasmani's early jobs. He'll then buy your stolen cash.",
          "Finish VCIA Takedown, the big job at the end of Chapter 4.",
          "Meet Yasmani for his optional mission, That's Where the Money Is…. It walks you through your first vault, and after that you can rob the others whenever you like.",
        ],
      },
      {
        id: "rob-a-vault",
        heading: "How to rob a bank vault, step by step",
        summary:
          "The guard opens the vault for you. Your job is to be close by when that happens, and gone before the police close in.",
        steps: [
          "Bring your partner. Give both characters a mask, a spare outfit and empty bags. Between them they can carry four full bags.",
          "Find a security van. Call Yasmani and pay $10,000 for a tip that marks one on your map, or wait near a large bank until one turns up.",
          "Follow the van from a distance. Don't commit any crimes near it, or the crew won't open the vault.",
          "Let the guard carry the delivery inside. Put your masks on, and use the back door if the bank has one.",
          "Wait until the guard has opened the vault and reached the vault room, then take them down quietly and go in. The alarm goes off and you have four stars.",
          "Fill one character's bags, switch, and fill the other's.",
          "Send your partner off in the car with their share. Leave on foot or by motorcycle and get out of sight.",
          "Take off the mask and change clothes while nobody can see you. The police are searching for the outfit, so this ends most chases.",
          "Meet up again and sell the marked bills to Yasmani, who pays the best rate.",
        ],
        stepImages: {
          1: {
            src: "/images/how-to-bank-vaults-van.webp",
            alt: "Lucia firing from a convertible in GTA 6 while robbers and police surround a white and green armored security van behind her",
          },
        },
      },
    ],
    sections: [
      {
        id: "vault-locations",
        heading: "All 8 bank vault locations and payouts",
        paragraphs: [
          "There are 22 banks in Leonida and eight of them have a vault. All eight are in and around Vice City, and half are in Ocean Beach. The numbers match the map below the table.",
        ],
        table: {
          head: ["Bank", "Area", "Vault payout"],
          rows: [
            ["1. Lombank", "Downtown", "$135,000 to $205,000"],
            ["2. Lombank (south)", "Ocean Beach", "$135,000 to $205,000"],
            ["3. Fleeca", "VCIA, by the airport", "$100,000 to $150,000"],
            ["4. Fleeca", "Downtown", "$100,000 to $150,000"],
            ["5. Shorefront", "Ocean Beach, north end", "$95,000 to $140,000"],
            ["6. Fleeca", "Ocean Beach, next to bank 2", "$75,000 to $135,000"],
            ["7. Lombank (west)", "Ocean Beach", "$75,000 to $135,000"],
            ["8. Fleeca", "Tequesta", "$65,000 to $110,000"],
          ],
        },
        image: {
          src: "/images/how-to-bank-vaults-map.webp",
          alt: "Map of Vice City with eight numbered pins: banks 1 and 4 Downtown, 3 by the airport, 8 in Tequesta, and 2, 5, 6 and 7 in Ocean Beach",
          caption: "The eight vault banks on our own map. Banks 2 and 6 are almost next door to each other.",
        },
      },
      {
        id: "best-bank",
        heading: "Which bank should you rob first?",
        paragraphs: [
          "**Lombank in Ocean Beach (2)** is our pick. It ties for the highest payout, and the bay, the beach and the back streets give you plenty of ways to break line of sight.",
          "**Lombank Downtown (1)** pays the same, but Downtown traffic makes it harder to get away.",
          "**Fleeca in Tequesta (8)** pays the least, which makes it a good place to practice.",
          "To plan a route, open the [bank locations on our map](/map?category=bank).",
        ],
      },
      {
        id: "small-banks",
        heading: "Small banks and payday loan stores",
        paragraphs: [
          "The other 14 banks have no vault. You empty the teller drawers and the safe, with no van to follow, so you can rob them as soon as you have the Dye Pack Jammer.",
          "Most pay between $5,000 and $30,000. Three go up to $45,000: Lombank in Bayside, the small Lombank in Ocean Beach, and Druthers State Bank. Payday loan stores pay $2,000 to $25,000.",
          "If you find a safe code in a bank, it's for that small safe. It won't open a vault.",
        ],
        image: {
          src: "/images/how-to-bank-vaults-teller.webp",
          alt: "Jason and Lucia in bandanas holding up a bank with rifles in GTA 6 while the customers put their hands up",
          caption: "Crowd control is your partner's job. Official GTA VI screenshot (Rockstar Games).",
        },
      },
      {
        id: "vault-mistakes",
        heading: "Mistakes that ruin a vault job",
        list: [
          "Going in too early. If the guard hasn't opened the vault, there's nothing to steal.",
          "Shooting near the van. Spook the crew and the delivery is off.",
          "Buying explosives for the main door. They don't work on it.",
          "Stepping into the vault before both characters are in place. The alarm starts then, not when you enter the bank.",
          "Trying to spend the cash. Marked bills are worth nothing until a fence buys them.",
        ],
      },
      {
        id: "repeat",
        heading: "Can you rob the same bank twice?",
        paragraphs: [
          "Yes. A vault is worth robbing again once a van makes another delivery, so how often you can rob it depends on the vans. Nobody has pinned down an exact cooldown, and guides disagree on how long small banks take to reset.",
          "The big story heist is a separate thing. For how to pull that off cleanly, see our [story choices guide](/choices), which has spoilers. For other ways to earn, see [money methods](/money).",
        ],
      },
    ],
    faq: [
      {
        question: "How do you open bank vaults in GTA 6?",
        answer:
          "You don't open them yourself. Follow an armored security van to a large bank and wait for the guard to open the vault, then go in. Safe codes, drills and explosives don't work on the vault door.",
      },
      {
        question: "When can you rob bank vaults in GTA 6?",
        answer:
          "After VCIA Takedown at the end of Chapter 4, through Yasmani's optional mission That's Where the Money Is…. Small banks without vaults open earlier, after Credit Check in Chapter 3.",
      },
      {
        question: "How many bank vaults are there in GTA 6?",
        answer:
          "Eight, out of 22 banks. Four are in Ocean Beach, two are Downtown, one is at VCIA and one is in Tequesta.",
      },
      {
        question: "Which bank pays the most in GTA 6?",
        answer:
          "Lombank Downtown and the southern Lombank in Ocean Beach, at $135,000 to $205,000 each.",
      },
      {
        question: "What does the Dye Pack Jammer do in GTA 6?",
        answer:
          "It stops the dye packs hidden in bank cash from going off and ruining the money. You get it in the Chapter 3 mission Credit Check.",
      },
      {
        question: "Is Yasmani's $10,000 tip worth it?",
        answer:
          "Yes, if you don't want to wait. It marks a security van on your map, and even the smallest vault pays at least $65,000. You can also wait near a large bank for a van for free.",
      },
      {
        question: "What wanted level do you get for robbing a vault?",
        answer:
          "Four stars. Breaking line of sight and changing your outfit is the fastest way to lose them.",
      },
    ],
  },
];

export function getHowToArticle(slug: string) {
  return howToArticles.find((a) => a.slug === slug);
}
