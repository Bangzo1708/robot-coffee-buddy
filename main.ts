// Tiny Robot Coffee Buddy Art Jam — entry runner.
// Copies the bundled artwork (entry.png, next to this file) to /output/entry.png.
// No network access, no secrets: the image is a local asset in this repo.

import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");
const outDir = "/output";
const dest = join(outDir, "entry.png");
const MAX_BYTES = 1_048_576;
const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

if (!existsSync(source)) {
  console.error(`Missing asset: ${source}`);
  process.exit(1);
}

// Validate the asset is really a PNG before writing anything: read the
// first 8 bytes and compare them against the PNG magic bytes
// (89 50 4E 47 0D 0A 1A 0A). A non-PNG file is refused and no output is written.
const header = readFileSync(source).subarray(0, 8);
if (header.length < 8 || !header.equals(PNG_MAGIC)) {
  throw new Error(
    `Invalid asset: ${source} is not a PNG file ` +
      `(expected magic bytes 89 50 4E 47 0D 0A 1A 0A, ` +
      `got ${header.toString("hex") || "(empty)"}); refusing to write output.`,
  );
}

mkdirSync(outDir, { recursive: true });
copyFileSync(source, dest);

const { size } = statSync(dest);
if (size > MAX_BYTES) {
  throw new Error(
    `Output too large: ${dest} is ${size} bytes, ` +
      `exceeding the 1,048,576 byte limit; refusing to keep an oversized entry.`,
  );
}
console.log(`Wrote ${dest} (${size} bytes)`);
