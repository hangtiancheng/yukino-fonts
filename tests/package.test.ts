import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { registerHooks } from "node:module";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { yukinoFiles } from "../scripts/assets.ts";

const name = "@yukino.js/fonts";
type FontOptions = {
  variable: string;
  src: { weight: string; style: string; path: string }[];
};
type FontLoader = (options?: { hinted?: boolean }) => FontOptions;

const read = (file: string) => readFileSync(file, "utf8");

test("all published assets match source files and resolve through public exports", () => {
  for (const [family, files] of Object.entries({
    Yukino: yukinoFiles,
    Rico: ["Rico_1-Regular.ttf", "Rico_2-Regular.ttf"],
  })) {
    const dir = family.toLowerCase();
    const actual = readdirSync("src/" + dir, {
      recursive: true,
      encoding: "utf8",
    })
      .filter((f) => /\.(ttf|woff2|css)$/.test(f))
      .map((f) => f.replaceAll("\\", "/"));
    assert.deepEqual(actual.sort(), [...files].sort());
    for (const file of files) {
      const target = fileURLToPath(
        import.meta.resolve(`${name}/${family}/${file}`),
      );
      const bytes = readFileSync(target);
      assert.ok(bytes.equals(readFileSync(`src/${dir}/${file}`)), file);
      if (file.endsWith(".css")) {
        const urls = Array.from(
          bytes.toString().matchAll(/url\("([^"]+)"\)/g),
          (m) => m[1],
        );
        assert.deepEqual(
          urls.sort(),
          files
            .filter(
              (f) =>
                !f.endsWith(".css") &&
                f.includes("Unhinted") === file.includes("Unhinted"),
            )
            .sort(),
        );
      } else
        assert.equal(
          bytes.readUInt32BE(),
          file.endsWith(".woff2") ? 0x774f4632 : 0x10000,
        );
    }
  }
});

test("Next.js entries select the correct width, hinting, style and weight", async () => {
  // Inspect the static loader arguments without invoking Next's compiler.
  const hook = registerHooks({
    resolve(id, context, next) {
      if (id === "next/font/local")
        return {
          shortCircuit: true,
          url: "data:text/javascript,export default options=>options",
        };
      return next(id, context);
    },
  });
  try {
    const { Yukino }: { Yukino: FontLoader } = await import(name);
    const { YukinoExtended }: { YukinoExtended: FontLoader } = await import(
      name + "/extended"
    );
    const { Rico1, Rico2 }: { Rico1: FontOptions; Rico2: FontOptions } =
      await import(name + "/rico");
    for (const [font, width] of [
      [Yukino, ""],
      [YukinoExtended, "Extended"],
    ] as const) {
      assert.equal(font(), font({ hinted: true }));
      for (const hinted of [true, false]) {
        const face = font({ hinted });
        assert.equal(
          face.variable,
          width ? "--font-yukino-extended" : "--font-yukino",
        );
        assert.equal(face.src.length, 4);
        for (const weight of ["400", "700"])
          for (const style of ["normal", "italic"]) {
            const variant =
              width +
              (weight === "700" ? "Bold" : "") +
              (style === "italic" ? "Italic" : "");
            const path = `./yukino/WOFF2${hinted ? "" : "-Unhinted"}/Yukino-${variant || "Regular"}.woff2`;
            assert.equal(
              face.src.find((f) => f.weight === weight && f.style === style)
                ?.path,
              path,
            );
            readFileSync("build/" + path);
          }
      }
    }
    for (const [id, font] of [
      [1, Rico1],
      [2, Rico2],
    ] as const) {
      assert.equal(font.variable, "--font-rico" + id);
      assert.deepEqual(font.src, [
        {
          path: `./rico/Rico_${id}-Regular.ttf`,
          weight: "400",
          style: "normal",
        },
      ]);
    }
    for (const entry of ["index", "extended", "rico"])
      assert.match(read("build/" + entry + ".d.ts"), /export declare const/);
  } finally {
    hook.deregister();
  }
});

test("Pages HTML resolves every local script, stylesheet and theme icon", () => {
  const html = read("dist/index.html");
  for (const [, url] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    assert.ok(url);
    assert.ok(url.startsWith("/yukino-fonts/"), url);
    readFileSync(url.replace("/yukino-fonts/", "dist/"));
  }
});
