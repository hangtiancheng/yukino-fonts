import { copyFiles, yukinoFiles } from "./assets.ts";
await copyFiles(yukinoFiles, "src/yukino", "build/yukino");
await copyFiles(
  ["Rico_1-Regular.ttf", "Rico_2-Regular.ttf"],
  "src/rico",
  "build/rico",
);
