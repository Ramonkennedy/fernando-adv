import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
export default defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    files: ["src/domain/**/*.ts", "src/application/**/*.ts"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            "react",
            "react-dom",
            "react-dom/*",
            "next",
            "next/*",
            "@/presentation/*",
            "@/app/*",
            "@/lib/*",
          ],
        },
      ],
    },
  },
  {
    files: ["src/domain/**/*.ts"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            "react",
            "react-dom",
            "react-dom/*",
            "next",
            "next/*",
            "@/application/*",
            "@/presentation/*",
            "@/app/*",
            "@/lib/*",
          ],
        },
      ],
    },
  },
  globalIgnores([".next/**", "out/**", ".npm-cache/**", "next-env.d.ts"]),
]);
