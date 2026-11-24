#!/usr/bin/env python3
"""Uploads public/map-tiles-game/** to R2 under map-tiles/ via wrangler, in
parallel. Resumable: finished keys are logged to .map-tiles-uploaded.

  python3 scripts/upload-map-tiles.py [bucket]     (default gtavibase-media)
"""
import os, subprocess, sys
from concurrent.futures import ThreadPoolExecutor

SRC = "public/map-tiles-game"
BUCKET = sys.argv[1] if len(sys.argv) > 1 else "gtavibase-media"
LOG = ".map-tiles-uploaded"
WRANGLER = "./node_modules/.bin/wrangler"

done = set(open(LOG).read().split("\n")) if os.path.exists(LOG) else set()
keys = sorted(
    os.path.relpath(os.path.join(d, f), SRC)
    for d, _, fs in os.walk(SRC)
    for f in fs
    if f.endswith(".jpg")
)
todo = [k for k in keys if k not in done]
print(f"{len(keys)} tiles, {len(todo)} to upload", flush=True)
log = open(LOG, "a")


def put(k):
    for _ in range(3):
        r = subprocess.run(
            [WRANGLER, "r2", "object", "put", f"{BUCKET}/map-tiles/{k}", "--file", f"{SRC}/{k}",
             "--content-type", "image/jpeg",
             "--cache-control", "public, max-age=31536000, immutable", "--remote"],
            capture_output=True,
        )
        if r.returncode == 0:
            log.write(k + "\n"); log.flush()
            return True
    return False


ok = fail = 0
with ThreadPoolExecutor(4) as ex:
    for i, r in enumerate(ex.map(put, todo), 1):
        ok += r; fail += not r
        if i % 200 == 0:
            print(f"{i}/{len(todo)} ({fail} failed)", flush=True)
print(f"finished: {ok} uploaded, {fail} failed", flush=True)
