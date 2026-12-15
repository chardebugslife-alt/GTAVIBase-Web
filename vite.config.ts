import vinext from "vinext";
import { defineConfig } from "vite";
import { cloudflare } from "@cloudflare/vite-plugin";
import { staticAssetsAdapter } from "@vinext/cloudflare/cache/static-assets-adapter";

export default defineConfig({
  plugins: [
    vinext({
      // Every page on this site is static content. Prerender all of them at
      // build time and serve the HTML from Workers Static Assets, instead of
      // rendering on request. Without this the only cache is in-memory per
      // isolate, so a cold isolate (or a crawler hitting a different
      // Cloudflare location) re-rendered pages from scratch: 20-80 seconds for
      // the heavier ones, which crawlers, including AdSense's, treat as a
      // slow or broken site. The private cache files live under
      // /_vinext/static-cache/*, which `runWorkerFirst: ["/*"]` in
      // cloudflare.config.ts already keeps out of direct public reach.
      prerender: { routes: "*" },
      cache: { cdn: staticAssetsAdapter() },
    }),
    cloudflare({
      viteEnvironment: {
        name: "rsc",
        childEnvironments: ["ssr"],
      },
    }),
  ],
});
