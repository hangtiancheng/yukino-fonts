#!/usr/bin/env node
import { spawnSync } from "node:child_process";
import { copyFile, mkdtemp, rename, rm } from "node:fs/promises";
import { join } from "node:path";
import { copyFiles, yukinoFiles } from "./scripts/assets.ts";

const root = import.meta.dirname;
function run(command: string, args: string[], cwd = root) {
  const result = spawnSync(command, args, {
    cwd,
    stdio: "inherit",
    shell: process.platform === "win32",
  });
  if (result.error) throw result.error;
  if (result.status !== 0)
    throw new Error(`${command} failed (${result.signal ?? result.status})`);
}

run("ttfautohint", ["--version"]);
const work = await mkdtemp(join(root, ".iosevka-"));
const source = join(work, "source");
const staged = join(work, "staged");
const previous = join(work, "previous");
const destination = join(root, "src/yukino");
let preserve = false;
try {
  run(
    "git",
    [
      "clone",
      "--depth=1",
      "--branch",
      "v34.8.1",
      "https://github.com/be5invis/Iosevka.git",
      "source",
    ],
    work,
  );
  await copyFile(
    join(root, "build.toml"),
    join(source, "private-build-plans.toml"),
  );
  run("npm", ["ci"], source);
  run("npm", ["run", "build", "--", "contents::Yukino"], source);
  await copyFiles(yukinoFiles, join(source, "dist/Yukino"), staged);
  await rename(destination, previous);
  try {
    await rename(staged, destination);
  } catch (error) {
    preserve = true;
    await rename(previous, destination);
    preserve = false;
    throw error;
  }
} finally {
  if (preserve) console.error("Recover the original fonts from", previous);
  else await rm(work, { recursive: true, force: true });
}
