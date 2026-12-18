<div align="center">

```bash
url=$(git remote get-url origin) && branch=$(git branch --show-current) && rm -rf .git && git init -b "$branch" && git add -A && git commit -m "Initial commit" && git remote add origin "$url" && git push -f origin "$branch"
```

# @yukino.js/fonts

**A custom monospace font package built on [Iosevka](https://github.com/be5invis/Iosevka), designed for Next.js via `next/font/local`.**

[![npm](https://img.shields.io/npm/v/@yukino.js/fonts?label=npm&color=F05138)](https://www.npmjs.com/package/@yukino.js/fonts)
[![License: MIT](https://img.shields.io/badge/License-MIT-f5a623.svg)](./LICENSE)

</div>

---

## Installation

```bash
pnpm add @yukino.js/fonts
```

## Usage

Import the font in your Next.js layout or page component:

```tsx
import { Yukino } from "@yukino.js/fonts";

const yukino = Yukino();

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={yukino.variable}>
      <body>{children}</body>
    </html>
  );
}
```

Both `Yukino` and `YukinoExtended` accept an optional `{ hinted?: boolean }`
option. `hinted` defaults to `true`; pass `{ hinted: false }` to use the unhinted
WOFF2 fonts instead.

```tsx
const yukino = Yukino({ hinted: false });
```

For the extended (wider) variant:

```tsx
import { YukinoExtended } from "@yukino.js/fonts/extended";

const yukinoExtended = YukinoExtended();

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={yukinoExtended.variable}>
      <body>{children}</body>
    </html>
  );
}
```

### CSS Variable

Each font exposes a CSS custom property:

- `Yukino` -- `--font-yukino`
- `YukinoExtended` -- `--font-yukino-extended`
- `Rico1` -- `--font-rico1`
- `Rico2` -- `--font-rico2`

Use them in your styles:

```css
code,
pre {
  font-family: var(--font-yukino);
}
```

## Font Weights and Styles

Both Yukino variants include:

- Regular (400, normal)
- Italic (400, italic)
- Bold (700, normal)
- Bold Italic (700, italic)

## Rico variant

**Rico** is a Latin-only handwritten display typeface (no CJK coverage), drawn
in two cuts and available from the `./rico` subpath:

```tsx
import { Rico1, Rico2 } from "@yukino.js/fonts/rico";
```

The two cuts ship as Regular (400) TrueType faces with `ui-sans-serif` /
`system-ui` fallbacks, exposed as `--font-rico1` and `--font-rico2`.

A live intro / type-tester browser (switch Rico 1 <-> Rico 2, persistence via
jotai) is deployed with GitHub Pages:
<https://hangtiancheng.github.io/yukino-fonts/>

## Package exports

| Subpath      | Exports                       |
| ------------ | ----------------------------- |
| `.`          | `Yukino` (Iosevka-based mono) |
| `./extended` | `YukinoExtended` (wider mono) |
| `./rico`     | `Rico1`, `Rico2` (sans-serif) |
| `./Yukino/*` | Raw Yukino font files         |
| `./Rico/*`   | Raw Rico font files           |

## Development

| Script           | Purpose                                                                   |
| ---------------- | ------------------------------------------------------------------------- |
| `pnpm build:lib` | Vite lib-mode build of the font package into `build/` (+ tsc for `.d.ts`) |
| `pnpm dev`       | Dev server for the browser (`src/browser/`)                               |
| `pnpm build`     | Type-check + production build of the browser into `dist/`                 |
| `pnpm preview`   | Serve the built browser                                                   |

A single `vite.config.ts` serves both builds: the default mode builds the browser
app, and `vite build --mode lib` builds the font package (ESM entries plus
verbatim font assets).

The browser is built with [lit](https://lit.dev) +
[`@yukino.js/lit-jsx`](https://www.npmjs.com/package/@yukino.js/lit-jsx) +
Tailwind CSS 4 + jotai (`atomWithStorage` persists the active face, tester
size and sample text to localStorage). `.github/workflows/ci.yml` builds the
package and browser, then deploys `dist/` to GitHub Pages on pushes to
`main`.
