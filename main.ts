// Cutest Kitten Picture Showdown — entry program.
//
// Reads the bundled kitten picture (assets/entry.png, next to this file),
// validates it is a whole 1024x1024 PNG under the 1 MiB gate, and writes
// a byte-identical copy to /output/entry.png.
//
// Deterministic: Node 22 standard library only — no network, no clock,
// no randomness. The output directory may be overridden with argv[2]
// for local testing.
import { createHash } from "node:crypto";
import {
  copyFileSync,
  existsSync,
  mkdirSync,
  readFileSync,
  statSync,
} from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_BYTES = 1048576;
const EXPECTED_WIDTH = 1024;
const EXPECTED_HEIGHT = 1024;
const PNG_MAGIC = Buffer.from([
  0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a,
]);
const IEND_TRAILER = Buffer.from([
  0x00, 0x00, 0x00, 0x00, 0x49, 0x45, 0x4e, 0x44,
  0xae, 0x42, 0x60, 0x82,
]);

const here = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(here, "assets", "entry.png");
const outDir = resolve(process.argv[2] ?? "/output");
const outPath = join(outDir, "entry.png");

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

if (!existsSync(sourcePath)) {
  fail(`source image not found: ${sourcePath}`);
}

const bytes = readFileSync(sourcePath);
if (bytes.length > MAX_BYTES) {
  fail(
    `source image is ${bytes.length} bytes, over the ${MAX_BYTES} byte gate`,
  );
}
if (bytes.length < 45 || !bytes.subarray(0, 8).equals(PNG_MAGIC)) {
  fail("source image is not a PNG (bad magic bytes)");
}
if (bytes.readUInt32BE(8) !== 13 || bytes.toString("latin1", 12, 16) !== "IHDR") {
  fail("source image has no IHDR chunk where expected");
}
const width = bytes.readUInt32BE(16);
const height = bytes.readUInt32BE(20);
if (width !== EXPECTED_WIDTH || height !== EXPECTED_HEIGHT) {
  fail(
    `source image is ${width}x${height}, expected ${EXPECTED_WIDTH}x${EXPECTED_HEIGHT}`,
  );
}
// IHDR layout: width (4) height (4) bit depth (1) colour type (1).
// Accept 8-bit truecolour (2), truecolour+alpha (6) and palette (3):
// the picture is stored palette-quantised to fit the 1 MiB gate.
const bitDepth = bytes[24];
const colourType = bytes[25];
if (bitDepth !== 8 || (colourType !== 2 && colourType !== 6 && colourType !== 3)) {
  fail(
    `source image has bit depth ${bitDepth} / colour type ${colourType}, expected 8-bit RGB, RGBA or palette`,
  );
}
if (!bytes.subarray(bytes.length - 12).equals(IEND_TRAILER)) {
  fail("source image is truncated (no IEND trailer)");
}

mkdirSync(outDir, { recursive: true });
copyFileSync(sourcePath, outPath);

const written = statSync(outPath);
const sha256 = createHash("sha256").update(bytes).digest("hex");

// Verify the copy we just wrote is byte-identical to the source.
const copied = readFileSync(outPath);
if (!copied.equals(bytes)) fail("written copy differs from source image");
if (written.size !== bytes.length) {
  fail("written copy size differs from source image");
}

console.log(`sha256=${sha256}`);
console.log(`dimensions=${width}x${height}`);
console.log(`bytes=${written.size}`);
console.log(`output=${outPath}`);
