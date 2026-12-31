# @yukino.js/fonts

Yukino is a monospace family built from [Iosevka](https://github.com/be5invis/Iosevka) with JavaScript ligatures. Rico is a handwritten display face in two cuts. [Try Rico in the browser](https://hangtiancheng.github.io/yukino-fonts/).

```sh
pnpm add @yukino.js/fonts
```

## Next.js

Use the named exports in a Next.js application with `next/font/local` support. The Next.js compiler processes the font declarations at build time. Direct Node.js execution of these modules is unsupported. The raw files work independently of Next.js.

```tsx
import type { ReactNode } from "react";
import { Yukino } from "@yukino.js/fonts";
import { YukinoExtended } from "@yukino.js/fonts/extended";
import { Rico1, Rico2 } from "@yukino.js/fonts/rico";

const mono = Yukino();
const wide = YukinoExtended({ hinted: false });

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={mono.variable}>
      <body>
        <h1 className={Rico1.className}>Notebook</h1>
        <p className={Rico2.className}>Handwritten notes</p>
        <pre className={wide.className}>const width = 120;</pre>
        {children}
      </body>
    </html>
  );
}
```

Use `.className` to apply a family directly. Apply `.variable` to an ancestor to expose a CSS custom property to descendants.

```css
code {
  font-family: var(--font-yukino), monospace;
}
```

| Entry        | Export             | CSS property             | Files |
| ------------ | ------------------ | ------------------------ | ----- |
| `.`          | `Yukino()`         | `--font-yukino`          | WOFF2 |
| `./extended` | `YukinoExtended()` | `--font-yukino-extended` | WOFF2 |
| `./rico`     | `Rico1`            | `--font-rico1`           | TTF   |
| `./rico`     | `Rico2`            | `--font-rico2`           | TTF   |

Both Yukino functions default to hinted fonts. Pass `{ hinted: false }` to select the unhinted set. Each width includes regular and bold (400 and 700) in upright and italic styles. Next.js can include both hinting sets because the declarations are static. For explicit control over downloaded assets, use the CSS or individual files below.

Rico exports are font objects. Both cuts contain uppercase and lowercase English letters, digits and limited punctuation in regular weight (400). Accented letters and CJK text require fallback fonts.

## CSS and self-hosting

With a bundler that resolves package imports, import **one** of the two stylesheets from your application entry.

```js
import "@yukino.js/fonts/Yukino/Yukino.css";
// For unhinted faces, use @yukino.js/fonts/Yukino/Yukino-Unhinted.css.
```

```css
pre {
  font-family: "Yukino Web", monospace;
  font-stretch: expanded;
}
```

Omit `font-stretch` for the standard width. Both sheets register the same family. Each rule prefers WOFF2 with a TTF fallback.

For plain HTML, copy the relevant files into your public directory. For example, serve `@yukino.js/fonts/Rico/Rico_2-Regular.ttf` at the following URL.

```css
@font-face {
  font-family: "Rico 2";
  src: url("/fonts/Rico_2-Regular.ttf") format("truetype");
  font-display: swap;
}

h1 {
  font-family: "Rico 2", cursive;
}
```

Package paths are case-sensitive. `./Rico/*` includes `Rico_1-Regular.ttf` and `Rico_2-Regular.ttf`. `./Yukino/*` includes both stylesheets and the `TTF/`, `TTF-Unhinted/`, `WOFF2/` and `WOFF2-Unhinted/` directories. Preserve these relative paths when serving a stylesheet manually.

## Development

Use Node.js 24 and the pnpm release pinned in `package.json`. From the repository root, run `pnpm install --frozen-lockfile`, then `pnpm dev`. Checked-in fonts are sufficient for development and packaging.

| pnpm command                     | Result                                         |
| -------------------------------- | ---------------------------------------------- |
| `pnpm install --frozen-lockfile` | Install locked dependencies                    |
| `pnpm dev` or `pnpm start`       | Serve the tester at the site root              |
| `pnpm build:lib`                 | Emit ESM, declarations and fonts into `build/` |
| `pnpm build:browser`             | Build the Vite site into `dist/`               |
| `pnpm build`                     | Clean, type-check and build both outputs       |
| `pnpm preview`                   | Serve the built site under `/yukino-fonts/`    |
| `pnpm typecheck`                 | Check TypeScript without emitting files        |
| `pnpm lint`, `pnpm lint:fix`     | Check or fix ESLint findings                   |
| `pnpm format` or `pnpm fmt`      | Format source and documentation                |
| `pnpm format:check`              | Verify formatting                              |
| `pnpm test`                      | Rebuild and run regression tests               |
| `pnpm check`                     | Lint, check formatting and test                |
| `pnpm run ci`                    | Run checks and inspect package contents        |
| `pnpm pack`                      | Create a local tarball after prepack checks    |
| `pnpm clean`                     | Remove only `build/` and `dist/`               |
| `pnpm fonts`                     | Regenerate the tracked Yukino assets           |

### Browser and deployment

The tester uses Lit JSX, Tailwind CSS and Jotai. Edit examples in `src/browser/examples/`. Vite runs Shiki during development and compilation. The tester stores the cut, theme, size (12–160 px) and sample (up to 2,048 UTF-16 code units) in local storage under `rico:*`. Clear site data to reset preferences. If storage is unavailable, changes last for the current page.

CI checks pull requests and pushes to `main`. Successful pushes deploy only `dist/` to GitHub Pages. To host elsewhere, change the production base in `vite.config.ts` and update the Pages path test. Publishing the npm package is separate.

### Regenerate Yukino

Save local changes first. This optional task replaces `src/yukino/`. Install Git, npm and `ttfautohint` on PATH. Ensure network access to GitHub and npm and allow space for a full Iosevka build.

`pnpm fonts` clones Iosevka v34.8.1 into a temporary directory, installs its locked dependencies, uses `build.toml` as the private build plan and runs `contents::Yukino`. It stages the expected files before swapping directories. Review the resulting diff and run `pnpm check`. When changing the font matrix, update `scripts/assets.ts`, the loaders and tests together.

## Licensing

The project code uses the [MIT license](./LICENSE). Yukino is derived from Iosevka under the [SIL Open Font License 1.1](./OFL.md). Include that notice with redistributed Yukino fonts. The Rico binaries contain no embedded license or copyright notice. Confirm redistribution terms with the maintainer before publishing them.
