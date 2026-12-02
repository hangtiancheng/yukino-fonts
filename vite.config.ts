import { cp } from "node:fs/promises";
import { fileURLToPath, URL } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, type Plugin } from "vite";
import { highlightSnippets } from "./src/browser/highlighting.js";

const resolve = (path: string): string =>
  fileURLToPath(new URL(path, import.meta.url));

const copyFontAssets = (): Plugin => ({
  name: "copy-font-assets",
  apply: "build",
  async writeBundle() {
    await cp(resolve("./src/Yukino"), resolve("./build/Yukino"), {
      recursive: true,
    });
    await cp(resolve("./src/Rico"), resolve("./build/Rico"), {
      recursive: true,
    });
  },
});

export default defineConfig(({ command, mode, isPreview }) => {
  if (mode === "lib") {
    return {
      plugins: [copyFontAssets()],
      build: {
        outDir: resolve("./build"),
        emptyOutDir: true,
        minify: false,
        lib: {
          entry: {
            index: resolve("./src/index.ts"),
            extended: resolve("./src/extended.ts"),
            rico: resolve("./src/rico.ts"),
          },
          formats: ["es"],
        },
        rollupOptions: {
          external: ["next", "next/font/local"],
          output: { entryFileNames: "[name].js" },
        },
      },
    };
  }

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
