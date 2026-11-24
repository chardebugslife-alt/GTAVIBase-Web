#!/usr/bin/env python3
"""Base-map tiles: list or download every tile named in public/data/map.json.

Tile path scheme: {z}/{z},{y},{x}.jpg where z = zoom + 1 (128px tiles).

  python3 scripts/fetch-map-tiles.py list    # print every tile path
  python3 scripts/fetch-map-tiles.py fetch   # download to public/map-tiles-game (resumable)

Run from the repo root. Downloads go to public/map-tiles-game (git-ignored, also what dev serves), then
scripts/upload-map-tiles.py pushes them to R2.
"""
import json, math, os, sys, urllib.error, urllib.request
from concurrent.futures import ThreadPoolExecutor

BASE = "https://www.gtabase.com/images/gta-6/maps/tiles/in-game"
OUT = "public/map-tiles-game"


def paths():
    t = json.load(open("public/data/map.json"))["meta"]["tiles"]
    (s, w), (n, e) = t["bounds"]
    for zoom in range(t["minZoom"], t["maxNativeZoom"] + 1):
        k = 2**zoom
        sc, off = k / 32, 512 * k
        x0, x1 = math.floor((w * sc + off) / 128), math.floor((e * sc + off) / 128)
        y0, y1 = math.floor((-n * sc + off) / 128), math.floor((-s * sc + off) / 128)
        z = zoom + t["zoomOffset"]
        for y in range(y0, y1 + 1):
            for x in range(x0, x1 + 1):
                yield f"{z}/{z},{y},{x}.jpg"


def get(p):
    f = f"{OUT}/{p}"
    if os.path.exists(f) and os.path.getsize(f) > 0:
        return 1
    for _ in range(3):
        try:
            req = urllib.request.Request(f"{BASE}/{p}", headers={"User-Agent": "Mozilla/5.0"})
            data = urllib.request.urlopen(req, timeout=30).read()
            os.makedirs(os.path.dirname(f), exist_ok=True)
            with open(f, "wb") as fh:
                fh.write(data)
            return 1
        except urllib.error.HTTPError as err:
            if err.code == 404:
                return 0  # no tile here (empty ocean)
        except Exception:
            pass
    return -1


if __name__ == "__main__":
    cmd = sys.argv[1] if len(sys.argv) > 1 else ""
    if cmd == "list":
        print("\n".join(paths()))
    elif cmd == "fetch":
        done = ok = miss = fail = 0
        with ThreadPoolExecutor(6) as ex:
            for r in ex.map(get, paths()):
                done += 1
                ok += r == 1
                miss += r == 0
                fail += r < 0
                if done % 500 == 0:
                    print(f"{done} done, {ok} saved, {miss} missing, {fail} failed", flush=True)
        print(f"finished: {ok} saved, {miss} missing, {fail} failed", flush=True)
    else:
        sys.exit(__doc__)
