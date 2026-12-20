#!/usr/bin/env node
/**
 * Rebuilds src/fonts/material-symbols-map.woff2, the icon font for /map.
 *
 * The full Material Symbols font is several megabytes, so we keep a cut-down
 * copy with only the icons the map uses and serve it ourselves. The list of
 * icons in the file is saved next to it as material-symbols-map.json, and the
 * map page refuses to build if it needs one that is not in there.
 *
 * Run it after adding a map category or interface icon, then commit both files:
 *   node scripts/update-map-icon-font.mjs        (Node 22.18+)
 */
import { readFileSync, writeFileSync } from "node:fs";
import { MAP_UI_ICONS, GROUP_ICON, isBlip, materialName } from "../src/lib/map-icons.ts";

const root = new URL("..", import.meta.url);
const { categories } = JSON.parse(readFileSync(new URL("public/data/map.json", root), "utf8"));
const icons = [
  ...new Set([
    ...MAP_UI_ICONS,
    ...Object.values(GROUP_ICON),
    ...categories.filter((c) => !isBlip(c.icon)).map((c) => materialName(c.icon)),
  ]),
].sort(); // Google rejects an unsorted list.

const css = await fetch(
  "https://fonts.googleapis.com/css2?family=Material+Symbols+Rounded:opsz,wght,FILL,GRAD@24,500,1,0" +
    `&icon_names=${icons.join(",")}`,
  // Google picks the file format by browser; a current Chrome gets woff2.
  { headers: { "User-Agent": "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0 Safari/537.36" } },
);
if (!css.ok) throw new Error(`Google Fonts answered ${css.status}; check the icon names: ${icons.join(", ")}`);
const url = (await css.text()).match(/url\((https:[^)]+)\) format\('woff2'\)/)?.[1];
if (!url) throw new Error("No woff2 file in the Google Fonts answer");
const font = Buffer.from(await (await fetch(url)).arrayBuffer());
if (font.toString("latin1", 0, 4) !== "wOF2") throw new Error("The download is not a woff2 font");

writeFileSync(new URL("src/fonts/material-symbols-map.woff2", root), font);
writeFileSync(new URL("src/fonts/material-symbols-map.json", root), JSON.stringify(icons, null, 2) + "\n");
console.log(`${icons.length} icons, ${(font.length / 1024).toFixed(1)} KB`);
