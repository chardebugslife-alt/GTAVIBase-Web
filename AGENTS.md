<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

## Images
All images must be converted to WebP (`cwebp -q 82`) before being added to `public/`.

After adding or replacing a picture in `public/images`, run `scripts/make-image-sizes.sh` and commit the copies it makes. Show our own pictures with `SiteImage`, not `next/image`, which cannot resize on this deployment.

## Fonts
Serve every font from this site. Keep the files in `src/fonts` and load them with `next/font/local`; never use `next/font/google` or link to Google Fonts. The map's icon font holds only the icons it uses: after adding one, run `node scripts/update-map-icon-font.mjs`.
