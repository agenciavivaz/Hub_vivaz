import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Código do app antigo: referência de lógica, não é compilado aqui.
    "legacy/**",
    "playwright-report/**",
    "test-results/**",
    "lib/supabase/database.types.ts",
  ]),
]);

export default eslintConfig;
