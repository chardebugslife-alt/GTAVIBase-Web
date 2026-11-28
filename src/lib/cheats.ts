/**
 * GTA 6 cheat-code reference at /cheats. Compiled from the GTABase PS5 cheat
 * list; effects and unlock requirements are restated in our own words. Codes
 * are D-Pad inputs, so they are identical on PS5 and Xbox Series X|S.
 */
export type Cheat = {
  name: string;
  effect: string;
  unlock: string;
  /** D-Pad sequence using arrow glyphs. */
  code: string;
};

export type CheatGroup = {
  id: string;
  label: string;
  blurb: string;
  cheats: Cheat[];
};

export const cheatsUpdated = "2026-11-28";
export const cheatsUpdatedLabel = "November 28, 2026";

export const cheatsIntro =
  "GTA 6 has 61 cheats. The Cheats list unlocks once you finish the story, and each cheat has its own unlock requirement. This page lists every code with its effect and what you need to unlock it. All codes are D-Pad inputs, so the same combos work on PS5 and Xbox Series X|S. Only the shoulder buttons you hold differ.";

export type PlatformSteps = { platform: string; shoulders: string; steps: string[] };

/** Entry steps per console. Only the shoulder buttons differ. */
export const cheatsPlatforms: PlatformSteps[] = [
  {
    platform: "PS5",
    shoulders: "L1 and R1",
    steps: [
      "Press Up on the D-Pad to bring up your phone.",
      "Hold L1 and press R1.",
      "While holding them, enter the D-Pad combo for the cheat.",
    ],
  },
  {
    platform: "Xbox Series X|S",
    shoulders: "LB and RB",
    steps: [
      "Press Up on the D-Pad to bring up your phone.",
      "Hold LB and press RB.",
      "While holding them, enter the D-Pad combo for the cheat.",
    ],
  },
];

export const cheatsHowTo = [
  "Finish the story. The Cheats list is in the Progress Menu > Cheats.",
  "Unlock the cheat you want by meeting its requirement. Entering a code you have not unlocked does nothing.",
  "Press Up on the D-Pad to bring up your phone.",
  "Hold the left and right shoulder buttons (L1 and R1 on PS5, LB and RB on Xbox Series X|S).",
  "While holding them, enter the D-Pad combo for the cheat. The combos are the same on both consoles.",
];

export const cheatsWarnings = [
  "Using a cheat disables Trophies for the session and turns off saving until you quit. Progress made after a cheat is lost when you quit, so save first.",
  "Some cheats conflict. Turning one on switches the other off, for example Attack Force and Unlimited Focus.",
  "Cheats are single-player only.",
];

export const cheatGroups: CheatGroup[] = [
  {
    id: "player",
    label: "Player cheats",
    blurb: "Money, health-style boosts and wanted level.",
    cheats: [
      { name: "$250,000 Money", effect: "Gives you $250,000.", unlock: "Finish the story.", code: "↑ → ↓ ← ↑ ← ↓ →" },
      { name: "Drunk", effect: "Makes you and your partner drunk.", unlock: "Spend $2,500 on alcohol.", code: "↑ ← → ↑ ↑ ← → ↑ ← →" },
      { name: "Raise Heat Level", effect: "Raises heat across the map.", unlock: "Lose a 3-star wanted level 25 times.", code: "← ↓ → ↓ ↑ ↓ ↑" },
      { name: "Raise Wanted Level", effect: "Raises your wanted level.", unlock: "Lose a 3-star wanted level 50 times.", code: "← ↓ → ↓ ↑ → ↑" },
      { name: "Unlimited Focus", effect: "Focus never runs out.", unlock: "Finish the story.", code: "↓ ↑ ↑ ↓ ↑ ↓ ↑ ↓ ↑ →" },
      { name: "No Fall Damage", effect: "You take no fall damage.", unlock: "Survive a 40-foot freefall 20 times.", code: "↓ ↑ ↑ ↑ ↑ ↑ ↑ ↑ ↓" },
      { name: "Parachute", effect: "Adds a parachute to your loadout.", unlock: "50 skydives or BASE jumps from 300 ft or higher.", code: "→ ↑ ← ↑ → ↑ ← ↑ →" },
      { name: "Body Armor", effect: "Adds body armor to your loadout.", unlock: "Complete 100 workouts.", code: "↓ ↑ ← ↑ ↑ ↑ ↑ ↑ ↓ ↓" },
      { name: "Repair Vehicle", effect: "Fully repairs your current vehicle.", unlock: "Win 10 races at Gellhorn Raceway, Thrillbilly Mud Club and Boone Speedway.", code: "→ ↓ ↓ → ↓ → → ↓" },
      { name: "Unlimited Nitrous", effect: "Your vehicle never runs out of nitrous or fuel.", unlock: "Complete 50 Stunt Jumps.", code: "→ ↓ ↓ → ↓ → → ←" },
    ],
  },
  {
    id: "combat",
    label: "Combat cheats",
    blurb: "Ammo, explosives and force.",
    cheats: [
      { name: "Max Ammo", effect: "Refills ammo for all weapons.", unlock: "25 bronze medals or better at Shooting Ranges.", code: "↓ ↑ → ↓ ← ← ↑ ↑ ↓ ←" },
      { name: "Infinite Ammo", effect: "Ammo never runs out.", unlock: "25 silver medals or better at Shooting Ranges.", code: "↓ ↑ → ↓ ← ← ↑ ↓ ↓ ↓" },
      { name: "No Reload", effect: "Ammo never runs out and you never reload.", unlock: "25 gold medals at Shooting Ranges.", code: "↓ ↑ → ↓ ← ← ↑ ↓ ↓ ↑" },
      { name: "All Explosive Weapons", effect: "Adds every explosive weapon with full ammo.", unlock: "Throw 100 grenades.", code: "→ ↑ ← ↑ → ↑ ← ↑ ←" },
      { name: "Incendiary Ammo", effect: "All your ammo is incendiary.", unlock: "Burn 100 enemies with fire damage.", code: "↓ ↑ → ↓ ← ↓ ↑ → ↓ ↓" },
      { name: "Exploding Bottles", effect: "Bottles explode when damaged.", unlock: "Throw 100 Molotovs.", code: "↓ ↑ ← ← → ↓ ↓ ↑ ←" },
      { name: "Explosive Shotgun", effect: "Adds a Mason & Keen Shortstraw that fires explosive shells.", unlock: "Hit 100 enemies with explosive damage.", code: "↓ ↑ → ↓ ← ↓ ↑ → ↓ ←" },
      { name: "Hauners H-AT", effect: "Adds a Hauners H-AT.", unlock: "Blow up 100 vehicles.", code: "→ ↑ ← ↑ → ↑ ← ↑ ↑" },
      { name: "Attack Force", effect: "Bullets and melee hits send targets flying.", unlock: "Finish the story.", code: "↓ ↑ ← ← → ↓ ↓ ↑ ↓" },
      { name: "Exploding Balls", effect: "Sports balls explode on impact.", unlock: "Hit 20 enemies with explosive damage.", code: "↓ ↑ ← ← → ↓ ↓ ↑ →" },
      { name: "Vehicle Force", effect: "Vehicle hits launch people into the air.", unlock: "Kill 25 enemies with a vehicle (running over civilians counts).", code: "↓ ↑ ← ← → ↓ ← ↑ ↓" },
    ],
  },
  {
    id: "vehicles",
    label: "Vehicle spawn cheats",
    blurb: "Spawn a vehicle next to you.",
    cheats: [
      { name: "Spawn Interstate Ambulance", effect: "Spawns an ambulance.", unlock: "Discover it in the Progress menu.", code: "← ↑ → ↓ ← → → →" },
      { name: "Spawn Airboat 09", effect: "Spawns an airboat.", unlock: "Complete 5 Survival challenges.", code: "← ↑ → ↓ ← ↓ ↑ →" },
      { name: "Spawn Bravado Banshee", effect: "Spawns a Bravado Banshee.", unlock: "Complete all Combat challenges.", code: "← ↑ → ↓ ← → ↑ ←" },
      { name: "Spawn Tuff BMX", effect: "Spawns a BMX bike.", unlock: "Complete 5 Fitness challenges.", code: "← ↑ → ↓ ← ← ↑ →" },
      { name: "Spawn Maibatsu Boomazoom", effect: "Spawns a Maibatsu Boomazoom.", unlock: "Complete 5 Shopping challenges.", code: "← ↑ → ↓ ← ← ↑ ←" },
      { name: "Spawn Nagasaki Carbon RS", effect: "Spawns a Nagasaki Carbon RS.", unlock: "Complete all Exploration challenges.", code: "← ↑ → ↓ ← ← ↑ ↑" },
      { name: "Spawn '65 Vapid Dominator", effect: "Spawns a '65 Vapid Dominator.", unlock: "Complete all Fitness challenges.", code: "← ↑ → ↓ ← → ← →" },
      { name: "Spawn Progen Emerus", effect: "Spawns a Progen Emerus.", unlock: "Complete all Vehicle challenges.", code: "← ↑ → ↓ ← → ↑ →" },
      { name: "Spawn Inflatable Flamingo", effect: "Spawns an inflatable flamingo.", unlock: "Destroy 50 cocaine flamingos.", code: "← ↑ → ↓ ← ↓ ↑ ↓" },
      { name: "Spawn MTL Pumper", effect: "Spawns a fire truck.", unlock: "Discover it in the Progress menu.", code: "← ↑ → ↓ ← → → ↑" },
      { name: "Spawn Vapid Stanier G2 Taxi", effect: "Spawns a taxi.", unlock: "Complete 5 Sports challenges.", code: "← ↑ → ↓ ← → → ←" },
      { name: "Spawn Hauners P-996 Lazer", effect: "Spawns a Hauners P-996 Lazer jet.", unlock: "Complete all challenges.", code: "← ↑ → ↓ ← ↑ ↑ ↓" },
      { name: "Spawn HVY Bulldozer", effect: "Spawns a bulldozer.", unlock: "Discover it in the Progress menu.", code: "← ↑ → ↓ ← → → ↓" },
      { name: "Spawn Lapwing Mallard", effect: "Spawns a Lapwing Mallard.", unlock: "Complete 5 Vehicle challenges.", code: "← ↑ → ↓ ← ↑ ↑ ↑" },
      { name: "Spawn Brimstone Golfer", effect: "Spawns a Brimstone Golfer.", unlock: "Complete all Sports challenges.", code: "← ↑ → ↓ ← → ↑ ↓" },
      { name: "Spawn Hauners Rhino Tank", effect: "Spawns a tank.", unlock: "Complete all Survival challenges.", code: "← ↑ → ↓ ← → ← ↑" },
      { name: "Spawn Maibatsu Sanchez", effect: "Spawns a Maibatsu Sanchez dirt bike.", unlock: "Complete 5 Criminal challenges.", code: "← ↑ → ↓ ← ← → ↑" },
      { name: "Spawn Nagasaki Sea Sparrow", effect: "Spawns a Nagasaki Sea Sparrow helicopter.", unlock: "Complete 5 Exploration challenges.", code: "← ↑ → ↓ ← ↑ ↑ →" },
      { name: "Spawn Speeder 700 GT", effect: "Spawns a Speeder 700 GT boat.", unlock: "Complete 5 Combat challenges.", code: "← ↑ → ↓ ← ↓ ↑ ↑" },
      { name: "Spawn Truffade Thrax", effect: "Spawns a Truffade Thrax.", unlock: "Complete all Shopping challenges.", code: "← ↑ → ↓ ← → ↑ ↑" },
      { name: "Spawn Western Zombie Bobber", effect: "Spawns a Western Zombie Bobber.", unlock: "Complete all Criminal challenges.", code: "← ↑ → ↓ ← ← ↑ ↓" },
    ],
  },
  {
    id: "environment",
    label: "Environment cheats",
    blurb: "Time of day and weather.",
    cheats: [
      { name: "Move Time Forward", effect: "Moves the clock forward.", unlock: "Find 10 collectible Watches.", code: "↓ → ↑ ↓ → ↑ ↑" },
      { name: "Pause Time of Day", effect: "Freezes the time of day.", unlock: "Find 20 collectible Watches.", code: "↓ → ↑ ↓ → ↑ ←" },
      { name: "Cycle Weather", effect: "Cycles through the weather.", unlock: "Finish the story.", code: "↓ → ↑ ↓ → ↑ →" },
    ],
  },
  {
    id: "filters",
    label: "Screen filter cheats",
    blurb: "Each one applies a visual filter to the whole game.",
    cheats: [
      { name: "Golden Hour", effect: "Golden tint and a widescreen aspect ratio.", unlock: "Spend 4 hours holding hands.", code: "↓ ↓ ↑ → → ↑ ← ← ↑ ↑" },
      { name: "Powdered Sugar", effect: "The world turns white with sparkles.", unlock: "Scan all space debris with WAiNK.", code: "↓ ↓ ↑ → → ↑ ← ← ↑ →" },
      { name: "Pinhole", effect: "Pinhole camera filter.", unlock: "Clear 25 gang operations with your partner.", code: "↓ ↓ ↑ → → ↑ ← ← ↑ ↓" },
      { name: "Neon Jungle", effect: "Neon highlights.", unlock: "Discover all 16 Girlypop Vehicles.", code: "↓ ↓ ↑ → → ↑ ← ← ↑ ←" },
      { name: "Yesteryear", effect: "Old black-and-white CRT TV look.", unlock: "Discover the Ridgeway.", code: "↓ ↓ ↑ → → ↑ ← ← → ↑" },
      { name: "Cataclysm", effect: "Murky smoke fills the world.", unlock: "Discover Martha's Vamos in the Progress menu.", code: "↓ ↓ ↑ → → ↑ ← ← → →" },
      { name: "Videotape", effect: "Old videotape look.", unlock: "Complete 50 activities with your partner.", code: "↓ ↓ ↑ → → ↑ ← ← → ↓" },
      { name: "Dark Mirror", effect: "The world turns black and flips upside down.", unlock: "Make $500,000 selling vehicles.", code: "↓ ↓ ↑ → → ↑ ← ← → ←" },
      { name: "Migraine", effect: "Blurs and distorts the screen.", unlock: "Survive 6 minutes with a 6-star wanted level.", code: "↓ ↓ ↑ → → ↑ ← ← ↓ ↑" },
      { name: "Dollhouse", effect: "Vivid colors and a narrow aspect ratio.", unlock: "Spend 8 hours with your partner.", code: "↓ ↓ ↑ → → ↑ ← ← ↓ →" },
      { name: "Bubblegum", effect: "Purple and yellow world with sparkles.", unlock: "Find all 24 Vice City Flamingos collectible cards.", code: "↓ ↓ ↑ → → ↑ ← ← ↓ ↓" },
      { name: "Fast Forward", effect: "Motion blur and faster clouds.", unlock: "Complete 50 meditations.", code: "↓ ↓ ↑ → → ↑ ← ← ↓ ←" },
      { name: "Fisheye", effect: "Fisheye lens effect.", unlock: "Catch 100 fish.", code: "↓ ↓ ↑ → → ↑ ← ← ← ↑" },
      { name: "Faded Glory", effect: "Old color CRT TV look.", unlock: "Rob 50 stores with your partner.", code: "↓ ↓ ↑ → → ↑ ← ← ← →" },
      { name: "Pixel Art", effect: "Pixelates the screen.", unlock: "Make $250,000 selling collectibles.", code: "↓ ↓ ↑ → → ↑ ← ← ← ↓" },
      { name: "Hellscape", effect: "Red and orange world with heat haze.", unlock: "Steal 100 cop vehicles.", code: "↓ ↓ ↑ → → ↑ ← ← ← ←" },
    ],
  },
];

export const cheatsFaq = [
  {
    question: "Are there cheat codes in GTA 6?",
    answer:
      "Yes. GTA 6 has 61 cheats covering money, weapons, vehicles, weather and screen filters. They unlock after you finish the story, and each has its own requirement.",
  },
  {
    question: "How do you enter cheats in GTA 6?",
    answer:
      "Press Up on the D-Pad to bring up your phone, hold the shoulder buttons (L1 and R1 on PS5, LB and RB on Xbox Series X|S), then enter the D-Pad combo. The codes are the same on both consoles.",
  },
  {
    question: "Are the GTA 6 cheats the same on Xbox Series X|S?",
    answer:
      "Yes. Every cheat is a D-Pad combo, so the codes are identical to PS5. On Xbox Series X|S you hold LB and press RB where PS5 uses L1 and R1.",
  },
  {
    question: "Is there a money cheat in GTA 6?",
    answer:
      "Yes. The $250,000 Money cheat unlocks when you finish the story. The code is ↑ → ↓ ← ↑ ← ↓ →.",
  },
  {
    question: "Do cheats disable Trophies in GTA 6?",
    answer:
      "Yes. Using a cheat disables Trophies for the session and turns off saving until you quit, so save before you use one.",
  },
  {
    question: "Can you use cheats before finishing the story?",
    answer:
      "No. The Cheats list only unlocks after the story, and entering a cheat you have not unlocked does nothing.",
  },
  {
    question: "Is there an invincibility cheat in GTA 6?",
    answer:
      "No. The 61 cheats include Body Armor, No Fall Damage and Unlimited Focus, but no invincibility cheat.",
  },
  {
    question: "Can you spawn a tank in GTA 6?",
    answer:
      "Yes. The Spawn Hauners Rhino Tank cheat unlocks when you complete all Survival challenges.",
  },
  {
    question: "Do GTA 6 cheats work online?",
    answer: "No. Cheats are single-player only.",
  },
];

export const cheatsSource = {
  title: "GTA 6 cheats (PS5 cheat codes)",
  publisher: "GTABase",
  url: "https://www.gtabase.com/gta-6/gta-6-cheats-ps5-cheat-codes",
};

export const cheatCount = cheatGroups.reduce((n, g) => n + g.cheats.length, 0);
