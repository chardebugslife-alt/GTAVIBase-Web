/**
 * Post-launch reference data for the vehicle database, story missions and
 * easter eggs. Unlike the rest of the site, this is NOT sourced from Rockstar:
 * Rockstar has published no vehicle lists, mission lists or secrets. It is
 * compiled from third-party launch coverage, rewritten in our own words, and
 * limited to facts that at least two sources agree on. Single-source claims are
 * either left out or labelled unverified. Last cross-checked 2026-11-23.
 */

export const guideDataChecked = "2026-11-23";
export const guideDataCheckedLabel = "November 23, 2026";

export type GuideSource = { title: string; publisher: string; url: string };

export const guideSources: Record<"vehicles" | "missions" | "eggs", GuideSource[]> = {
  vehicles: [
    {
      title: "GTA 6 Vehicles List: All Cars, Motorcycles, Boats, and Aircraft",
      publisher: "Games.gg",
      url: "https://games.gg/grand-theft-auto-vi/guides/gta-6-vehicles-list/",
    },
    {
      title: "Every GTA 6 vehicle, confirmed and leaked",
      publisher: "AllThings.how",
      url: "https://allthings.how/every-gta-6-vehicle-confirmed-and-leaked-so-far-cars-bikes-boats-planes/",
    },
    {
      title: "GTA 6 Cars & Vehicles Database",
      publisher: "GTABase",
      url: "https://www.gtabase.com/gta-6/vehicles/",
    },
  ],
  missions: [
    {
      title: "GTA 6: All Main Story Missions & Chapters List",
      publisher: "GameRant",
      url: "https://gamerant.com/gta-6-main-story-missions-chapters-list/",
    },
    {
      title: "GTA 6 Walkthrough: All Chapters and Story Missions in Order",
      publisher: "KeenGamer",
      url: "https://www.keengamer.com/articles/guides/gta-6-walkthrough-all-chapters-and-story-missions-in-order/",
    },
    {
      title: "GTA 6 Missions: All Chapters and Story Missions List",
      publisher: "Beebom",
      url: "https://beebom.com/gta-6-missions-list-walkthrough/",
    },
    {
      title: "GTA 6 Full Walkthrough: All Missions",
      publisher: "PowerPyx",
      url: "https://www.powerpyx.com/gta-6-full-walkthrough-all-missions/",
    },
  ],
  eggs: [
    {
      title: "23 Best GTA 6 Easter Eggs Found So Far",
      publisher: "BuzzFeed",
      url: "https://www.buzzfeed.com/mariamsharia/gta-6-easter-eggs-players-have-already-found",
    },
    {
      title: "GTA 6 Easter Eggs and Secrets (Live Updates)",
      publisher: "Nerdism",
      url: "https://nerdism.com/gta-6-easter-eggs-secrets-live/",
    },
    {
      title: "GTA 6 Easter Eggs and Secrets",
      publisher: "GTAside",
      url: "https://gtaside.com/tips/gta6/easter-eggs/",
    },
    {
      title: "GTA 6 Easter Eggs",
      publisher: "GameRiv",
      url: "https://gameriv.com/gta-6-easter-eggs/",
    },
  ],
};

/* ---------------------------------------------------------------- vehicles */

export type VehicleCategory = {
  slug: string;
  label: string;
  blurb: string;
  /** In-game names two or more sources agree on. */
  models: string[];
  /** Models only one source lists; shown separately and labelled. */
  unverified?: string[];
};

export const vehicleCounts = {
  note: "Sources count differently. Games.gg lists 557 database entries (277 base models plus 280 \"Standout\" variants); GTABase says about 590 vehicles in total. Treat both as a floor that is still moving.",
  base: "~277–300",
  total: "557–590",
};

export const vehicleStatsNote =
  "Rockstar has published no vehicle statistics. The speed, acceleration and handling scores shown on cards are GTABase's own 0 to 10 ratings, not official figures, and only one source provides them. Models without a card have no exact match in that database yet, so we list the name only rather than guess.";

export const vehicleCategories: VehicleCategory[] = [
  {
    slug: "sports",
    label: "Sports cars",
    blurb:
      "Lightweight coupes and convertibles, many of them returning badges from earlier games.",
    models: [
      "Banshee", "Blista Compact", "Buffalo", "Carbonizzare", "Comet Retro Custom",
      "Comet S2 Cabrio", "Coquette", "Coquette D10", "Cypher", "Elegy Retro Custom",
      "Futo", "Growler", "Jugular", "Paragon R", "Penumbra", "Schafter V12",
      "Sugoi", "Sultan", "Vectre",
    ],
  },
  {
    slug: "supercars",
    label: "Supercars",
    blurb: "The headline exotics. Games.gg counts nine supercar-class models but names only these three.",
    models: ["Furia", "Tempesta", "Zorrusso"],
  },
  {
    slug: "muscle",
    label: "Muscle cars",
    blurb: "Big-engine American-style cars, including the Dominator family.",
    models: [
      "Buccaneer", "Buccaneer Custom", "Buffalo STX", "Chino", "Dominator",
      "Dominator ASP", "Dominator GTX", "Gauntlet Hellfire", "Gauntlet Classic",
      "Impaler SZ", "Phoenix", "Ruiner", "Slamvan", "Tulip", "Tulip M-100",
      "Vigero ZX Convertible",
    ],
  },
  {
    slug: "sedans",
    label: "Sedans & coupes",
    blurb: "Everyday traffic: the cars that fill Vice City's streets.",
    models: ["Emperor", "Intruder", "PMP 700", "Primo", "Stanier", "Stratum", "Tailgater"],
  },
  {
    slug: "suvs",
    label: "SUVs",
    blurb: "Full-size and luxury utility vehicles.",
    models: [
      "Aleutian", "Astron", "Baller", "Contender", "Dubsta", "Granger",
      "Granger 3600LX", "Jubilee", "Landstalker XL", "Mesa", "Toros",
    ],
  },
  {
    slug: "off-road",
    label: "Off-road & pickups",
    blurb: "Backcountry trucks, buggies and ATVs for the swamps and trails.",
    models: [
      "Bison", "Blazer", "Bobcat XL", "Caracara 4x4", "Hellion", "Outlaw",
      "Rebel", "Sandking XL", "Verus", "Walton L35", "Yosemite 1500",
    ],
  },
  {
    slug: "vans",
    label: "Vans",
    blurb: "Work vans and delivery vehicles.",
    models: ["Boxville", "Burrito", "Speedo", "Youga Classic"],
  },
  {
    slug: "motorcycles",
    label: "Motorcycles & bicycles",
    blurb: "Superbikes, choppers and the pedal bikes sold alongside them.",
    models: [
      "Alvino V1", "Avarus", "Carbon RS", "Double T", "Manchez", "Sanchez",
      "Zombie Chopper", "Cruiser (bicycle)",
    ],
  },
  {
    slug: "boats",
    label: "Boats & watercraft",
    blurb: "From jet skis and airboats for the wetlands to a cargo ship.",
    models: [
      "Airboat 09", "BTN Delmar (cargo ship)", "Dinghy", "Marquis", "S23",
      "Seashark (jet ski)", "Squalo",
    ],
  },
  {
    slug: "helicopters",
    label: "Helicopters",
    blurb: "Civilian, police and military rotor aircraft.",
    models: ["Buzzard Attack Chopper", "Maverick", "Police Maverick", "Sea Sparrow", "SuperVolito"],
  },
  {
    slug: "planes",
    label: "Planes",
    blurb: "Prop planes and jets.",
    models: ["Dodo", "Duster", "Jet", "Mammatus", "Shamal"],
  },
  {
    slug: "emergency",
    label: "Police & emergency",
    blurb: "Pursuit cars and riot vehicles you will meet at a high wanted level.",
    models: [
      "Buffalo STX Pursuit", "Gauntlet Interceptor", "Police Cruiser (Buffalo)",
      "Police Cruiser (Interceptor)", "Police Riot",
    ],
  },
  {
    slug: "service",
    label: "Trucks, buses & transit",
    blurb: "Heavy and municipal vehicles.",
    models: ["Packer", "Phantom", "Rubble", "Tow Truck", "Dashound (bus)", "Freight Train"],
  },
];

export const ultimateEditionRides = {
  agreed: ["Dinka Enduro '72", "Crest Kayak", "Vapid Dominator Buggy '67", "Grotti Cheetah '95"],
  note: "Games.gg and GTABase agree on the Enduro and Kayak as Ultimate Edition safehouse vehicles. Sources disagree on the rest: one lists extra Ultimate Edition cars the others do not, and they split on whether the Stanier belongs to the Vintage Vice City Pack or the Ultimate Edition.",
};

export const vehicleDisputes: string[] = [
  "Buying cars: GTABase says there are no dealerships and every car is stolen then registered; another source says you can buy from showrooms. We could not settle it.",
  "First-person driving: sources conflict on whether it is available.",
  "Some pre-launch lists use real-world brand names (Ford, RAM, Jeep and others) that the game's own in-house brands replace. We omit those entries.",
];

export const brandParallels = {
  source: "GTABase",
  note: "One database maps the game's in-house brands to real-world makers. It is a single-source mapping, so treat it as a guide to the style of each badge rather than a fact.",
  pairs: [
    ["Albany", "Cadillac"], ["Annis", "Nissan"], ["Benefactor", "Mercedes-Benz"],
    ["Declasse", "Chevrolet"], ["Dewbauchee", "Aston Martin"], ["Dinka", "Honda"],
    ["Grotti", "Ferrari"], ["Lampadati", "Maserati / Alfa Romeo"], ["Obey", "Audi"],
    ["Pegassi", "Lamborghini"], ["Pfister", "Porsche"], ["Progen", "McLaren"],
    ["Truffade", "Bugatti"], ["Vapid", "Ford"], ["Übermacht", "BMW"],
  ] as [string, string][],
};

/* ---------------------------------------------------------------- missions */

export type Chapter = {
  number: number;
  title: string;
  setting: string;
  /** Mission count range across sources. */
  count: string;
  countNote: string;
  /** Main missions in order (names two or more sources list). */
  missions: string[];
  optional: string[];
  /** Plot-sensitive notes, shown only inside a spoiler reveal. */
  spoilers: string[];
};

export const missionTotals = {
  stated: "91 (GameRant, KeenGamer) to 118 (Beebom)",
  note: "Sources split mostly over whether short setup and money-management beats count as separate missions. We list every name that two or more sources print, so our lists run longer than the lower counts.",
};

export const chapters: Chapter[] = [
  {
    number: 1,
    title: "Just Like Paradise",
    setting: "Leonida Keys; Jason leads, Lucia's release anchors the chapter",
    count: "22–24 plus a prologue",
    countNote: "Three extra setup missions appear only in the longer lists.",
    missions: [
      "Gone Fishing", "Gear Up", "Just a Scratch", "Lab Fees", "Unwanted Attention",
      "Pipework", "Hey Arnold!", "Island Dreams", "Feng Shui", "Coming Home",
      "Buck Me", "Clean Up After Donnie", "Down to Earth", "Deposit Cash Into BuckMe",
      "Save for the Future", "Clear Skies", "Day Release", "Building a Life", "Swamped", "Don Gone", "Recalibration", "Tourist Trap",
      "Home Sweet Home", "Discharge Time",
    ],
    optional: ["Get Shirley's Rum", "Steal the Scooter"],
    spoilers: [
      "Tourist Trap is flagged by one guide as a point of no return that locks you out of Jason's original home.",
    ],
  },
  {
    number: 2,
    title: "Paradise Lost",
    setting: "Port Gellhorn; Lucia leads while Jason recovers",
    count: "11–18",
    countNote: "The shorter lists leave out seven connective missions.",
    missions: [
      "What's in the Bag?", "Take Care of Jason", "Overnight Charges", "Just Moved In",
      "Girl's Trip", "Moses", "New Look", "How Do I Look?", "Painkiller Supplier",
      "Ambulance Chaser", "Behind on Payments", "Slam Dunk", "Daily Driver",
      "Breakfast Run", "Coffee Break", "Prepare for Vice City", "Afternoon Delight",
      "Checking Out",
    ],
    optional: ["Thrillbillies", "Twist Wrist Smash Grab", "Veteran Hunted", "Check Out McKittrick Farm"],
    spoilers: [
      "Checking Out ends with a fight at the motel, and the motel is not available afterwards.",
    ],
  },
  {
    number: 3,
    title: "Tits Ass Drug Money",
    setting: "Vice City; Lucia and Jason work for Dre'Quan, Boobie and Raul",
    count: "26–31",
    countNote: "Order differs between guides; the list below follows the longest ones.",
    missions: [
      "Welcome to Vice City", "Dealer's Choice", "Dubious Provenance", "Mami Knows Best",
      "Here, Kitty Kitty", "Send Money to Lorena", "Encrypted Hard Drive", "Boobie Time",
      "Meet the Heders", "Yasmani's Jewelry Jobs", "Car Service", "Send More Money to Lorena",
      "Top Billing", "First Impressions", "Crosstown Traffic", "Credit Check",
      "Clonin' Keys, Makin' GS", "Ride or Die", "Raul's Next Job", "Sinfrontera National Bank",
      "Security Expert", "Caught Slipping", "Heist Planning", "Company Property",
      "Safe Word", "The Missing Link", "Cooties", "Hidden Charges", "Bricked Up",
      "South Leonida Real Estate", "The Cartel Heist",
    ],
    optional: ["Kitty Litter Labs", "Join a Street Race", "Race Against Yago", "Brother to Brother"],
    spoilers: ["The Cartel Heist is the chapter's bank job with Raul's crew."],
  },
  {
    number: 4,
    title: "Vice City, Baby",
    setting: "Vice City; the longest chapter",
    count: "25–34",
    countNote: "The largest gap between guides, mostly connective calls and short scenes.",
    missions: [
      "Ocean Beach", "Another Life", "Pool Day", "Company Cars", "Lawyer Up",
      "Heavy Lifting", "Party Hard", "Pay Abe's Fee", "Photo/Shoot", "Making Gainz",
      "Blood Sweat and Gear", "Too Much Baggage", "Watch It", "Amateur Hour", "Call Nate",
      "Cash Injections", "Dirty Work", "Nate Will Be in Touch", "Adventures in Babysitting",
      "Rafa's Kidnapping", "Fresh Evidence", "Child's Play", "Power Play", "Close Surveillance",
      "Delivery Method", "Team Building", "Fully Catered", "Heist Plans in Place", "Headliners",
      "VCIA Takedown", "Tie Up Loose Ends", "Call Valentina Back", "Sunset", "Starting From Zero",
    ],
    optional: ["This Is a Free Call From…", "That's Where the Money Is…"],
    spoilers: ["VCIA Takedown is an airport heist; Sunset covers the aftermath."],
  },
  {
    number: 5,
    title: "Top of the World, Ma",
    setting: "Vice City and wider Leonida; the finale",
    count: "7–10",
    countNote: "Pay Abe's Fee is listed in both chapters 4 and 5 by two guides; we show it once.",
    missions: [
      "Bird in the Hand", "Taking Liberties", "Doggie Bag", "VC Baby",
      "Operation Savage Glory", "Honest Abe", "Unfinished Business", "Protective Custody",
      "The End of the Road",
    ],
    optional: [],
    spoilers: ["One guide says the ending varies with your choices."],
  },
];

/* ------------------------------------------------------------ easter eggs */

export type EasterEgg = {
  slug: string;
  name: string;
  references: string;
  where: string;
  how: string;
  /** Plot-linked entries are hidden behind a reveal. */
  spoiler: boolean;
  /** Number of the checked sources that reported it. */
  sources: number;
  /** Bucket key of Rockstar's official art for the area the secret is in. */
  image: string;
  /** Short place label used in the alt text and caption. */
  imagePlace: string;
};

export const easterEggs: EasterEgg[] = [
  {
    slug: "radio-tower-eggs",
    name: "The literal easter egg",
    references: "A joke on the term itself",
    where: "Atop the tallest radio tower in Vice City",
    how: "Climb for several minutes to a nest of painted eggs, take one and throw it for a short gag cutscene. No reward.",
    spoiler: false,
    sources: 4,
    image: "vi/vice_city_03.webp",
    imagePlace: "Vice City",
  },
  {
    slug: "skunk-ape",
    name: "Skunk Ape (Bigfoot)",
    references: "The Florida cryptid",
    where: "Southern Leonida swamps; guides disagree between Gullet Marsh and Grassrivers",
    how: "Spot the creature on a dirt road, chase it into the trees and find an effigy. Some guides describe a follow-up side mission that only starts at night.",
    spoiler: false,
    sources: 5,
    image: "vi/grassrivers_02.webp",
    imagePlace: "the Grassrivers",
  },
  {
    slug: "ufo-abduction",
    name: "UFO abduction",
    references: "Classic alien-abduction tropes",
    where: "A rural road east of Port Gellhorn in Kelly County, near a motel",
    how: "At night (about 2 a.m. in-game), find the abandoned car with its lights on and follow the trail into the woods. Guides disagree on which chapter unlocks it.",
    spoiler: false,
    sources: 4,
    image: "vi/port_gellhorn_01.webp",
    imagePlace: "Port Gellhorn",
  },
  {
    slug: "alien-rescue",
    name: "Alien rescue follow-up",
    references: "Continues the UFO abduction",
    where: "A restricted site in the south of the state; guides disagree on the exact entrance",
    how: "After the abduction, keep playing and sleep to trigger a dream puzzle, then rescue a live alien. Guides report a permanent boost to health, stamina and Focus.",
    spoiler: true,
    sources: 3,
    image: "vi/grassrivers_03.webp",
    imagePlace: "the Grassrivers",
  },
  {
    slug: "dexter-rooftop",
    name: "Dexter's apartment rooftop",
    references: "The TV series Dexter, which is set in Miami",
    where: "Washington Island, Vice City",
    how: "Climb to the roof to find a toolbox kit of syringes, a knife, rope and tape. The apartment interior is not accessible. A nearby boat resembles Dexter's.",
    spoiler: false,
    sources: 5,
    image: "vi/vice_city_08.webp",
    imagePlace: "Vice City",
  },
  {
    slug: "jet-ski-dog",
    name: "Jet-ski dog",
    references: "A running gag about rescue animals",
    where: "Open water such as Gambit Bay",
    how: "Get stranded far from shore and a goggled dog on a jet ski arrives. Stay on the jet ski and he leads you to a small island with about $1,200.",
    spoiler: false,
    sources: 3,
    image: "vi/leonida_keys_02.webp",
    imagePlace: "the Leonida Keys",
  },
  {
    slug: "parrot-stash",
    name: "Talking parrot cash stash",
    references: "Rockstar-style hidden loot",
    where: "A liquor store in the Leonida Keys",
    how: "Win the brawl, listen to what the parrot says, then check the generator for cash (about $1,200).",
    spoiler: false,
    sources: 3,
    image: "vi/leonida_keys_01.webp",
    imagePlace: "the Leonida Keys",
  },
  {
    slug: "tuner-car",
    name: "Brian O'Conner-style tuner car",
    references: "The Fast & Furious films",
    where: "A villa garage on Vespucci Island, Vice City",
    how: "Break into the garage and drive off. No mission required once free roam is open.",
    spoiler: false,
    sources: 3,
    image: "vi/vice_city_09.webp",
    imagePlace: "Vice City",
  },
  {
    slug: "belville-simulation",
    name: "Conspiracy-theorist house",
    references: "A real 2021 photo of a San Andreas-style house, plus a \"we live in a simulation\" joke",
    where: "Belville, Leonard County",
    how: "Break into the garage to read notes suggesting the resident thinks he is in a video game.",
    spoiler: false,
    sources: 4,
    image: "vi/port_gellhorn_02.webp",
    imagePlace: "Port Gellhorn",
  },
  {
    slug: "arthur-hat",
    name: "Arthur Morgan-style hat",
    references: "Red Dead Redemption 2",
    where: "A yard sale in Port Gellhorn, reportedly in Chapter 2",
    how: "Buy the cowboy hat for about $5. One guide notes reported prices vary.",
    spoiler: false,
    sources: 3,
    image: "vi/port_gellhorn_03.webp",
    imagePlace: "Port Gellhorn",
  },
  {
    slug: "michaels-yacht",
    name: "Michael's yacht",
    references: "Grand Theft Auto V",
    where: "Moored near Jason's house",
    how: "Step aboard and check the navigation screen, which shows the Los Santos map instead of Leonida.",
    spoiler: false,
    sources: 3,
    image: "vi/leonida_keys_04.webp",
    imagePlace: "the Leonida Keys",
  },
  {
    slug: "wind-chimes",
    name: "\"Wind Chimes\" ringtone",
    references: "Michael's ringtone in Grand Theft Auto V",
    where: "Phone settings",
    how: "Select it from the ringtone list.",
    spoiler: false,
    sources: 2,
    image: "vi/vice_city_02.webp",
    imagePlace: "Vice City",
  },
  {
    slug: "fabien-magazine",
    name: "Fabien LaRouche magazine",
    references: "The yoga teacher from Grand Theft Auto V",
    where: "A magazine somewhere in Leonida; no exact spot reported",
    how: "Read the magazine to see a mention of his new job at a retirement community.",
    spoiler: false,
    sources: 2,
    image: "vi/ambrosia_01.webp",
    imagePlace: "Ambrosia",
  },
  {
    slug: "liberty-city-memoir",
    name: "\"Lethal by Design\" book",
    references: "Grand Theft Auto IV and Liberty City",
    where: "Reported in Jason's house, though guides conflict",
    how: "Find and read the book.",
    spoiler: false,
    sources: 2,
    image: "vi/jason_duval_02.webp",
    imagePlace: "Jason Duval",
  },
  {
    slug: "mutant-crab",
    name: "Giant mutant crab",
    references: "An old Rockstar E3 joke about a giant enemy crab",
    where: "An isolated outpost in Gullet Marsh",
    how: "One guide says to switch on the breaker box, read the computer journal inside, then step away. The crab attacks. Other guides give no trigger.",
    spoiler: false,
    sources: 3,
    image: "vi/grassrivers_04.webp",
    imagePlace: "the Grassrivers",
  },
  {
    slug: "mutant-farmer",
    name: "Mutant farmer side quest",
    references: "The Incredible Hulk",
    where: "A farm side quest; location not stated",
    how: "A farmer experimenting with chemicals to grow huge strawberries mutates into a giant.",
    spoiler: false,
    sources: 2,
    image: "vi/mount_kalaga_national_park_04.webp",
    imagePlace: "Mount Kalaga National Park",
  },
  {
    slug: "tavern-western",
    name: "Western novel at Jacob's Tavern",
    references: "Red Dead Redemption",
    where: "Jacob's Tavern",
    how: "Read the book on the tavern shelf.",
    spoiler: false,
    sources: 2,
    image: "vi/ambrosia_03.webp",
    imagePlace: "Ambrosia",
  },
];

