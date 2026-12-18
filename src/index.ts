import localFont from "next/font/local";

export type YukinoOptions = {
  hinted?: boolean;
};

const hintedYukino = localFont({
  src: [
    {
      path: "./yukino/WOFF2/Yukino-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./yukino/WOFF2/Yukino-Italic.woff2",
      weight: "400",
      style: "italic",
    },
    {
      path: "./yukino/WOFF2/Yukino-Bold.woff2",
      weight: "700",
      style: "normal",
    },
    {
      path: "./yukino/WOFF2/Yukino-BoldItalic.woff2",
      weight: "700",
      style: "italic",
    },
  ],
  variable: "--font-yukino",
  fallback: [
    "Maple Mono",
    "Menlo",
    "Cascadia Code",
    "Liberation Mono",
    "DejaVu Sans Mono",
    "monospace",
  ],
});

const unhintedYukino = localFont({
  src: [
    {
      path: "./yukino/WOFF2-Unhinted/Yukino-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./yukino/WOFF2-Unhinted/Yukino-Italic.woff2",
      weight: "400",
      style: "italic",
    },
    {
      path: "./yukino/WOFF2-Unhinted/Yukino-Bold.woff2",
      weight: "700",
      style: "normal",
    },
    {
      path: "./yukino/WOFF2-Unhinted/Yukino-BoldItalic.woff2",
      weight: "700",
      style: "italic",
    },
  ],
  variable: "--font-yukino",
  fallback: [
    "Maple Mono",
    "Menlo",
    "Cascadia Code",
    "Liberation Mono",
    "DejaVu Sans Mono",
    "monospace",
  ],
});

export const Yukino = ({ hinted = true }: YukinoOptions = {}) =>
  hinted ? hintedYukino : unhintedYukino;
