import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    rules: {
      "no-restricted-imports": ["error", {
        paths: [{
          name: "next/link",
          message:
            "Use @/components/SiteLink: next/link fetches every linked page ahead of time, and each fetch counts toward the Worker's daily request limit.",
        }],
      }],
    },
  },
  { files: ["src/components/SiteLink.tsx"], rules: { "no-restricted-imports": "off" } },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Build output of vinext and the Cloudflare deploy.
    "dist/**",
    ".cloudflare/**",
  ]),
]);

export default eslintConfig;
