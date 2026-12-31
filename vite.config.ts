import { fileURLToPath, URL } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";
import { highlightSnippets } from "./src/browser/highlighting.js";

const resolve = (path: string): string =>
  fileURLToPath(new URL(path, import.meta.url));

export default defineConfig(({ command, isPreview }) => {
  return {
    root: resolve("./src/browser"),
    base: command === "build" || isPreview ? "/yukino-fonts/" : "/",
    plugins: [
      highlightSnippets(resolve("./src/browser/examples")),
      tailwindcss(),
    ],
    resolve: {
      alias: {
        "@": resolve("./src/browser"),
      },
    },
    build: {
      outDir: resolve("./dist"),
      emptyOutDir: true,
    },
  };
});
