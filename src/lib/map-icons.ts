/** Material Symbols stand in for categories that have no game blip artwork. */
export const MATERIAL_ALIAS: Record<string, string> = {
  "crossed-pistols": "target",
  "kevlar-vest": "shield",
};

export const GROUP_ICON: Record<string, string> = {
  properties: "home",
  robberies: "payments",
  activities: "sports_esports",
  collectibles: "stars",
  "collectible-cards": "style",
  vehicles: "directions_car",
  weapons: "target",
  style: "checkroom",
  "food-drink": "restaurant",
  "local-places": "location_on",
};

export const isBlip = (icon: string) => icon.startsWith("game-blip-");
export const materialName = (icon: string) => MATERIAL_ALIAS[icon] ?? icon;
