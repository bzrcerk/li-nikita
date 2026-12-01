import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

// Feature-Sliced Design, highest → lowest. A layer may import only layers below it.
const layers = ["app", "pages", "widgets", "features", "entities", "shared"];
// Slices are public only through index.ts (`@/entities/subject`, not `@/entities/subject/ui/X`).
const noDeepImports = {
  group: ["pages", "widgets", "features", "entities", "shared"].map((l) => `@/${l}/*/*`),
  message: "FSD: import a slice through its public index.ts.",
};
// shortcut: relative imports that escape a slice (`../../other-slice`) are not checked; add eslint-plugin-boundaries if that becomes a problem.
const fsdRules = layers.map((layer, i) => ({
  files: [`src/${layer}/**`],
  rules: {
    "no-restricted-imports": [
      "error",
      {
        patterns: [
          noDeepImports,
          {
            // Same layer counts too (no cross-slice imports); shared has segments, not slices.
            group: layers.slice(0, layer === "shared" ? i : i + 1).map((l) => `@/${l}/*`),
            message: `FSD: "${layer}" may import only lower layers; inside a slice use relative imports.`,
          },
        ],
      },
    ],
  },
}));

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  ...fsdRules,
  { files: ["app/**"], rules: { "no-restricted-imports": ["error", { patterns: [noDeepImports] }] } },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
