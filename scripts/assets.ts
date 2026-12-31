import { copyFile, mkdir } from "node:fs/promises";
import { dirname, join } from "node:path";

export const yukinoFiles: string[] = [];
for (const suffix of ["", "-Unhinted"]) {
  yukinoFiles.push(`Yukino${suffix}.css`);
  for (const format of ["TTF", "WOFF2"]) {
    for (const width of ["", "Extended"]) {
      for (const style of ["", "Bold", "Italic", "BoldItalic"]) {
        yukinoFiles.push(
          `${format}${suffix}/Yukino-${width + style || "Regular"}.${format.toLowerCase()}`,
        );
      }
    }
  }
}
export async function copyFiles(
  files: readonly string[],
  from: string,
  to: string,
) {
  for (const file of files) {
    const target = join(to, file);
    await mkdir(dirname(target), { recursive: true });
    await copyFile(join(from, file), target);
  }
}
