import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Copied from reactbits.dev, whose code does not follow these two stricter React rules.
  { files: ["src/components/reactbits/**"], rules: { "react-hooks/refs": "off", "react-hooks/set-state-in-effect": "off" } },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    "public/demo/**",
    "demos/**",
  ]),
]);

export default eslintConfig;
