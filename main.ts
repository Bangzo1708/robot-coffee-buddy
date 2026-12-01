// Tiny Robot Coffee Buddy Art Jam — entry runner.
// Copies the bundled artwork (entry.png, next to this file) to /output/entry.png.
// No network access, no secrets: the image is a local asset in this repo.

import { copyFileSync, existsSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");
const outDir = "/output";
const dest = join(outDir, "entry.png");

if (!existsSync(source)) {
  console.error(`Missing asset: ${source}`);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
copyFileSync(source, dest);

const { size } = statSync(dest);
console.log(`Wrote ${dest} (${size} bytes)`);
