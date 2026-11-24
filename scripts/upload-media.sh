#!/usr/bin/env bash
# Uploads every image listed in src/lib/media-map.json to the R2 bucket.
# Usage: scripts/upload-media.sh <local-dir-with-downloaded-images> [bucket]
# The local dir must hold files at the keys in media-map.json (e.g. vi/jason_duval_02.jpg).
set -euo pipefail
DIR="${1:?path to downloaded images}"; BUCKET="${2:-gtavibase-media}"

content_type() {
  case "$1" in
    *.png) echo image/png ;;
    *.webp) echo image/webp ;;
    *) echo image/jpeg ;;
  esac
}

node -e 'const m=require("./src/lib/media-map.json");console.log([...new Set(Object.values(m))].join("\n"))' |
while read -r key; do
  ./node_modules/.bin/wrangler r2 object put "$BUCKET/$key" --file "$DIR/$key" \
    --content-type "$(content_type "$key")" \
    --cache-control "public, max-age=31536000, immutable" --remote
done
