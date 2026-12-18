#!/usr/bin/env bash
# Builds the small local copies of the media-bucket artwork that cards and
# tiles use (see mediaThumb() in src/lib/media.ts).
#
# The bucket originals are 1600-2560px wide and 150-450 KB each, and next/image
# is served unoptimized on this deployment, so a grid of them would ship
# several megabytes per page. Each key in src/lib/media-map.json gets a 640px
# WebP at public/images/art/<key with "/" replaced by "-">.
#
# Usage: scripts/make-art-thumbs.sh            (only missing thumbnails)
#        FORCE=1 scripts/make-art-thumbs.sh    (rebuild all)
# Needs: curl, cwebp, python3.
set -euo pipefail

cd "$(dirname "$0")/.."
BASE="${NEXT_PUBLIC_MEDIA_BASE:-https://media.gtavibase.com}"
OUT="public/images/art"
WIDTH="${WIDTH:-640}"
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT
mkdir -p "$OUT"

python3 -c 'import json; print("\n".join(sorted(set(json.load(open("src/lib/media-map.json")).values()))))' |
while read -r key; do
  dest="$OUT/${key//\//-}"
  if [[ -f "$dest" && -z "${FORCE:-}" ]]; then continue; fi
  src="$TMP/src.webp"
  curl -fsS -o "$src" "$BASE/$key"
  cwebp -quiet -q 82 -resize "$WIDTH" 0 "$src" -o "$dest"
  echo "$dest $(wc -c <"$dest" | tr -d ' ') bytes"
done
