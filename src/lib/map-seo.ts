import mapData from "../../public/data/map.json";

type Cat = { id: string; name: string; group: string; color: string; icon: string };
type Mk = { n: string; c: string };
const data = mapData as unknown as {
  groups: { id: string; name: string; color: string }[];
  categories: Cat[];
  markers: Mk[];
};

export type MapCategory = {
  id: string;
  name: string;
  count: number;
  /** Distinct place names, capped; `more` is how many were left out. */
  names: string[];
  more: number;
  icon: string;
  color: string;
  /** Deep link that opens the map filtered to this category. */
  href: string;
};
export type MapGroup = { id: string; name: string; color: string; categories: MapCategory[] };

const NAME_CAP = 24;

const byCat = new Map<string, string[]>();
for (const m of data.markers) {
  const list = byCat.get(m.c) ?? [];
  list.push(m.n);
  byCat.set(m.c, list);
}

export const mapGroups: MapGroup[] = data.groups
  .map((g) => ({
    id: g.id,
    name: g.name,
    color: g.color,
    categories: data.categories
      .filter((c) => c.group === g.id && byCat.has(c.id))
      .map((c) => {
        const all = byCat.get(c.id)!;
        const distinct = [...new Set(all)].filter((n) => n.trim().length > 0);
        return {
          id: c.id,
          name: c.name,
          count: all.length,
          names: distinct.slice(0, NAME_CAP),
          more: Math.max(0, distinct.length - NAME_CAP),
          icon: c.icon,
          color: c.color,
          href: `/map?category=${encodeURIComponent(c.id)}`,
        };
      }),
  }))
  .filter((g) => g.categories.length > 0);

export const mapTotals = {
  markers: data.markers.length,
  categories: data.categories.filter((c) => byCat.has(c.id)).length,
};

/** Plain-language answer used in the page and in FAQ structured data. */
export function whereAnswer(c: MapCategory): string {
  const eg = c.names.slice(0, 4).join(", ");
  const lead = `Our GTA 6 map plots ${c.count} ${c.name.toLowerCase()}.`;
  const use = ` Open the map, tick only "${c.name}" in the filters and every location appears as a pin; zoom in to split the clusters into single spots.`;
  return eg && new Set(c.names).size > 1 ? `${lead} Spots include ${eg}.${use}` : `${lead}${use}`;
}

/** Material Symbol glyphs needed anywhere on the map page (names unsorted). */
export const mapMaterialIcons: string[] = [
  ...new Set(
    data.categories
      .filter((c) => !c.icon.startsWith("game-blip-"))
      .map((c) => ({ "crossed-pistols": "target", "kevlar-vest": "shield" } as Record<string, string>)[c.icon] ?? c.icon),
  ),
];
