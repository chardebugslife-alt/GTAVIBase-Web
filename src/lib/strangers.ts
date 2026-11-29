export type SideMission = {
  name: string;
  /** Who gives the mission, if anyone. */
  giver?: string;
  summary: string;
};

export type ChapterMissions = {
  chapter: number;
  missions: SideMission[];
};

const m = (name: string, giver: string | undefined, summary: string): SideMission => ({
  name,
  giver,
  summary,
});

/** Strangers & Freaks strands, grouped by the chapter where they open up. */
export const strangersAndFreaks: ChapterMissions[] = [
  {
    chapter: 1,
    missions: [
      m("Skunk Apeology 101 (Search Skunk Ape)", "Kirk", "A flyer from Kirk asks anyone with information on the Skunk Ape to come forward."),
      m("Search for Tree Effigies", "Kirk", "Hunt down carved effigies on the trees of Pelican Valley to track Mr. Mangrove."),
      m("Help Kirk Find Mr. Mangrove", "Kirk", "Kirk's next hunt takes you out near Cottonmouth Lake."),
      m("Search the Dive Sites", "Kenton", "Dive for treasure inside old shipwrecks along Leonida's coast."),
      m("The Final Flush", "Dr Merle", "A text from the No Flushers sets up a meeting at Frank's Waffles in Tequesta."),
      m("Retest Freddie's Defenses", "Freddie", "Freddie dares you back to his bunker to beat its upgraded defenses."),
    ],
  },
  {
    chapter: 2,
    missions: [
      m("Check Out McKittrick Farm", "Kyle", "A flyer advertises pilot work at McKittrick Farm. Ask around for Kyle."),
      m("Collect Chemicals for Kyle", "Kyle", "Pick up chemicals from a warehouse for Kyle's new crop spray."),
      m("Buddy?", "Kyle", "Go and check in on Kyle."),
      m("Veteran Hunted", "Bret Vogel", "Jason's old army friend needs help with his hunting business near Mount Kalaga."),
      m("Bret's Hunting Decks", "Bret Vogel", "Fifteen contracts that each ask for a specific animal in pristine or good condition."),
      m("Steal Vehicles for Moses", "Moses", "Steal six vehicles and deliver them one by one to Moses' Port Gellhorn shop."),
      m("Collect Moses' Gift", "Moses", "Moses leaves a thank-you present waiting at his auto shop."),
      m("Gellhorn's Missing Tourists", "Alvan West", "Tourists keep disappearing in Port Gellhorn, and the trail ends at an abandoned warehouse."),
      m("Missing Persons", "Alvan West", "The tip line wants one last face-to-face at the Port Gellhorn trophy room."),
      m("UFO Abduction", undefined, "A car with its doors open and lights flickering on a dark Kelly County road kicks off a mystery."),
      m("Defeat Satan", undefined, "A metalhead party in Port Gellhorn ends up somewhere very hot."),
      m("Manhunt (Hyde Island)", undefined, "Someone on Hyde Island is running a deadly game."),
      m("Mushroom Trip (Obstacle Course)", undefined, "A package left in a shipping container near Lake Tallaloko sends you on a strange trip."),
      m("Scarlet Sun (Aura Reading)", "Scarlet Sun", "The medium invites you back for another aura reading."),
    ],
  },
  {
    chapter: 3,
    missions: [
      m("Join a Street Race", "Yago", "Take part in the Hit 'n' Run VC street races in Salton."),
      m("Bumper to Bumper", "Yago", "Yago wants Jason to show him the ropes."),
      m("Brother to Brother", "Yago", "Yago needs backup and calls Jason."),
      m("Mall Rats", "Billy", "Join Billy's crew for another job."),
      m("The Impaler", "Billy", "Wyman and Billy need a particular car pulled out of police impound."),
      m("Hometown Heroes", "Billy", "Billy's crew is ready for its biggest score yet."),
      m("Climbing the Cellerichain", "Andy", "Deliver product for the company Cellerica."),
      m("Pay the Cellerica Fee", "Andy", "Andy wants Lucia's initiation fee."),
      m("Peach!", "Andy", "Lucia's initiation at the group's campus."),
      m("Read the Label", "Andy", "Cellerica's leader wants a stolen van brought back."),
      m("Puff Puff Pass", "Andy", "Cecilia has a problem at the Paper Boys warehouse."),
      m("Yasmani's ATM Jobs", "Yasmani", "Rip ATMs out of walls with a tow truck and return the marked bills."),
      m("Yasmani's Payday Loans Jobs", "Yasmani", "Two payday loan stores, in Southside and Rockridge, are holding extra cash."),
      m("Steal the Gold Blammer", "Yasmani", "Lift a necklace from a store in Rockridge."),
      m("Tail the Security Van", "Yasmani", "Follow a security van to the bank, tail the guard, then loot the vault."),
      m("Randy's Wish List", "Randy", "Steal the rarest and most expensive cars in Leonida."),
      m("Dale Mamba", "Randy", "Get the key to a Declasse Mamba GT parked at a Leaf Links mansion."),
      m("Mansion Thrax", "Randy", "A spa visitor on Dalton Island arrived in a Truffade Thrax."),
      m("Delivery Day", "Randy", "Ship the stolen cars out through the port."),
      m("Collect the Tempesta", "Randy", "Randy leaves a gift for you in Balsero."),
      m("Capri Cops (By Invitation Only)", undefined, "The Capri police have their own way of dealing with troublemakers."),
      m("Take Out Kitty Litter", "Tyrone", "Shut down every Kitty Litter lab across Vice City."),
      m("Spin On This", "Tyrone", "Take down the main synthetics operation."),
      m("Dunk's Robbery Tips", "Dunk", "Dunk knows where drug stashes sit around Kelly County and will buy what you find."),
      m("Bring Out the Chimp", "Noah", "Dodos Rising wants proof from a monkey lab near the VCIA."),
      m("Sisters of the Sea", "Rosebud", "Free an orca from the Vice City Oceanarium."),
      m("Twin Flames", "Tyler", "Shut down a fracking site in Watson Bay."),
      m("Dodo, Rise!", "Yvonne", "Steal a special egg from a zoo."),
      m("President Russo's Bunkers", "Jose Bermudez", "A memorial holds clues that the story of Russo's assassination is a lie."),
      m("Project Rumba (Brainwashing)", "Jose Bermudez", "IAA bunker files point to a secret program."),
      m("Maritime Disputes", "Kenton", "Kenton wants Jason at his Key Lento shop to talk about the medallions."),
      m("No Paws Clause", undefined, "Police have a man in a fox costume cornered in Vice City."),
      m("The Unknown Stuntman", "Papa Audacity", "A stuntman's promo event in Ocean Beach needs a hand."),
      m("Trial by Tire", "Papa Audacity", "The AudaCity crew wants to see your dirt bike skills."),
      m("Quit Your Job, Sell Your House", "Papa Audacity", "Papa needs two extra pairs of hands: Jason and Lucia."),
      m("AudaCity Stunts", "Papa Audacity", "Build hype by pulling off stunt jumps around Vice City."),
      m("Catching a Whale", "Papa Audacity", "Meet at Sundown Airfield, where Papa needs a pilot."),
      m("The Audacity", "Papa Audacity", "The launch party for AudaCity and DacityCoin at Neo Paloma Apartments."),
    ],
  },
  {
    chapter: 4,
    missions: [
      m("The Last Mile: Passing the Torch", "Pilot Pete", "Fly Pete's plane and make his drops."),
      m("The Last Mile: Backseat Pilot", "Pilot Pete", "Another round of drops, flown out of Wild Hog Airfield."),
      m("Pete's Deliveries: Southpoint Airfield", "Pilot Pete", "Airdrops that start in Mariana County."),
      m("Pete's Deliveries: Avery Allen & Co.", "Pilot Pete", "A fresh set of drops starting in Kelly County."),
      m("Deliver Packages", "Pilot Pete", "Pete's final run begins in Leonard County."),
    ],
  },
];

/** Optional tasks that are not Strangers & Freaks strands. */
export const otherOptional: ChapterMissions[] = [
  {
    chapter: 1,
    missions: [
      m("Get Shirley's Rum", "Shirley", "Pick up a bottle of rum from the store."),
      m("Steal the Scooter", "Shirley", "A plan that involves a neighbor's mobility scooter."),
      m("Pick Up Groceries", "Lucia", "Buy groceries and get them home before Lucia arrives."),
      m("Buy Flowers", "Lucia", "Order flowers to be delivered to the house."),
      m("Buy Lucia a Necklace", "Lucia", "A gift from The Siren's Chest jewelry store."),
      m("Get The Chop", "Lucia", "A haircut or beard tidy-up at Barnacle Beauties."),
      m("Get Lucia's Clothes", "Lucia", "Collect her clothes from Andy at the Manatee's Rest bar."),
      m("Catch a Bigger Fish", "Cal Hampton", "Cal bets Jason can't land a stoplight parrotfish heavier than 2 lbs."),
      m("Meditate with Lucia", "Lucia", "Meditate with Lucia at Jason's house."),
      m("Find the Lost Drugs", "Donnie, Brian Heder", "Search four swamp areas for drug packages."),
      m("Clock Out", "Lucia", "Lucia needs a lift home before 4pm."),
      m("Ring the Bell!", "Cal Hampton", "Drinks at the Rusty Anchor, then get Cal home."),
      m("Donnie's Lost Drugs", "Brian Heder", "Drugs from Donnie's boat sank off Corsair Key."),
    ],
  },
  {
    chapter: 2,
    missions: [
      m("Pick Up a Gun", "Lucia", "Buy a gun at Gellhorn Outfitters or take one from the locker."),
      m("Thrillbillies", "Billy", "Prize money is up for grabs at the Thrillbilly Mud Club."),
      m("Twist Wrist, Smash, Grab", "Billy", "Billy needs one more rider for a job."),
      m("Hit Avery Pawn", "Lucia", "Rob a Port Gellhorn shop full of valuables together."),
      m("Hit Kingpin Bowling", "Lucia", "A bowling alley taken over by Kolt & Associates."),
      m("Impounded Vehicle", "Lucia", "Get Lucia's impounded car back."),
    ],
  },
  {
    chapter: 3,
    missions: [
      m("Get Your Wheels", undefined, "Pick up a set of wheels in Vice City."),
      m("Race Against Yago", "Yago", "Race Yago. Time-sensitive and missable."),
      m("Pick Up Shayna", "Shayna", "Collect Shayna. Time-sensitive and missable."),
    ],
  },
  {
    chapter: 4,
    missions: [
      m("Attend Eddie Acosta's Party", "Eddie Acosta", "Eddie is throwing a party and you're on the list."),
      m("It's a Date!", undefined, "Date night."),
      m("Bad Driver!", "Andrea", "Track down Felipe."),
      m("That's Where the Money Is…", "Yasmani", "A security van tip that leads to a bank vault."),
    ],
  },
];

export const strangersCharacters: { name: string; chapter: number }[] = [
  { name: "Kirk", chapter: 1 },
  { name: "Kyle", chapter: 2 },
  { name: "Billy", chapter: 2 },
  { name: "Bret Vogel", chapter: 2 },
  { name: "Moses", chapter: 2 },
  { name: "Alvan West", chapter: 2 },
  { name: "Yago", chapter: 3 },
  { name: "Papa Audacity", chapter: 3 },
  { name: "Dodos Rising", chapter: 3 },
  { name: "Andy", chapter: 3 },
  { name: "Yasmani", chapter: 3 },
  { name: "Randy", chapter: 3 },
  { name: "Tyrone", chapter: 3 },
  { name: "Dunk", chapter: 3 },
  { name: "Eddie Acosta", chapter: 4 },
  { name: "Pilot Pete", chapter: 4 },
];

export const characterTrophies: { trophy: string; how: string }[] = [
  { trophy: "Fair Game", how: "Complete Bret Vogel's strand." },
  { trophy: "The Lone Rider", how: "Billy's strand, ending with Hometown Heroes." },
  { trophy: "Road to Rehabilitation", how: "Andy's strand, ending with Puff Puff Pass." },
  { trophy: "Supply & Demand", how: "Randy's strand, ending with Randy's Wish List." },
  { trophy: "Spin On This!", how: "Tyrone's strand, ending with Spin On This." },
];

export const strangersFaqs = [
  {
    question: "What are Strangers & Freaks in GTA 6?",
    answer:
      "Strangers & Freaks are optional mission strands in GTA VI. Jason and Lucia run into eccentric Leonida locals, such as a Skunk Ape hunter, a dirt bike gang leader and a smuggling pilot, and each one comes with a short run of missions.",
  },
  {
    question: "How many Strangers & Freaks missions are there?",
    answer:
      "This guide lists 63 Strangers & Freaks missions across the four chapters that offer them (6 in Chapter 1, 14 in Chapter 2, 38 in Chapter 3 and 5 in Chapter 4), plus 26 other optional side missions.",
  },
  {
    question: "Can I play Strangers & Freaks as Jason or Lucia?",
    answer:
      "Most strands work with either protagonist. A few missions are locked to Jason or Lucia, or have to be started without your partner along.",
  },
  {
    question: "Do Strangers & Freaks stay available after the story ends?",
    answer:
      "Yes. Once a strand has started it stays available after the story. The exceptions are a few time-sensitive missions, such as Race Against Yago and Pick Up Shayna, which can be missed.",
  },
  {
    question: "How do I unlock the Strangers & Freaks trophy?",
    answer:
      "The Strangers & Freaks trophy unlocks after you finish 8 strands. The game doesn't show which strands count, and community testing suggests that Kirk, Yago, Pilot Pete, Papa Audacity, Alvan's Missing Tourists, Dr. Merle's No Flushers and Freddie count, while Billy, Andy, Yasmani, Tyrone, Eddie Acosta and Shirley do not.",
  },
  {
    question: "Do Strangers & Freaks count towards 100% completion?",
    answer:
      "Yes, Strangers & Freaks missions count towards the optional tasks needed for 100% completion. Other side missions, such as favors for Shirley, Cal or Yasmani, are listed separately and don't count towards the trophy.",
  },
];
