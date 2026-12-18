/**
 * Blog: long-form written versions of the AvrgGmr channel's GTA VI videos.
 *
 * Unlike /news (Rockstar-only facts), blog posts are the author's own analysis
 * and guides. They draw on Rockstar's trailers, screenshots and site copy plus
 * the interviews Rockstar staff gave to the press (Edge, Game Informer, IGN,
 * Famitsu), and they say plainly when something is the author's guess or comes
 * from the community fan map.
 *
 * Several short video scripts were consolidated into deeper posts on purpose
 * (see the AdSense thin-content lesson): one page per topic, not per Short.
 *
 * Inline text supports a tiny markup: **bold**, *italic* and [label](href).
 * Hrefs starting with "/" render as internal links.
 */

export type BlogBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "table"; head: string[]; rows: string[][] }
  /** A short highlighted takeaway line, e.g. "Go for / Watch out for". */
  | { type: "tip"; text: string };

export type BlogVideo = {
  title: string;
  /** Omitted when the upload hasn't been matched on the channel yet. */
  url?: string;
  /** e.g. "13:08" or "Short". */
  length?: string;
};

export type BlogSource = { label: string; url?: string };

export type BlogCategory = "guides" | "analysis" | "launch";

export const blogCategories: Record<
  BlogCategory,
  { label: string; blurb: string }
> = {
  guides: {
    label: "Guides",
    blurb: "How Leonida works and how to play it, built from everything Rockstar has shown and said.",
  },
  analysis: {
    label: "News & analysis",
    blurb: "Breakdowns of Rockstar's latest drops and the stories around the launch.",
  },
  launch: {
    label: "Launch & lifestyle",
    blurb: "Getting ready for November 19: storage, editions, setups, merch and the countdown.",
  },
};

export type BlogPost = {
  slug: string;
  title: string;
  /** Shorter <title> (the site suffix adds ~14 chars; keep under ~46). */
  seoTitle?: string;
  /** Meta description and the dek under the title. */
  summary: string;
  category: BlogCategory;
  date: string;
  dateLabel: string;
  updated?: string;
  updatedLabel?: string;
  tags: string[];
  /** Quick answers at the top of the page, for readers and answer engines. */
  keyPoints: string[];
  body: BlogBlock[];
  videos?: BlogVideo[];
  sources?: BlogSource[];
  /** Internal links to the factual pillars this post relates to. */
  related?: { href: string; label: string }[];
  /** Card image (official artwork or our own screenshot) and what it shows. */
  image?: string;
  imageAlt?: string;
};

/** Author of every blog post: the creator behind the site's YouTube channel. */
export const blogAuthor = {
  name: "AvrgGmr",
  url: "https://www.youtube.com/@avrg-gmr",
};

export const IMAGE_CREDIT =
  "Image and footage credit: Rockstar Games (trailers, screenshots and press media), unless stated otherwise.";

import { retiredBlog } from "./retired";
import { mediaKey } from "./media";

const allBlogPosts: BlogPost[] = [
  {
    slug: "gta-6-map-guide-leonida",
    image: mediaKey("vi/mount_kalaga_national_park_04.webp"),
    imageAlt: "A road winding between two green hillsides in Mount Kalaga National Park",
    title: "GTA 6 Map Guide: Leonida, Region by Region",
    seoTitle: "GTA 6 Map Guide: Every Leonida Region",
    summary:
      "Every region of GTA 6's Leonida explained before launch: what's there, what to watch out for, how the police and money work, and a first-night plan.",
    category: "guides",
    date: "2026-11-11",
    dateLabel: "November 11, 2026",
    tags: ["Leonida", "map", "Vice City", "Grassrivers", "Port Gellhorn", "Ambrosia", "Mount Kalaga"],
    keyPoints: [
      "Leonida has six regions: Leonida Keys, Vice City, Grassrivers, Port Gellhorn, Ambrosia and Mount Kalaga National Park.",
      "Rockstar North's Aaron Garbut says the map is roughly twice the size of GTA 5's. Rockstar hasn't given an exact number.",
      "Your map starts almost empty and only fills in the places you've actually been.",
      "You only get a wanted level if someone sees the crime. Heat (your face, clothes and car) is shaken by leaving the area, changing clothes or a new paint job.",
      "You start with three garage spots, and an unstored stolen car is gone the next time you load.",
    ],
    body: [
      { type: "p", text: "When GTA 6 launches, you'll wake up in a little stilt house down in the Leonida Keys, open your map, and find almost nothing on it. That isn't a bug. In GTA 6, the map only fills in the places you've actually been, and this map is roughly twice the size of GTA 5's." },
      { type: "p", text: "So here's a tour before you get dropped in. It's built from every trailer, every official screenshot and every interview Rockstar has given, plus the State of Leonida community fan map. When something comes from the fan map, or it's my own guess, I say so. For the official region descriptions on their own, see our [Map page](/map)." },

      { type: "h2", text: "The shape of Leonida" },
      { type: "p", text: "Leonida is Rockstar's version of Florida, split into six regions:" },
      { type: "ul", items: [
        "**Leonida Keys:** the long chain of islands at the bottom, and where the game starts.",
        "**Vice City:** Rockstar's Miami, on the Atlantic side.",
        "**Grassrivers:** inland from the city, basically the Everglades.",
        "**Port Gellhorn:** up the Gulf Coast.",
        "**Ambrosia:** right in the middle, sugar country run by a biker gang.",
        "**Mount Kalaga National Park:** the whole northern edge.",
      ] },
      { type: "p", text: "Aaron Garbut from Rockstar North told Game Informer the map is roughly twice the size of GTA 5's, and the biggest Rockstar has ever made. Nobody at Rockstar has given an exact number. On the fan map, the bottom of the Keys to Mount Kalaga comes out at around 13 km. For comparison, Los Santos airport to Paleto Bay is about 9.5 km." },
      { type: "p", text: "It will probably feel even bigger than that. The roads are narrower, closer to real width, and there's more traffic on them. And according to Edge, a day in Leonida lasts longer than a day in Los Santos. That means less sprinting across the map and more actually living in it." },

      { type: "h2", text: "Leonida Keys" },
      { type: "p", text: "The game starts here. Rockstar calls the Keys \"the gateway to paradise\": casual dress code, loaded bars, and some of the most beautiful and dangerous waters in America. The fan map puts Brian's boat works where a real marina sits on Key Largo. A little further along is the Rusty Anchor, the bar from the official screenshots." },
      { type: "p", text: "Those dangerous waters aren't just marketing. Rockstar's screenshots show divers on the reef, and Edge printed one with a hammerhead cruising right over it. There's still a reason to get wet, though: previews mention diving for treasure and shipwrecks. Back on land, get used to iguanas." },
      { type: "tip", text: "**Go for:** boats, bars and whatever's on the seabed. **Watch out for:** anything with a fin." },

      { type: "h2", text: "Vice City" },
      { type: "p", text: "Rockstar says Vice City is still \"the sun and fun capital of America\", and its own description names four places:" },
      { type: "ul", items: [
        "**Ocean Beach:** pastel art deco hotels and white sand, basically South Beach.",
        "**Little Cuba:** Little Havana, right down to the Cuban bakeries.",
        "**The Tisha-Wocka flea market:** where the bootleg brands live.",
        "**VC Port:** Port Miami, the cruise ship capital of the world.",
      ] },
      { type: "p", text: "The trailers fill in the rest. Downtown has the towers and Sahara Arena, Rockstar's take on the Kaseya Center. Stockyard, think Wynwood, is where the car meet from Trailer 1 happens. Over in Southside you'll find the PTT Youngins, a crew whose spot you get to raid in the Ultimate Edition." },
      { type: "p", text: "The city is where most of the shops, clubs and gyms are, so it's also where most of the stuff worth robbing is. When Rob Nelson showed the game to IGN, he walked into a headphone store and said you can rob pretty much anything. The catch is that the city is packed, and in GTA 6 every one of those people is a potential witness." },
      { type: "tip", text: "**Go for:** money, shopping and nightlife. **Watch out for:** the crowds, because the crowds are watching you." },

      { type: "h2", text: "Grassrivers" },
      { type: "p", text: "Drive west out of the city and the concrete just stops. Rockstar calls Grassrivers \"the untamable jewel of Leonida's crown\", and warns that beyond the gators there are \"far deadlier predators and weirder discoveries among the mangroves.\"" },
      { type: "p", text: "The gators are definitely real. Rockstar's screenshots have them lounging next to airboats, and in one shot a couple of guys with a rifle are clearly out there for a reason. Rockstar hasn't said what the deadlier predators are. My guess is Burmese pythons, the real Everglades' worst nightmare, but that's only a guess. My one tip is to get an airboat. It skims over shallow water and grass where a normal boat gets stuck, which is why there's one in nearly every swamp shot Rockstar has shown." },
      { type: "p", text: "Before you go after a gator yourself, read [what the previews revealed about hunting and POACH](/blog/gta-6-preview-gameplay-details)." },
      { type: "tip", text: "**Go for:** the wildlife and the views. **Watch out for:** the water. Stay out of it." },

      { type: "h2", text: "Port Gellhorn" },
      { type: "p", text: "Follow the Gulf Coast north and you reach what Rockstar calls \"Leonida's forgotten coast\": cheap motels, shut-down attractions and empty strip malls. It's a former holiday spot that now runs on malt liquor, painkillers and truck-stop energy drinks. Rockstar's advice for visitors: jump on a dirt bike, and hold on to your wallet." },
      { type: "p", text: "The Forgotten Coast is a real place, a stretch of Florida's Gulf Coast near Panama City. The fan map lines up Port Gellhorn's waffle place, bingo hall and strip club with real spots there. That waffle place is Hank's Waffles, the diner that gets held up in the extended look. Just outside town is the Gellhorn International Raceway from the racing footage. Nelson says your hideouts change from chapter to chapter, and the fan map already tags a motel here as a safe house." },
      { type: "p", text: "\"Hold on to your wallet\" is literal advice, too. In GTA 6, you can lose the cash you're carrying." },
      { type: "tip", text: "**Go for:** the grit, the dirt bikes and the racing. **Watch out for:** your pockets." },

      { type: "h2", text: "Ambrosia" },
      { type: "p", text: "In the middle of the state, according to Rockstar, \"the Allied Crystal sugar refinery provides the jobs, while the local biker gang provides almost everything else.\" So that's where the bikers live. The real town behind it is Clewiston, which calls itself America's sweetest town because of its sugar mill. Out in the countryside there's the Thrillbilly Mud Club, which is exactly what it sounds like." },
      { type: "p", text: "Car people, this one's for you. Previews mention a man called Wyman who'll build you a classic car if you bring him the parts, and the fan map puts his salvage yard here. Also remember that a region run by a gang is a region full of gang stashes." },
      { type: "tip", text: "**Go for:** cars and cash. **Watch out for:** anyone in a leather vest." },

      { type: "h2", text: "Mount Kalaga National Park" },
      { type: "p", text: "The far north is prime hunting, fishing and off-road country. According to Rockstar, the backwoods are home to \"hillbilly mystics and paranoid radicals, far from the prying eyes of the government.\"" },
      { type: "p", text: "One official screenshot shows deer drinking at a creek, all very peaceful, until you spot what's creeping in at the front of the frame: a Florida panther, Florida's state animal. Up north, you aren't always the one doing the hunting. Rockstar says animals are rated rare, discoverable or legendary, and Nelson says you can study them as a collection, like in Red Dead Redemption 2." },
      { type: "h3", text: "Where to look for the monkeys" },
      { type: "p", text: "Rockstar told Game Informer it added Florida's invasive species to Leonida: green iguanas, cane toads, and all the way up to rhesus macaques. Yes, monkeys. In real life, Florida's wild rhesus macaques live around Silver Springs near Ocala, in the north of the state. In Leonida, that lines up with the area around Mount Kalaga. So if I were hunting for monkeys, this is where I'd start. To be clear, that's my theory, not Rockstar's." },
      { type: "tip", text: "**Go for:** hunting and trails. **Watch out for:** going in unarmed. Don't." },

      { type: "h2", text: "Getting around" },
      { type: "ul", items: [
        "**Waypoints without pausing:** there's a 3D map, but Rockstar wants you looking at the game. Hold down on the D-pad to drop a waypoint.",
        "**RydeMe** is basically Uber. Nelson called it a good way to fast travel, and you can chat with whoever's riding along.",
        "**Buses and trains** run on real schedules. Garbut once spent a whole day just riding the train.",
        "**Scooter Bros** is an app that delivers your own car to you.",
        "**Three garage spots** to start. You can buy more garages, but once they're full something has to go, and a stolen car you didn't store is gone the next time you load the game. Sell before you keep.",
      ] },

      { type: "h2", text: "Staying alive: money, wanted levels and heat" },
      { type: "p", text: "**Money:** you have a bank account, and the cash in your pocket can be lost if you get wasted or busted. Bank it." },
      { type: "p", text: "**Wanted levels:** you only get a wanted level if someone actually sees you commit a crime, and the stars climb with how bad it was. At two stars you can still slip away: mask off, gun away, swap into an older car. At three, forget the car. Get off the street and lose them on foot." },
      { type: "p", text: "**Heat:** on top of the stars there's heat. Steal a car and the owner might call it in. Now the cops know your face, your clothes and your car, just not exactly where you are. They search an area, and the heat stays on you while you're inside it. To shake it, leave the search area, change clothes or get a fresh paint job. Don't use the same spray shop twice in a row, because there's a cooldown." },
      { type: "p", text: "**Trackers:** pricier cars can have GPS trackers, and an app tells you how fast you need to drive to lose them. Two places are off-limits for car theft: the area around your hideout, and the strip club your friends run. As Nelson put it, it \"wouldn't be good for business.\"" },

      { type: "h2", text: "Gangs and stashes" },
      { type: "p", text: "My favorite detail in GTA 6 so far: Nelson told Famitsu you can scope out gang hideouts, sneak in and walk out with their cash or drugs. The map itself shows how much cash and how many drugs are sitting at each hideout. The drugs go to a fence." },
      { type: "p", text: "Officially we know of two gangs so far: the bikers in Ambrosia and the PTT Youngins in Southside Vice City. There's no full list yet, and no actual numbers. It's not just a side activity, either. Nelson said missions alone won't pay for the story. Stashes, store jobs and stolen cars for a fence called Randy are where the money for your next chapter comes from." },

      { type: "h2", text: "Weather" },
      { type: "p", text: "Hurricanes and tropical storms are confirmed, with heavy clouds, strong winds and a lot of rain. Weather changes across the state, so it can be sunny in Ambrosia while a storm hammers the Keys. Puddles stick around after rain, rainbows come out after a shower, and the wind ripples the water and bends the swamp grass." },

      { type: "h2", text: "My first-night plan" },
      { type: "ol", items: [
        "**Drive.** The map only fills in where you've been, so take the long road out of the Keys and let the map fill in behind you.",
        "**Bank your cash** the moment you have it. Cash in your pocket can be lost if you get wasted or busted.",
        "**Learn your no-theft zones:** the area around your hideout and your friends' club. Don't plan a getaway that needs a stolen car there.",
        "**Know your escape route:** before any job, find the nearest spray shop and clothes store. That's your plan for shaking heat.",
        "**Travel smart:** use the D-pad waypoint, and let RydeMe handle the long trips.",
        "**Mind the garage:** you only have three spots, so sell before you keep.",
        "**Respect the wild:** stay out of the water in Grassrivers, and never walk into Mount Kalaga without a rifle.",
      ] },
      { type: "p", text: "Gators in the south, money in the city, bikers in the middle, panthers up north, and a map that tells you exactly where the money's hidden. Where are you driving first?" },
    ],
    videos: [
      { title: "GTA 6: Full Map Guide", url: "https://www.youtube.com/watch?v=TOySz83aaV8", length: "13:08" },
    ],
    sources: [
      { label: "Rockstar Games: official site, trailers and screenshots", url: "https://www.rockstargames.com/VI" },
      { label: "Game Informer GTA VI cover story (Aaron Garbut)" },
      { label: "Edge preview (Rob Nelson)" },
      { label: "IGN and Famitsu interviews with Rob Nelson" },
      { label: "State of Leonida community fan map", url: "https://map.stateofleonida.net" },
    ],
    related: [
      { href: "/map", label: "Map: Vice City and the state of Leonida" },
      { href: "/how-to", label: "GTA 6 how-to guides" },
      { href: "/characters", label: "Lucia, Jason and the supporting cast" },
    ],
  },

  {
    slug: "gta-6-final-reveal-39-screenshots",
    image: mediaKey("vi/vice_city_09.webp"),
    imageAlt: "A blue sedan and dirt bikes under a mural-painted overpass in Vice City",
    title: "GTA 6: The Final Reveal, Every New Screenshot Broken Down",
    seoTitle: "GTA 6 Launch Gallery: 39 Screenshots",
    summary:
      "Rockstar dropped 39 new GTA 6 screenshots two weeks before launch. A possible Kodak Black cameo, the M7 gang, a Fleeca bank job, Rocco the dog and more.",
    category: "analysis",
    date: "2026-11-06",
    dateLabel: "November 6, 2026",
    tags: ["screenshots", "Launch Gallery", "M7", "Fleeca", "Rocco"],
    keyPoints: [
      "Rockstar's Launch Gallery added 39 new GTA VI screenshots on November 5, 2026.",
      "Jason and Lucia rob a regular Fleeca bank branch, a first for the marketing.",
      "A new street gang appears to be called the M7, based on hand tattoos.",
      "A man in the Jack of Hearts nightclub looks like Kodak Black. Rockstar hasn't confirmed it.",
      "Drawbridges in Vice City raise for boats in the open world and hold up traffic.",
    ],
    body: [
      { type: "p", text: "Two weeks before launch, Rockstar dropped 39 new GTA 6 screenshots in its Launch Gallery. It may be the last big look before November 19. Here's what's in them. (For pre-load and install details, see our [platforms guide](/platforms).)" },
      { type: "h2", text: "The heist" },
      { type: "p", text: "Jason and Lucia make a getaway on dirt bikes, straight through a building, with serious GTA 5 heist energy. Behind them rides a third person in a pink helmet with long silver hair. We don't know who that is yet. Jason also appears to be holding a Tec-9, a weapon we hadn't seen in the marketing until now." },
      { type: "h2", text: "The Rusty Anchor" },
      { type: "p", text: "This is the best look yet at the bar in the Keys near Jason's place, and it feels alive: people dancing, a couple of guys shooting pool, a Yorkie with a pink bow under a table, and a pet lizard in a Hawaiian shirt on top of one. That's the most Florida thing in the whole drop." },
      { type: "h2", text: "A possible Kodak Black cameo" },
      { type: "p", text: "Inside the Jack of Hearts nightclub sits a man who looks a lot like Kodak Black, with the same haircut and face tattoos. Rockstar hasn't confirmed it. If it is him, it fits, since he's hinted at being in the game before." },
      { type: "h2", text: "The M7" },
      { type: "p", text: "A brand new street gang. One woman has an M and a 7 tattooed on her hands, so they look to be called the M7. The man in the middle has his whole face covered in tattoos." },
      { type: "h2", text: "Street robbery, mansion raid and the bank job" },
      { type: "ul", items: [
        "**Street robbery:** Lucia hangs out of a convertible, firing a rifle during a daylight armored-truck job, with masked bikers and a wall of police cars. It's a clear nod to the movie *Heat*.",
        "**Mansion raid:** police raid a waterfront mansion at night while a yacht pulls away with a police boat on its tail. It's the same mansion we saw in daylight in Trailer 2.",
        "**The bank job:** Jason and Lucia hold up a local **Fleeca** branch. It's the first time the marketing has shown them robbing a regular bank, rather than gas stations, jewelry stores or story-mission vaults.",
      ] },
      { type: "h2", text: "Meet Rocco" },
      { type: "p", text: "Jason in full tactical gear, mid-firefight, with backup: a dog in a stars-and-stripes bandana with his name on it, Rocco." },
      { type: "h2", text: "New characters and the gas station" },
      { type: "p", text: "Two never-before-seen characters look like they're part of a cartel, a side of Leonida Rockstar has kept quiet about. My favorite shot is Jason filling up his car with blood on his arm and bullet holes in the windshield while the cops pull up behind him. It suggests the police might come over and ask questions even after you've escaped." },
      { type: "h2", text: "Vice City at night and the detail shots" },
      { type: "p", text: "The drawbridges actually raise to let boats through in the open world, and they hold up traffic. Picture hitting one mid-chase. The details are ridiculous too: a gang member getting his hair braided in front of a shelf of parody DVDs with a solid gold Mac-10 in his lap, and a pit bull in a gold spiked collar." },
      { type: "h2", text: "Bikers, muggings and the wild side" },
      { type: "p", text: "There's a standoff with a biker gang, and Jason squaring up against three men in a parking lot, one holding a knife. If that's a random encounter, it would be like the muggings in Red Dead Redemption 2. Out in Grassrivers, reptile hunters sit around a campfire under hanging snakeskins, and gators' eyes glow red in the dark like they do in real life. Down in the Keys there's more scuba diving, with a lionfish right in front of the camera." },
      { type: "h2", text: "Crowds, and Jason and Lucia" },
      { type: "p", text: "A resort pool packed with people, a marina full of yachts, a car meet with someone taking selfies on a wrapped muscle car. The final shots show Lucia aiming a pistol with the city behind her, raindrops on the glass at night, visible sweat while they dance, the two of them on the car looking at the skyline, and Jason working out at the gym, which is a real side activity." },
      { type: "p", text: "Which screenshot hyped you up most? And is that really Kodak Black?" },
    ],
    videos: [
      { title: "GTA6 Final Reveal!", url: "https://www.youtube.com/watch?v=xOEoAn_VWqU", length: "8:23" },
    ],
    sources: [
      { label: "Rockstar Games, GTA VI Launch Gallery (released November 5, 2026)", url: "https://www.rockstargames.com/VI" },
      { label: "RockstarINTEL (gallery round-up)" },
    ],
    related: [
      { href: "/characters", label: "Characters: Lucia, Jason and the cast" },
      { href: "/trailers", label: "Every official GTA 6 trailer" },
      { href: "/vehicles", label: "Vehicles seen so far" },
    ],
  },

  {
    slug: "gta-6-preview-gameplay-details",
    image: mediaKey("vi/leonida_keys_02.webp"),
    imageAlt: "A woman on a mobility scooter, a cyclist and an iguana on a busy roadside in the Leonida Keys",
    title: "What GTA 6's Previews Revealed: Car Trackers, POACH and a Slower Sun",
    seoTitle: "GTA 6 Previews: Car Trackers and POACH",
    summary:
      "Car trackers that call the cops, a wildlife agency watching your hunts, longer days and no more shotguns from thin air. The biggest gameplay details from GTA 6's previews.",
    category: "guides",
    date: "2026-11-16",
    dateLabel: "November 16, 2026",
    tags: ["car theft", "trackers", "WAINK", "hunting", "POACH", "day-night cycle", "weapons"],
    keyPoints: [
      "Expensive cars need tools to break into, and some carry trackers that send your location to the police.",
      "The WAINK app lists the cars fences want and whether each has a tracker. Fences usually have a signal jammer.",
      "Leonida has more than 170 animal species, ranked Rare, Discoverable and Legendary.",
      "A wildlife agency, POACH (Protection of Animals and Controlled Hunting), patrols the swamp.",
      "Rockstar slowed the day-night cycle, and you now carry two concealed handguns plus up to two long guns.",
    ],
    body: [
      { type: "p", text: "The last wave of GTA 6 previews changed how I'm planning to play. Rob Nelson, co-studio head at Rockstar North, played a 90-minute demo for Edge magazine, Game Informer ran its cover story, and a handful of details came out that will catch people out on launch night. Here are the three that matter most: stealing cars, hunting, and how the world itself moves." },

      { type: "h2", text: "Never steal an expensive car until you know what's hiding inside it" },
      { type: "h3", text: "Expensive cars are harder to steal" },
      { type: "p", text: "Fancier cars have better security, and Rockstar says you need certain tools just to get in. You can no longer hotwire anything you walk up to." },
      { type: "h3", text: "The real problem: trackers" },
      { type: "p", text: "Some of these cars have a tracker installed, and it broadcasts your location straight to the police. That dream car you just took? The cops can follow it. Carjacking someone on the street has its own risks too: the driver might be armed, and the owner might report the theft." },
      { type: "h3", text: "WAINK, fences and the jammer" },
      { type: "p", text: "There's an in-game app called **WAINK** that lists the cars fences want, along with each model's security, including whether it has a tracker. Fences usually have a signal jammer at the drop-off, which cuts the tracker. You still have to get there first." },
      { type: "h3", text: "Every crash costs you" },
      { type: "p", text: "The car's condition affects the payout, so every scrape and crash on the way to the fence is money lost." },
      { type: "tip", text: "**The play:** check the app before you pick a car, then drive clean to the fence." },

      { type: "h2", text: "Never hunt an alligator until you know who's watching" },
      { type: "h3", text: "170+ species" },
      { type: "p", text: "Game Informer's cover story says Leonida has more than 170 animal species: over 60 kinds of birds, more than 30 land mammals, plus fish and reptiles. Some of them are ranked **Rare**, **Discoverable** and **Legendary**. You can track them down, but Rockstar is keeping the full list secret." },
      { type: "h3", text: "Gators aren't a secret" },
      { type: "p", text: "Rockstar's own Grassrivers screenshot shows hunters on an airboat, rifle up, with a gator right beneath them. So hunting is clearly part of life in the swamp." },
      { type: "h3", text: "Meet POACH" },
      { type: "p", text: "Leonida has a whole agency just for wildlife: **POACH**, the Protection of Animals and Controlled Hunting. In the very first trailer, one of their officers drags a gator out of a backyard pool. That clip was posted in-game by the @OfficialPOACH account. They've got trucks in the swamp too." },
      { type: "tip", text: "**The play:** check who's around before you pull the trigger." },

      { type: "h2", text: "GTA 6 is so detailed Rockstar had to slow down the sun" },
      { type: "h3", text: "Longer days" },
      { type: "p", text: "Nelson told Edge the team started with GTA 5's day and night timings, and everything felt way too fast. So sunsets now hang around longer, and nights actually last." },
      { type: "h3", text: "Narrower roads, more buildings" },
      { type: "p", text: "Art director Aaron Garbut says Leonida's roads are significantly narrower than GTA 5's. That sounds simple, but it meant the team had to build a lot more buildings to fill the city." },
      { type: "h3", text: "No more guns from thin air" },
      { type: "p", text: "In GTA 5, you could pull a shotgun out of nowhere and nobody cared. Nelson says that doesn't work at this level of detail. Now you carry two concealed handguns and up to two long guns, and people notice which one is out. A rifle on your back is mostly fine. In your hands, people start running, and some of them fight back." },

      { type: "h2", text: "What it adds up to" },
      { type: "p", text: "All three changes push the same way: the world notices what you do. A car can report you, a wildlife officer can catch you, and a stranger can see the rifle in your hands. It fits everything else we know about wanted levels and heat, which I cover region by region in the [GTA 6 map guide](/blog/gta-6-map-guide-leonida)." },
    ],
    videos: [
      { title: "Don't Hunt an Alligator in GTA 6 Until You Know This!", url: "https://www.youtube.com/watch?v=SKEUFR4tbQk", length: "Short" },
      { title: "Never Steal an Expensive Car in GTA 6", length: "Short" },
      { title: "GTA 6 Is So Detailed Rockstar Had to Slow Down the Sun", length: "Short" },
    ],
    sources: [
      { label: "Edge, November issue cover feature by Simon Parkin (90-minute demo played by Rob Nelson)" },
      { label: "VGTimes: Edge preview breakdown", url: "https://vgtimes.com/articles/172804-gta-6-edge-preview-breakdown.html" },
      { label: "GTABoom: Edge preview gameplay details", url: "https://gtaboom.com/gta-6-edge-preview-new-gameplay-details-5848" },
      { label: "GamesRadar+: no more magic hotwiring", url: "https://www.gamesradar.com/games/grand-theft-auto/rockstar-says-gta-6-wont-let-you-magically-hotwire-every-car-you-acquire-certain-tools-to-get-into-them/" },
      { label: "Game Informer GTA VI cover story (September 2026), via Dexerto, Exputer and GamingBolt" },
      { label: "Kotaku and GamingBolt (day-night cycle); MP1st and IBTimes UK (Aaron Garbut); TweakTown (NPC reactions)" },
      { label: "Rockstar Games: Grassrivers screenshot and Trailer 1", url: "https://www.rockstargames.com/VI" },
    ],
    related: [
      { href: "/vehicles", label: "GTA 6 vehicles" },
      { href: "/map", label: "Map" },
      { href: "/how-to", label: "GTA 6 how-to guides" },
    ],
  },

  {
    slug: "miami-vice-city-gta-6-marketing",
    image: mediaKey("news/k4ak9okk485712-81e58e08.webp"),
    imageAlt: "The Vice City skyline across the bay, with boats and a beach in the foreground",
    title: "Miami Is Turning Into Vice City Before GTA 6 Launches",
    seoTitle: "GTA 6: Miami Is Turning Into Vice City",
    summary:
      "A giant \"Welcome to Vice City\" sign on the Heat's arena, paid GTA 6 banners downtown, Burger Shot in the Kaseya Center, and a sheriff who wants none of it.",
    category: "analysis",
    date: "2026-11-07",
    dateLabel: "November 7, 2026",
    tags: ["Miami", "Vice City", "Kaseya Center", "marketing", "Burger Shot"],
    keyPoints: [
      "Huge pink \"Welcome to Vice City\" letters went on the roof of the Kaseya Center in September, visible from planes landing at Miami International.",
      "Miami commissioners let Rockstar pay for permits for bigger banners in a small part of downtown, up for 56 days and down by December 31.",
      "Burger Shot and Cluckin' Bell opened inside the Kaseya Center.",
      "Miami-Dade Sheriff Rosie Cordero-Stutz pushed back: \"Miami-Dade County is not Vice City.\"",
    ],
    body: [
      { type: "p", text: "Vice City has always been Rockstar's version of Miami. Right before launch, Rockstar started turning the real Miami into Vice City." },
      { type: "h2", text: "The sign" },
      { type: "p", text: "In September, crews put huge pink letters on the roof of the Kaseya Center, home of the Miami Heat, reading \"Welcome to Vice City\" in the game's pink script. It's built to be seen from the air, so passengers flying into Miami International get a bird's-eye view just before landing." },
      { type: "h2", text: "The banners" },
      { type: "p", text: "Miami's city commissioners voted to let Rockstar pay for permits to hang bigger GTA 6 banners, with strict rules. They're allowed only in a small part of downtown, between NE 5th Street, the Miami River and Biscayne Bay. They can stay up for 56 days in a row and must come down by December 31. Commissioner Christine King said the banners won't show anything graphic, and that the permit money will help fund a trail in Overtown." },
      { type: "h2", text: "Burger Shot is real" },
      { type: "p", text: "Burger Shot and Cluckin' Bell opened inside the Kaseya Center, with staff in full Burger Shot uniforms, GTA packaging and a reported $28.50 combo. On November 18, the Heat play the Bucks as Vice City." },
      { type: "h2", text: "The pushback" },
      { type: "p", text: "Not everyone is on board. Miami-Dade Sheriff Rosie Cordero-Stutz pushed back on a bigger county promotion with one line: \"Miami-Dade County is not Vice City.\" Miami Beach and county law enforcement also turned down promotional deals. You can see why. Miami has spent decades shaking off the image it got from *Miami Vice*." },
      { type: "h2", text: "The creator rush" },
      { type: "p", text: "Content creators are flocking to Miami to film real spots from the trailers side by side with the game. Whether the city likes it or not, Miami is already the unofficial home of GTA 6. Rockstar is leaning in too, with an official launch festival in Wynwood." },
      { type: "p", text: "Is it a cheap gimmick, or the best marketing Rockstar has ever done? Would you go see the sign in person?" },
    ],
    videos: [
      { title: "Miami Is Turning Into Vice City (long-form)" },
      { title: "Miami Put a Giant 'Welcome to Vice City' Sign on the Heat's Arena", length: "Short" },
    ],
    sources: [
      { label: "CBS Miami: Kaseya Center \"Welcome to Vice City\" marketing", url: "https://www.cbsnews.com/miami/news/gta-6-miami-kaseya-center-welcome-to-vice-city-marketing/" },
      { label: "NBC Miami: commissioners approve GTA 6 banner rules", url: "https://www.nbcmiami.com/news/local/miami-commissioners-approve-gta-6-marketing-proposal-ahead-of-games-release/3859974/" },
      { label: "NBC Miami: Miami-Dade sheriff urges county against promotion", url: "https://www.nbcmiami.com/news/local/game-over-miami-dade-sheriff-urges-county-against-proposed-gta-6-promotion/3854307/" },
      { label: "Tubefilter: Rockstar's pre-release hype in Miami", url: "https://www.tubefilter.com/2026/10/21/grand-theft-auto-vi-pre-release-rockstar-hype-miami/" },
      { label: "Insider Gaming, Dexerto and the Miami HEAT (Burger Shot)" },
    ],
    related: [
      { href: "/map", label: "Vice City and the state of Leonida" },
      { href: "/release-date", label: "GTA 6 release date" },
      { href: "/community", label: "Community debates" },
    ],
  },

  {
    slug: "gta-6-preload-storage-editions",
    title: "GTA 6 Launch Prep: 212 GB, Which Edition to Buy, and the Pre-Order Numbers",
    seoTitle: "GTA 6 Is 212 GB: Pre-Load and Editions",
    summary:
      "GTA 6 is 212 GB. How much space to clear, what the $20 jump from Standard to Ultimate gets you, and the estimated $594 million in digital pre-orders.",
    category: "launch",
    date: "2026-11-07",
    dateLabel: "November 7, 2026",
    updated: "2026-11-17",
    updatedLabel: "November 17, 2026",
    tags: ["pre-load", "file size", "storage", "Ultimate Edition", "pre-order", "price"],
    keyPoints: [
      "GTA 6 is 212 GB. Digital pre-load opened on Tuesday, November 10, 2026.",
      "Aim for around 250 GB free so the console has room to install.",
      "Physical copies come with a download code instead of a disc, so boxed buyers need the space too.",
      "Standard Edition is $79.99. Ultimate Edition is $99.99 and adds vehicles, weapons, outfits and a PTT Youngins raid.",
      "Sensor Tower estimates $594 million in digital pre-orders, about 74% on PS5. These are estimates, not official figures.",
    ],
    body: [
      { type: "p", text: "Three things everyone asked me in the last weeks before launch: will it fit, which edition should I buy, and is everyone else as hyped as I am? Here are the answers in one place." },

      { type: "h2", text: "GTA 6 is 212 GB: clear the space" },
      { type: "p", text: "GTA 6 is officially **212 GB**, and digital pre-load opened on **Tuesday, November 10**. That's more than half an Xbox Series S, and a big chunk of a standard PS5." },
      { type: "p", text: "If you haven't started yet, here's the plan:" },
      { type: "ol", items: [
        "Go into your storage settings and delete the games you haven't touched in months.",
        "Aim for around **250 GB free**. A good rule is to leave extra room, because your console needs some while it installs.",
        "Hit download and forget about it.",
      ] },
      { type: "p", text: "Physical copies come with a download code instead of a disc, so boxed buyers need the space too. Do this and you'll be playing on launch night while everyone else stares at a progress bar. Pre-load timing and per-platform performance are covered in our [platforms guide](/platforms)." },

      { type: "h2", text: "Standard or Ultimate? Which edition to buy" },
      { type: "ul", items: [
        "**Standard Edition, $79.99:** the game.",
        "**Ultimate Edition, $99.99:** adds extra vehicles, weapons and Vice City Style outfits. It also lets you raid the PTT Youngins' spot in Southside Vice City.",
        "**Pre-order bonus:** every pre-order before November 20 gets the Vintage Vice City Pack.",
      ] },
      { type: "p", text: "My take: if the extra $20 doesn't matter to you, the Ultimate Edition's PTT Youngins raid is the one piece of extra *content* rather than extra gear. If you only care about the story, Standard is the full game. The complete side-by-side is on our [Editions & Price page](/editions)." },

      { type: "h2", text: "Pre-orders hit an estimated $594 million" },
      { type: "p", text: "GTA VI pulled in an estimated **$594 million** in digital pre-orders before it was even out, and PS5 accounts for about **74%** of them. These are Sensor Tower estimates, not official figures from Rockstar or Take-Two, so treat them as a sense of scale rather than a sales number." },
      { type: "p", text: "GTA VI launches November 19 on PS5 and Xbox Series X|S. Which edition did you get?" },
    ],
    videos: [
      { title: "GTA 6 Is 212 GB: Do This Before Pre-Load Opens", length: "Short" },
      { title: "Standard or Ultimate? (Instagram carousel)", url: "https://www.instagram.com/avrggmr" },
    ],
    sources: [
      { label: "Kotaku: pre-load times, install size and global release times", url: "https://kotaku.com/gta-6-pre-load-times-install-size-and-global-release-times-confirmed-2000752787" },
      { label: "GameSpot and VGC (download code in the box, no disc)" },
      { label: "Rockstar Games: editions and pre-order bonus", url: "https://www.rockstargames.com/VI" },
      { label: "Forbes (Ultimate Edition breakdown)" },
      { label: "Sensor Tower estimates, via TweakTown" },
    ],
    related: [
      { href: "/editions", label: "Editions & Price" },
      { href: "/platforms", label: "Platforms and performance" },
      { href: "/release-date", label: "Release date and pre-load" },
    ],
  },

  {
    slug: "gta-6-setup-and-merch",
    image: mediaKey("news/759875393o5253-999a13ef.webp"),
    imageAlt: "The GTA VI collection from the Rockstar Store: T-shirts, caps, tote bags and stickers",
    title: "The GTA 6 Setup and Merch: $485 Budget, $2,870 Ultimate, and a $400 Box With No Game",
    seoTitle: "GTA 6 Setup and Merch: $485 vs $2,870",
    summary:
      "Two ways to play GTA 6, from a $485 used Xbox Series S setup to a $2,870 PS5 Pro and 65-inch OLED, plus Rockstar's official merch and its $400 collector's box.",
    category: "launch",
    date: "2026-10-26",
    dateLabel: "October 26, 2026",
    tags: ["setup", "budget", "PS5 Pro", "Xbox Series S", "OLED", "merch", "Macca the Gator"],
    keyPoints: [
      "A budget GTA 6 setup comes to about $485 with a used Xbox Series S and a $100 monitor.",
      "An ultimate setup comes to about $2,870 with a PS5 Pro, a 65-inch LG OLED and a DualSense Edge.",
      "Rockstar's official merch includes tees, the Goodtime State line with Macca the Gator, and a Vice City money clip.",
      "The $400 Goodtime State collector's box does not include the game.",
    ],
    body: [
      { type: "p", text: "You've got the game sorted. Now, what are you playing it on, and what are you wearing while you do? Prices are approximate as of late October 2026 and vary by store." },

      { type: "h2", text: "The budget setup: about $485" },
      { type: "table", head: ["Item", "Price"], rows: [
        ["GTA 6 (Standard)", "$80"],
        ["Used Xbox Series S", "~$300"],
        ["LG UltraGear monitor", "~$100"],
        ["Snacks and drinks", "~$5"],
        ["**Total**", "**~$485**"],
      ] },
      { type: "p", text: "Remember the [212 GB install](/platforms): on a Series S that's more than half the drive, so plan on clearing almost everything else off it." },

      { type: "h2", text: "The ultimate setup: about $2,870" },
      { type: "table", head: ["Item", "Price"], rows: [
        ["GTA 6 Ultimate Edition", "$100"],
        ["PS5 Pro", "$900"],
        ["65-inch LG OLED TV", "~$1,500"],
        ["DualSense Edge controller", "$200"],
        ["Pulse Elite headset", "$150"],
        ["Fancy snacks", "~$20"],
        ["**Total**", "**~$2,870**"],
      ] },
      { type: "p", text: "Is the ultimate setup worth it? Honestly... yeah. Vice City deserves those colors. If you're weighing a PS5 Pro, our [platforms guide](/platforms) covers what Rockstar has said about Pro-specific features." },

      { type: "h2", text: "The official merch is here" },
      { type: "p", text: "Rockstar dropped the official GTA 6 merch, and it's the most Vice City thing yet." },
      { type: "ul", items: [
        "**Heavyweight tees** in black, blue and pink, with the VI logo or the classic Rockstar logo, for about $30 each.",
        "**The Goodtime State line** starring Macca the Gator, the gator from Leonida's hit TV show, in sunglasses with a cocktail, with matching caps, canvas totes and a chrome keychain.",
        "**A Vice City money clip,** for all the money you won't have left after buying this stuff.",
        "**A Zippo lighter,** very on brand.",
        "**The Goodtime State collector's box: $400.** It doesn't include the game.",
      ] },
      { type: "p", text: "The drip is ready. Now we just need November 19." },
    ],
    videos: [
      { title: "The GTA 6 budget setup", url: "https://www.youtube.com/watch?v=MxH27uY879I", length: "Short" },
      { title: "The GTA 6 ultimate setup", url: "https://www.youtube.com/watch?v=_GePFwZKzKQ", length: "Short" },
      { title: "The GTA 6 merch is here", url: "https://www.youtube.com/watch?v=6F0yjdFF8XA", length: "Short" },
    ],
    sources: [
      { label: "Rockstar Store (official merch)", url: "https://store.rockstargames.com" },
      { label: "Retail prices checked late October 2026; they vary by store" },
    ],
    related: [
      { href: "/platforms", label: "Platforms and performance" },
      { href: "/editions", label: "Editions & Price" },
    ],
  },

  {
    slug: "gta-6-launch-week-countdown",
    title: "GTA 6 Launch Week: The 11-Day Countdown, the Memes and the Launch-Eve Checklist",
    seoTitle: "GTA 6 Launch Week Countdown and Checklist",
    summary:
      "A daily GTA 6 countdown cut from all three trailers, why launch day falls on International Men's Day, the memes that are way too real, and a checklist for November 18.",
    category: "launch",
    date: "2026-11-08",
    dateLabel: "November 8, 2026",
    tags: ["countdown", "trailers", "launch", "memes", "November 19"],
    keyPoints: [
      "GTA VI launches November 19, 2026 on PS5 and Xbox Series X|S.",
      "The countdown series runs from 11 days out to launch day, each episode cut from the three official trailers.",
      "November 19 is also International Men's Day.",
    ],
    body: [
      { type: "p", text: "Thirteen years of waiting comes down to a few days. Here's everything I made for the final stretch, in one place." },

      { type: "h2", text: "The countdown: 11 days, 11 trailer cuts" },
      { type: "p", text: "A daily countdown to GTA VI's November 19 launch on PS5 and Xbox Series X|S. Each day is cut from the action in all three official trailers, with its own theme:" },
      { type: "table", head: ["Days left", "Theme", "Video"], rows: [
        ["11", "The Countdown Starts Now", ""],
        ["10", "The Heists", ""],
        ["9", "Air and Water", ""],
        ["8", "Wheels", "Coming soon"],
        ["7", "One Week Left", "Coming soon"],
        ["6", "Outlaws", "Coming soon"],
        ["5", "Vice City Summer", "Coming soon"],
        ["4", "Night Moves", ""],
        ["3", "Full Send", ""],
        ["2", "Jason and Lucia", ""],
        ["1", "GTA 6 Is Out Tomorrow", "Coming soon"],
        ["0", "GTA 6 Is OUT NOW", "Coming soon"],
      ] },
      { type: "p", text: "Want the source material? All three official trailers are on our [trailers page](/trailers)." },

      { type: "h2", text: "GTA 6 drops on International Men's Day. Coincidence?" },
      { type: "p", text: "GTA 6 launches on **November 19**, and that's also **International Men's Day**. I don't think that's a coincidence. It's the one day of the year that's all about the boys, and Rockstar is handing us Vice City. That's the best gift we could have asked for. (For the record, Rockstar has never said the date was chosen for that reason. The full date history is on our [release date page](/release-date).)" },

      { type: "h2", text: "The memes that are way too real" },
      { type: "p", text: "With weeks to go, we were all going through it:" },
      { type: "ul", items: [
        "Realizing GTA 6 drops in three weeks and you still don't own a PS5.",
        "Calling in \"sick\" because GTA 6 drops on a Thursday.",
        "Cruising through Vice City... then your alarm goes off, and it's still October.",
        "PC players on November 19.",
        "Congratulating yourself for surviving 13 years of waiting.",
        "You and the boys walking into Vice City on launch day.",
      ] },
      { type: "p", text: "Which one is you?" },

      { type: "h2", text: "The day before GTA 6: a launch-eve checklist" },
      { type: "p", text: "GTA 6 drops on November 19, which makes the day before the most important day of your life. The checklist:" },
      { type: "ol", items: [
        "**Stock up on snacks.** You're not leaving the couch for a while.",
        "**Clear your homework and work.** Get it all out of the way.",
        "**Say goodbye to your friends.** They won't be seeing you for a bit.",
        "**Order your favorite food** and treat yourself.",
        "**Take one final lap around the GTA 5 map,** for old times' sake.",
        "**At launch, start GTA 6.** Then follow my [first-night plan](/blog/gta-6-map-guide-leonida#my-first-night-plan).",
      ] },
      { type: "p", text: "See you in Vice City." },
    ],
    videos: [
      { title: "GTA 6 Drops on International Men's Day", url: "https://www.youtube.com/watch?v=a7JGQg_h-cw", length: "Short" },
      { title: "GTA 6 memes that are way too real", url: "https://www.youtube.com/watch?v=pG4VV-98K1A", length: "Short" },
      { title: "The day before GTA 6", length: "Short" },
    ],
    sources: [
      { label: "Footage: Rockstar Games, Grand Theft Auto VI Trailer 1, Trailer 2 and Launch Trailer", url: "https://www.rockstargames.com/VI" },
      { label: "Countdown music from NoCopyrightSounds: Elektronomia - Sky High; Syn Cole - Feel Good; Lost Sky - Dreams pt. II (feat. Sara Skinner); Cartoon & Jéja - On & On (feat. Daniel Levi)" },
    ],
    related: [
      { href: "/release-date", label: "GTA 6 release date" },
      { href: "/trailers", label: "Every official trailer" },
      { href: "/faq", label: "GTA 6 FAQ" },
    ],
  },
];

export const blogPosts: BlogPost[] = allBlogPosts.filter((p) => !(p.slug in retiredBlog));

/** Newest first. */
export const sortedBlogPosts = [...blogPosts].sort((a, b) =>
  b.date.localeCompare(a.date),
);

/** Stable anchor id for a heading. */
export function headingId(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/** Plain-text paragraphs of a post, for reading-time estimates. */
export function blogPlainText(post: BlogPost): string[] {
  return post.body.flatMap((b) => {
    switch (b.type) {
      case "ul":
      case "ol":
        return b.items;
      case "table":
        return b.rows.map((r) => r.join(" "));
      default:
        return [b.text];
    }
  });
}
