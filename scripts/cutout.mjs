import sharp from "sharp";
import { mkdir, copyFile, access } from "node:fs/promises";
import path from "node:path";

// The generated layer art ships with a painted "transparency checkerboard"
// instead of a real alpha channel. Flood fill from the borders so interior
// highlights (sesame seeds, cheese sheen) are never mistaken for background.

const IMAGES = [
  "layer-top-bun.png",
  "layer-sauce.png",
  "layer-greens.png",
  "layer-cheese.png",
  "layer-patty.png",
  "layer-bottom-bun.png",
  "burger-double.png",
];

const DIR = path.resolve("public/images");
// Kept outside public/ so the uncut originals never ship to production.
const RAW = path.resolve("assets/raw");

const LIGHT_MIN = 118;
const DARK_MAX = 62;
const SAT_MAX = 46;
const FEATHER = 1.1;

// Art comes back on either a light or a black backdrop depending on the prompt,
// so pick the predicate from the corners rather than hardcoding one polarity.
function backgroundTest(data, width, height, channels) {
  const corners = [
    0,
    (width - 1) * channels,
    (height - 1) * width * channels,
    ((height - 1) * width + width - 1) * channels,
  ];
  const avg =
    corners.reduce(
      (sum, p) => sum + Math.max(data[p], data[p + 1], data[p + 2]),
      0
    ) / corners.length;

  if (avg <= DARK_MAX) {
    return (r, g, b) =>
      Math.max(r, g, b) <= DARK_MAX && Math.max(r, g, b) - Math.min(r, g, b) <= SAT_MAX;
  }
  return (r, g, b) =>
    Math.max(r, g, b) >= LIGHT_MIN && Math.max(r, g, b) - Math.min(r, g, b) <= SAT_MAX;
}

async function ensureRaw(name) {
  const raw = path.join(RAW, name);
  try {
    await access(raw);
  } catch {
    await copyFile(path.join(DIR, name), raw);
  }
  return raw;
}

async function cutout(name) {
  const source = await ensureRaw(name);
  const image = sharp(source).ensureAlpha();
  const { data, info } = await image
    .raw()
    .toBuffer({ resolveWithObject: true });

  const { width, height, channels } = info;
  const isBackground = backgroundTest(data, width, height, channels);
  const keep = new Uint8Array(width * height).fill(1);
  const queue = [];

  const visit = (x, y) => {
    if (x < 0 || y < 0 || x >= width || y >= height) return;
    const i = y * width + x;
    if (!keep[i]) return;
    const p = i * channels;
    if (!isBackground(data[p], data[p + 1], data[p + 2])) return;
    keep[i] = 0;
    queue.push(x, y);
  };

  for (let x = 0; x < width; x++) {
    visit(x, 0);
    visit(x, height - 1);
  }
  for (let y = 0; y < height; y++) {
    visit(0, y);
    visit(width - 1, y);
  }

  while (queue.length) {
    const y = queue.pop();
    const x = queue.pop();
    visit(x + 1, y);
    visit(x - 1, y);
    visit(x, y + 1);
    visit(x, y - 1);
  }

  const mask = Buffer.alloc(width * height);
  for (let i = 0; i < keep.length; i++) mask[i] = keep[i] ? 255 : 0;

  // sharp re-expands single channel raw input, so read the real stride back.
  const { data: softMask, info: maskInfo } = await sharp(mask, {
    raw: { width, height, channels: 1 },
  })
    .blur(FEATHER)
    .raw()
    .toBuffer({ resolveWithObject: true });

  for (let i = 0; i < keep.length; i++) {
    data[i * channels + 3] = softMask[i * maskInfo.channels];
  }

  await sharp(data, { raw: { width, height, channels } })
    .png({ compressionLevel: 9 })
    .toFile(path.join(DIR, name));

  const cleared = keep.reduce((n, v) => n + (v ? 0 : 1), 0);
  const pct = ((cleared / keep.length) * 100).toFixed(1);
  console.log(`${name}: cleared ${pct}% of pixels`);
}

await mkdir(RAW, { recursive: true });
for (const name of IMAGES) {
  await cutout(name);
}
