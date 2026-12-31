import localFont from "next/font/local";

export type YukinoExtendedOptions = {
  hinted?: boolean;
};

const hintedYukinoExtended = localFont({
  src: [
    {
      path: "./yukino/WOFF2/Yukino-Extended.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./yukino/WOFF2/Yukino-ExtendedItalic.woff2",
      weight: "400",
      style: "italic",
    },
    {
      path: "./yukino/WOFF2/Yukino-ExtendedBold.woff2",
      weight: "700",
      style: "normal",
    },
    {
      path: "./yukino/WOFF2/Yukino-ExtendedBoldItalic.woff2",
      weight: "700",
      style: "italic",
    },
  ],
  variable: "--font-yukino-extended",
  fallback: [
    "Maple Mono",
    "Menlo",
    "Cascadia Code",
    "Liberation Mono",
    "DejaVu Sans Mono",
    "monospace",
  ],
});

const unhintedYukinoExtended = localFont({
  src: [
    {
      path: "./yukino/WOFF2-Unhinted/Yukino-Extended.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./yukino/WOFF2-Unhinted/Yukino-ExtendedItalic.woff2",
      weight: "400",
      style: "italic",
    },
    {
      path: "./yukino/WOFF2-Unhinted/Yukino-ExtendedBold.woff2",
      weight: "700",
      style: "normal",
    },
    {
      path: "./yukino/WOFF2-Unhinted/Yukino-ExtendedBoldItalic.woff2",
      weight: "700",
      style: "italic",
    },
  ],
  variable: "--font-yukino-extended",
  fallback: [
    "Maple Mono",
    "Menlo",
    "Cascadia Code",
    "Liberation Mono",
    "DejaVu Sans Mono",
    "monospace",
  ],
});

export const YukinoExtended = ({
  hinted = true,
}: YukinoExtendedOptions = {}) =>
  hinted ? hintedYukinoExtended : unhintedYukinoExtended;
