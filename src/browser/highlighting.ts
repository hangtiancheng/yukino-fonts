import { readFile } from "node:fs/promises";
import { createHighlighterCore, stringifyTokenStyle } from "shiki/core";
import { createOnigurumaEngine } from "shiki/engine/oniguruma";
import type { TokensResult } from "shiki/types";
import { normalizePath } from "vite";
import type { Plugin } from "vite";
import type { CodeSnippet, CodeStyle, CodeToken } from "./snippet.js";

function createSnippet({ tokens, rootStyle }: TokensResult): CodeSnippet {
  const styles: CodeStyle[] = [];
  const indexes = new Map<string, number>();
  const lines = tokens.map((line) => {
    const result: CodeToken[] = [];
    for (const { content, htmlStyle = {} } of line) {
      const key = stringifyTokenStyle(htmlStyle);
      let index = indexes.get(key);
      if (index === undefined) {
        index = styles.length;
        indexes.set(key, index);
        styles.push(htmlStyle);
      }
      const previous = result.at(-1);
      if (previous?.[1] === index)
        result[result.length - 1] = [previous[0] + content, index];
      else result.push([content, index]);
    }
    return result;
  });
  const declarations = (rootStyle || "").split(";").flatMap((declaration) => {
    const colon = declaration.indexOf(":");
    return colon === -1
      ? []
      : [[declaration.slice(0, colon), declaration.slice(colon + 1)]];
  });
  return { rootStyle: Object.fromEntries(declarations), styles, lines };
}

function createHighlighter() {
  return createHighlighterCore({
    engine: createOnigurumaEngine(import("shiki/wasm")),
    langs: [
      import("shiki/langs/css.mjs"),
      import("shiki/langs/shellscript.mjs"),
      import("shiki/langs/tsx.mjs"),
    ],
    themes: [
      import("shiki/themes/catppuccin-latte.mjs"),
      import("shiki/themes/catppuccin-mocha.mjs"),
    ],
  });
}

export function highlightSnippets(directory: string): Plugin {
  const folder = normalizePath(directory).replace(/\/$/, "");
  let highlighter: ReturnType<typeof createHighlighter> | undefined;
  return {
    name: "highlight-snippets",
    enforce: "pre",
    async load(id) {
      if (!id.startsWith(`${folder}/`)) return;
      const match = /^(.+\.(tsx|css|shellscript)\.txt)\?highlight$/.exec(id);
      const filename = match?.[1];
      const lang = match?.[2];
      if (!filename || !lang) return;
      this.addWatchFile(filename);
      const [source, shiki] = await Promise.all([
        readFile(filename, "utf8"),
        (highlighter ??= createHighlighter()),
      ]);
      const snippet = createSnippet(
        shiki.codeToTokens(source.trimEnd(), {
          lang,
          themes: { light: "catppuccin-latte", dark: "catppuccin-mocha" },
          defaultColor: false,
          colorReplacements: {
            "catppuccin-latte": {
              "#1e66f5": "#1a5fe2",
              "#40a02b": "#2e761f",
              "#7c7f93": "#666a82",
              "#179299": "#117078",
              "#df8e1d": "#985b09",
            },
          },
        }),
      );
      return `export default ${JSON.stringify(snippet)};`;
    },
  };
}
