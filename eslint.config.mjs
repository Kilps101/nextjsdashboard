import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";

// const eslintConfig = defineConfig([
//   ...nextVitals,
//   globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"]),
// ]);

// export default eslintConfig;

export default [
  {
    settings: {
      react: {
        version: "detect", // Or specify your version exactly, e.g., "18.3.1" or "19.0.0"
      },
    },
  },
];
