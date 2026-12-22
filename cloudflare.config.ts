import { bindings, defineConfig, defineWorker } from "cf/config";

export default defineConfig({
  worker: defineWorker({
    name: "gtavibase",
    entrypoint: "vinext/server/fetch-handler",
    compatibilityDate: "2026-11-01",
    compatibilityFlags: ["nodejs_compat"],
    domains: ["gtavibase.com", "www.gtavibase.com"],
    assets: {
      htmlHandling: "none",
      notFoundHandling: "none",
      // Pages go through the Worker (their HTML lives under the private
      // /_vinext/static-cache/). Plain files from public/ do not: on the free
      // plan every request that reaches the Worker counts toward 100,000 a
      // day, and a page view loads up to ~110 pictures. Requests served
      // straight from static assets are free and unlimited, and they skip
      // next.config headers(), so public/_headers sets their headers instead.
      runWorkerFirst: [
        "/*",
        "!/_next/static/*",
        "!/*/_next/static/*",
        "!/images/*",
        "!/map-icons/*",
        "!/data/*",
        "!/ads.txt",
      ],
    },
    env: {
      ASSETS: bindings.assets(),
    },
  }),
});
