// Measures how far the seared 66 shield is tilted in a given image, so the
// hero's landing rotation can be derived from the artwork instead of guessed.
//
// The shield is a closed dark outline that tapers to a single point at the
// bottom, so the line from its centroid to that tip is a reliable read of its
// orientation. Angles are clockwise-positive, matching CSS rotate().
//
//   node scripts/shield-angle.mjs <file> <x0> <x1> <y0> <y1>
import sharp from "sharp";
import path from "node:path";

const [file, x0 = 0.25, x1 = 0.78, y0 = 0.13, y1 = 0.5] = process.argv.slice(2);
const DARK_MAX = 110;

const { data, info } = await sharp(path.resolve("public/images", file))
  .ensureAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });

const { width, height, channels } = info;
const bx0 = Math.round(x0 * width);
const bx1 = Math.round(x1 * width);
const by0 = Math.round(y0 * height);
const by1 = Math.round(y1 * height);

const dark = [];
for (let y = by0; y < by1; y++) {
  for (let x = bx0; x < bx1; x++) {
    const i = (y * width + x) * channels;
    if (data[i + 3] < 128) continue;
    const lum = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
    if (lum < DARK_MAX) dark.push([x, y]);
  }
}

if (!dark.length) {
  console.log(`${file}: no dark pixels found in region`);
  process.exit(1);
}

const cx = dark.reduce((s, p) => s + p[0], 0) / dark.length;
const cy = dark.reduce((s, p) => s + p[1], 0) / dark.length;

// The tip: median x across the lowest rows, so a stray speck cannot swing it.
let maxY = 0;
for (const [, y] of dark) if (y > maxY) maxY = y;
const tipRows = dark.filter((p) => p[1] >= maxY - Math.round(height * 0.012));
const tipXs = tipRows.map((p) => p[0]).sort((a, b) => a - b);
const tipX = tipXs[Math.floor(tipXs.length / 2)];
const tipY = tipRows.reduce((s, p) => s + p[1], 0) / tipRows.length;

// Rotating clockwise swings a point below the centroid to the left, so the
// clockwise tilt is atan2(-dx, dy).
const deg = (Math.atan2(-(tipX - cx), tipY - cy) * 180) / Math.PI;

console.log(
  [
    file.padEnd(22),
    `px=${dark.length}`,
    `centroid=${cx.toFixed(1)},${cy.toFixed(1)}`,
    `tip=${tipX},${tipY.toFixed(1)}`,
    `tilt=${deg.toFixed(2)}deg cw`,
  ].join("  ")
);
