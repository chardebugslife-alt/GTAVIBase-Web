#!/usr/bin/env bash
# Builds smaller copies of our own pictures so phones don't download the
# full-size files (see src/components/SiteImage.tsx).
#
# next/image cannot resize on this deployment: without a paid-for or per-request
# optimizer, vinext answers /_next/image with a redirect to the original. So the
# sizes are made here, once, and served as plain static files.
#
# For every WebP directly in public/images, public/images/vehicles and
# public/images/vehicle-locations this writes public/images/sizes/<name>-<w>.webp
# and lists them in src/lib/image-sizes.json. Commit both.
#
# Usage: scripts/make-image-sizes.sh            (only new or changed pictures)
#        FORCE=1 scripts/make-image-sizes.sh    (rebuild all)
# Needs: cwebp, webpinfo, python3.
set -euo pipefail

cd "$(dirname "$0")/.."
python3 - <<'PY'
import json, os, re, subprocess
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

WIDTHS = [480, 800, 1080, 1600]
ROOT = Path("public/images")
OUT = ROOT / "sizes"
FORCE = bool(os.environ.get("FORCE"))

def width(path):
    info = subprocess.run(["webpinfo", path], check=True, capture_output=True, text=True).stdout
    return int(re.search(r"Width:\s*(\d+)", info).group(1))

def build(src):
    original = width(src)
    name = "-".join(src.relative_to(ROOT).with_suffix("").parts)
    made = []
    for w in (w for w in WIDTHS if w < original):
        dest = OUT / f"{name}-{w}.webp"
        if FORCE or not dest.exists() or dest.stat().st_mtime < src.stat().st_mtime:
            subprocess.run(["cwebp", "-quiet", "-q", "82", "-resize", str(w), "0", src, "-o", dest], check=True)
        # A copy that saves nothing is not worth offering.
        if dest.stat().st_size < src.stat().st_size * 0.9:
            made.append(w)
        else:
            dest.unlink()
    return f"/images/{src.relative_to(ROOT).as_posix()}", {"width": original, "sizes": made}

OUT.mkdir(parents=True, exist_ok=True)
sources = sorted(p for d in (ROOT, ROOT / "vehicles", ROOT / "vehicle-locations") for p in d.glob("*.webp"))
with ThreadPoolExecutor(4) as pool:
    entries = dict(pool.map(build, sources))
Path("src/lib/image-sizes.json").write_text(json.dumps(entries, indent=2) + "\n")
files = list(OUT.glob("*.webp"))
print(f"{len(entries)} pictures, {len(files)} smaller copies, {sum(f.stat().st_size for f in files) // 1024} KB")
PY
