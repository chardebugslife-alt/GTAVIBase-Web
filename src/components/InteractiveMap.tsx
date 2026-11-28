"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type * as LeafletNS from "leaflet";
import "leaflet/dist/leaflet.css";

type Group = { id: string; name: string; color: string };
type Category = { id: string; name: string; group: string; color: string; icon: string };
type Marker = {
  i: string;
  n: string;
  c: string;
  x: number;
  y: number;
  d?: string;
  s?: string;
  u?: string;
};
type MapData = {
  meta: {
    mapZoom: { min: number; max: number };
    center: { lat: number; lng: number };
    tiles: {
      url: string;
      tileSize: number;
      minZoom: number;
      maxNativeZoom: number;
      zoomOffset: number;
      bounds: [[number, number], [number, number]];
    };
  };
  groups: Group[];
  categories: Category[];
  markers: Marker[];
};

/**
 * Base map tiles: 128px, named {z}/{z},{y},{x}.jpg with z = zoom + 1, as
 * downloaded by scripts/fetch-map-tiles.sh. Override to host them elsewhere
 * (e.g. R2).
 */
const TILE_URL = process.env.NEXT_PUBLIC_MAP_TILES_URL ??
  "https://media.gtavibase.com/map-tiles/{z}/{z},{y},{x}.jpg";
/** Game units covered by the tiles: [[south, west], [north, east]]. */
const MAP_BOUNDS: [[number, number], [number, number]] = [
  [-9088, -11008],
  [11008, 5119],
];

/** Material Symbols stand in for categories that have no game blip artwork. */
const MATERIAL_ALIAS: Record<string, string> = { "crossed-pistols": "target", "kevlar-vest": "shield" };
const GROUP_ICON: Record<string, string> = {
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
const isBlip = (icon: string) => icon.startsWith("game-blip-");
const materialName = (icon: string) => MATERIAL_ALIAS[icon] ?? icon;

function CatIcon({ cat, size = 22 }: { cat: Category; size?: number }) {
  if (isBlip(cat.icon))
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={`/map-icons/${cat.icon}.webp`} alt="" width={size} height={Math.round(size * 1.14)} className="shrink-0" />
    );
  return (
    <span
      className="msr grid shrink-0 place-items-center rounded-full text-white"
      style={{ background: cat.color, width: size, height: size, fontSize: size * 0.65 }}
    >
      {materialName(cat.icon)}
    </span>
  );
}

/** The island itself (inside the tiles' ocean margin): what the view frames. */
const ISLAND_BOUNDS: [[number, number], [number, number]] = [
  [-8050, -9650],
  [9500, 2500],
];

const MEDIA_BASE = (process.env.NEXT_PUBLIC_MEDIA_BASE ?? "https://media.gtavibase.com").replace(/\/+$/, "");

// Start downloading the map libraries as soon as this module loads, in parallel
// with map.json, instead of after it arrives.
const leafletReady =
  typeof window === "undefined"
    ? null
    : import("leaflet")
        .then(async (m) => {
          // The cluster plugin looks for a global L, so set it before loading it.
          (window as unknown as { L: unknown }).L = m.default;
          await import("leaflet.markercluster");
        })
        .catch(() => null);

export function InteractiveMap() {
  const el = useRef<HTMLDivElement>(null);
  const [data, setData] = useState<MapData | null>(null);
  const [error, setError] = useState(false);
  const [hidden, setHidden] = useState<Set<string>>(new Set());
  const [query, setQuery] = useState("");
  const [panel, setPanel] = useState(false);
  const api = useRef<{ focus: (m: Marker) => void } | null>(null);
  const hiddenRef = useRef<Set<string>>(new Set());
  const roRef = useRef<ResizeObserver | null>(null);

  useEffect(() => {
    fetch("/data/map.json")
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d: MapData) => {
        // /map?category=bank,safe opens the map showing only those categories.
        const want = new URLSearchParams(window.location.search).get("category");
        if (want) {
          const keep = new Set(want.split(","));
          if (d.categories.some((c) => keep.has(c.id)))
            setHidden(new Set(d.categories.filter((c) => !keep.has(c.id)).map((c) => c.id)));
        }
        if (window.matchMedia("(min-width: 1024px)").matches) setPanel(true);
        setData(d);
      })
      .catch(() => setError(true));
  }, []);

  // Material Symbols draw the icons that have no game artwork. Request only the
  // glyphs this map uses (names must be sorted) instead of the full ~3,000-icon font.
  useEffect(() => {
    if (!data || document.getElementById("msr-font")) return;
    const names = new Set(["location_on", "tune", "chevron_left", "expand_more", "check", "remove", "search", "close"]);
    for (const c of data.categories) if (!isBlip(c.icon)) names.add(materialName(c.icon));
    const l = document.createElement("link");
    l.id = "msr-font";
    l.rel = "stylesheet";
    l.href =
      "https://fonts.googleapis.com/css2?family=Material+Symbols+Rounded:opsz,wght,FILL,GRAD@24,500,1,0&display=block&icon_names=" +
      [...names].sort().join(",");
    document.head.appendChild(l);
  }, [data]);

  const catById = useMemo(
    () => new Map(data?.categories.map((c) => [c.id, c]) ?? []),
    [data],
  );
  const counts = useMemo(() => {
    const m = new Map<string, number>();
    data?.markers.forEach((k) => m.set(k.c, (m.get(k.c) ?? 0) + 1));
    return m;
  }, [data]);

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!data || q.length < 2) return [];
    return data.markers.filter((m) => m.n.toLowerCase().includes(q)).slice(0, 8);
  }, [data, query]);

  // Build the map once data arrives.
  const layerRef = useRef<{ update: (hide: Set<string>) => void } | null>(null);
  useEffect(() => {
    if (!data || !el.current) return;
    let map: LeafletNS.Map | undefined;
    let offWheel: (() => void) | undefined;
    let cancelled = false;
    (async () => {
      const L = (await import("leaflet")).default;
      await leafletReady;
      if (cancelled || !el.current) return;
      // Game units -> pixels: 1/32 per unit at zoom 0, as in the exported data.
      const crs = L.extend({}, L.CRS.Simple, {
        transformation: new L.Transformation(1 / 32, 512, -1 / 32, 512),
      });
      map = L.map(el.current, {
        crs,
        minZoom: -1,
        maxZoom: 6,
        zoomSnap: 0.1,
        zoomDelta: 1,
        // Wheel/pinch zoom is handled below so it follows the fingers directly.
        scrollWheelZoom: false,
        inertiaDeceleration: 2000,
        zoomControl: false,
        attributionControl: false,
        preferCanvas: true,
      });
      L.control.zoom({ position: "bottomright" }).addTo(map);

      // Smooth wheel / two-finger zoom: apply the scroll amount straight to the
      // zoom each frame, without Leaflet's per-event zoom animation, which made
      // trackpad pinch and scroll feel laggy. Pinch gestures (ctrlKey) send small
      // deltas, so they get a larger multiplier than a mouse wheel.
      const box = el.current;
      let pending = 0;
      let anchor: [number, number] = [0, 0];
      let raf = 0;
      const onWheel = (e: WheelEvent) => {
        e.preventDefault();
        const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? 400 : 1;
        pending += -e.deltaY * unit * (e.ctrlKey ? 0.018 : 0.005);
        const r = box.getBoundingClientRect();
        anchor = [e.clientX - r.left, e.clientY - r.top];
        if (!raf)
          raf = requestAnimationFrame(() => {
            raf = 0;
            const z = map!.getZoom() + Math.max(-0.6, Math.min(0.6, pending));
            pending = 0;
            map!.setZoomAround(L.point(anchor[0], anchor[1]), z, { animate: false });
          });
      };
      box.addEventListener("wheel", onWheel, { passive: false });
      offWheel = () => {
        box.removeEventListener("wheel", onWheel);
        cancelAnimationFrame(raf);
      };
      const ro = new ResizeObserver(() => map?.invalidateSize());
      ro.observe(el.current);
      roRef.current = ro;
      // Fit the whole island in view, and don't let people zoom out past that.
      const bounds = L.latLngBounds(MAP_BOUNDS);
      // Centre the island in the space to the right of the filter sidebar.
      const sidebar = window.matchMedia("(min-width: 1024px)").matches ? 320 : 0;
      const island = L.latLngBounds(ISLAND_BOUNDS);
      const fit = map.getBoundsZoom(island, false, L.point(sidebar + 8, 8));
      // Start (and stop zooming out) a little closer than the full-island fit.
      const startZoom = fit + 0.5;
      map.setMinZoom(fit);
      map.invalidateSize();
      map.setView(island.getCenter(), startZoom, { animate: false });
      // Shift the island right so it sits in the middle of the area beside the sidebar.
      map.panBy([-sidebar / 2, 0], { animate: false });
      // Lock panning to the island so only the map stays in frame. On desktop
      // the west edge gets the sidebar's width of slack so the zoomed-out view
      // can sit beside the sidebar instead of under it.
      const lock = L.latLngBounds(ISLAND_BOUNDS).pad(0.03);
      if (sidebar) {
        const west = map.project(lock.getSouthWest(), fit).subtract([sidebar, 0]);
        lock.extend(map.unproject(west, fit));
      }
      map.setMaxBounds(lock);
      map.options.maxBoundsViscosity = 1;

      L.tileLayer(TILE_URL, {
        tileSize: 128,
        zoomOffset: 1,
        minZoom: -1,
        maxNativeZoom: 5,
        maxZoom: 6,
        noWrap: true,
        bounds,
        updateWhenZooming: false,
        updateWhenIdle: false,
        keepBuffer: 2,
      }).addTo(map);

      // Make the plugin find Leaflet, then group nearby markers into zones that
      // merge as you zoom out and split apart as you zoom in.
      (window as unknown as { L: typeof L }).L = L;
      await import("leaflet.markercluster");
      if (cancelled) return;
      const dots = new Map<string, LeafletNS.Marker[]>();
      const shown = new Set<string>();
      const group = L.markerClusterGroup({
        chunkedLoading: true,
        animate: false,
        animateAddingMarkers: false,
        showCoverageOnHover: false,
        spiderfyOnMaxZoom: true,
        maxClusterRadius: 55,
        disableClusteringAtZoom: 3,
        iconCreateFunction(cluster) {
          const n = cluster.getChildCount();
          const size = n < 10 ? 32 : n < 100 ? 40 : n < 500 ? 48 : 56;
          return L.divIcon({
            html: `<div class="map-cluster" style="width:${size}px;height:${size}px;line-height:${size - 6}px">${n}</div>`,
            className: "map-cluster-wrap",
            iconSize: [size, size],
          });
        },
      }).addTo(map);
      const esc = (s: string) =>
        s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

      // One icon object per category, shared by every marker in it.
      const iconFor = new Map<string, LeafletNS.Icon | LeafletNS.DivIcon>();
      const makeIcon = (cat: Category | undefined, color: string) =>
        cat && isBlip(cat.icon)
          ? L.icon({
              iconUrl: `/map-icons/${cat.icon}.webp`,
              iconSize: [28, 32],
              iconAnchor: [14, 32],
              popupAnchor: [0, -30],
            })
          : L.divIcon({
              className: "map-pin-wrap",
              html: `<div class="map-pin" style="background:${color}"><span class="msr">${cat ? materialName(cat.icon) : "location_on"}</span></div>`,
              iconSize: [28, 28],
              iconAnchor: [14, 14],
              popupAnchor: [0, -14],
            });

      for (const m of data.markers) {
        const cat = catById.get(m.c);
        let icon = iconFor.get(m.c);
        if (!icon) iconFor.set(m.c, (icon = makeIcon(cat, cat?.color ?? "#e6007e")));
        const dot = L.marker([m.y, m.x], { icon, title: m.n, riseOnHover: true });
        // Popup HTML is built only when a pin is opened, not for all markers up front.
        dot.bindPopup(() => {
          const img = m.s
            ? `<img src="${m.s.startsWith("http") ? m.s : MEDIA_BASE + m.s}" alt="" loading="lazy" style="width:100%;border-radius:6px;margin-bottom:6px" onerror="this.remove()">`
            : "";
          const link = m.u
            ? `<a href="${esc(m.u)}" target="_blank" rel="noopener noreferrer" style="color:#c10068">Source</a>`
            : "";
          return `<div style="min-width:180px;max-width:240px">${img}<strong>${esc(m.n)}</strong><div style="color:#6f6f6f;font-size:12px">${esc(cat?.name ?? m.c)}</div>${m.d ? `<p style="margin:6px 0 0;font-size:13px;line-height:1.4">${esc(m.d)}</p>` : ""}${link}</div>`;
        });
        (dots.get(m.c) ?? dots.set(m.c, []).get(m.c)!).push(dot);
      }
      const all: LeafletNS.Marker[] = [];
      for (const [cid, list] of dots) {
        shown.add(cid);
        all.push(...list);
      }
      group.addLayers(all);

      layerRef.current = {
        update(hide) {
          const add: LeafletNS.Marker[] = [];
          const remove: LeafletNS.Marker[] = [];
          for (const [cid, list] of dots) {
            const want = !hide.has(cid);
            if (want && !shown.has(cid)) {
              shown.add(cid);
              add.push(...list);
            } else if (!want && shown.has(cid)) {
              shown.delete(cid);
              remove.push(...list);
            }
          }
          if (remove.length) group.removeLayers(remove);
          if (add.length) group.addLayers(add);
        },
      };
      // Apply any filter set before the map finished building (?category=...).
      layerRef.current.update(hiddenRef.current);
      api.current = {
        focus(m) {
          const d = dots.get(m.c)?.find((x) => x.getLatLng().lat === m.y && x.getLatLng().lng === m.x);
          if (d && shown.has(m.c)) group.zoomToShowLayer(d, () => d.openPopup());
          else map!.setView([m.y, m.x], 4);
        },
      };
    })();
    return () => {
      cancelled = true;
      offWheel?.();
      roRef.current?.disconnect();
      layerRef.current = null;
      api.current = null;
      map?.remove();
    };
  }, [data, catById]);

  useEffect(() => {
    hiddenRef.current = hidden;
    layerRef.current?.update(hidden);
  }, [hidden]);

  const toggle = (ids: string[], show: boolean) =>
    setHidden((h) => {
      const n = new Set(h);
      ids.forEach((id) => (show ? n.delete(id) : n.add(id)));
      return n;
    });

  if (error)
    return (
      <p className="rounded-lg border border-line p-6 text-muted">
        The map data could not be loaded. Please refresh and try again.
      </p>
    );

  const cats = data?.categories ?? [];
  return (
    <div className="relative isolate z-0 h-[calc(100dvh-108px)] min-h-[520px] overflow-hidden bg-[#2e90b0]">
      <aside
        aria-label="Map filters"
        className={`absolute inset-y-0 left-0 z-[1000] flex w-[min(20rem,88vw)] flex-col bg-[#0b0d10]/80 text-white shadow-2xl backdrop-blur-md transition-transform ${panel ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="border-b border-white/10 p-3">
          <div className="flex items-center gap-2">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search locations or categories"
            aria-label="Search the map"
            className="min-w-0 flex-1 rounded border border-white/15 bg-white/5 px-3 py-2 text-sm text-white placeholder:text-white/50 focus:border-white/40 focus:outline-none"
          />
          <button
            type="button"
            aria-label="Hide filters"
            onClick={() => setPanel(false)}
            className="grid h-9 w-9 shrink-0 place-items-center rounded border border-white/20 hover:bg-white/10"
          >
            <span className="msr text-[20px]">chevron_left</span>
          </button>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2 text-xs font-bold uppercase tracking-wider">
            <button type="button" className="rounded border border-white/20 py-2 hover:bg-white/10" onClick={() => setHidden(new Set())}>
              Show all
            </button>
            <button
              type="button"
              className="rounded border border-white/20 py-2 hover:bg-white/10"
              onClick={() => data && setHidden(new Set(data.categories.map((c) => c.id)))}
            >
              Hide all
            </button>
          </div>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto">
          {matches.length > 0 ? (
            <ul>
              {matches.map((m) => {
                const c = catById.get(m.c);
                return (
                  <li key={m.i}>
                    <button
                      type="button"
                      className="flex w-full items-center gap-3 border-b border-white/5 px-4 py-2.5 text-left text-sm hover:bg-white/10"
                      onClick={() => {
                        api.current?.focus(m);
                        setQuery("");
                        setPanel(false);
                      }}
                    >
                      {c && <CatIcon cat={c} size={20} />}
                      <span className="truncate">{m.n}</span>
                      <span className="ml-auto shrink-0 text-xs text-white/50">{c?.name}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          ) : (
            data?.groups.map((g) => {
              const cs = cats.filter((c) => c.group === g.id && counts.has(c.id));
              if (!cs.length) return null;
              const allOn = cs.every((c) => !hidden.has(c.id));
              const someOn = cs.some((c) => !hidden.has(c.id));
              return (
                <details key={g.id} open className="group border-b border-white/10">
                  <summary className="flex cursor-pointer list-none items-center gap-3 px-4 py-3 text-sm font-bold uppercase tracking-widest">
                    <span className="msr text-[20px] text-white/80">{GROUP_ICON[g.id] ?? "location_on"}</span>
                    {g.name}
                    <span className="ml-auto flex items-center gap-3">
                      <button
                        type="button"
                        role="checkbox"
                        aria-checked={allOn ? true : someOn ? "mixed" : false}
                        aria-label={`Toggle all ${g.name}`}
                        onClick={(e) => {
                          e.preventDefault();
                          toggle(cs.map((c) => c.id), !allOn);
                        }}
                        className={`grid h-5 w-5 place-items-center rounded-sm border text-[16px] leading-none ${allOn ? "border-white bg-white text-black" : someOn ? "border-white bg-white/30 text-white" : "border-white/50"}`}
                      >
                        <span className="msr">{allOn ? "check" : someOn ? "remove" : ""}</span>
                      </button>
                      <span className="msr text-[20px] text-white/60 transition-transform group-open:rotate-180">expand_more</span>
                    </span>
                  </summary>
                  <ul className="pb-2">
                    {cs.map((c) => {
                      const on = !hidden.has(c.id);
                      return (
                        <li key={c.id}>
                          <button
                            type="button"
                            role="checkbox"
                            aria-checked={on}
                            onClick={() => toggle([c.id], !on)}
                            className={`flex w-full items-center gap-3 px-4 py-2 text-left text-sm transition-colors hover:bg-white/10 ${on ? "" : "opacity-45"}`}
                          >
                            <span className="grid w-7 place-items-center"><CatIcon cat={c} size={22} /></span>
                            <span className="truncate font-medium">{c.name}</span>
                            <span className="ml-auto text-xs tabular-nums text-white/50">{counts.get(c.id)}</span>
                            <span className={`grid h-5 w-5 shrink-0 place-items-center rounded-sm border text-[16px] leading-none ${on ? "border-white bg-white text-black" : "border-white/40"}`}>
                              <span className="msr">{on ? "check" : ""}</span>
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </details>
              );
            })
          )}
        </div>
      </aside>

      <div className="absolute inset-0">
        <div ref={el} className="absolute inset-0" style={{ background: "#2e90b0" }} role="application" aria-label="Interactive map of GTA VI" />
        {!data && <div className="absolute inset-0 grid place-items-center text-sm text-white/80">Loading map…</div>}
        {!panel && (
          <button
            type="button"
            onClick={() => setPanel(true)}
            className="absolute left-3 top-3 z-[999] flex items-center gap-2 rounded bg-[#0b0d10]/85 px-3 py-2 text-xs font-bold uppercase tracking-wider text-white shadow backdrop-blur"
          >
            <span className="msr text-[18px]">tune</span> Filters
          </button>
        )}
      </div>
    </div>
  );
}
