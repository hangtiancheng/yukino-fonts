import type { Config } from "prettier";

export default {
  tailwindStylesheet: "./src/browser/index.css",
  plugins: ["prettier-plugin-tailwindcss"],
} satisfies Config;
