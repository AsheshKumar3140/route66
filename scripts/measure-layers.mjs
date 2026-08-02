// Reports where the visible food actually sits inside each layer PNG, so the
// stacked offsets in LAYER_STAGE can be derived instead of guessed.
import sharp from "sharp";
import path from "node:path";

const DIR = path.resolve("public/images");
const FILES = [
  "burger-double.png",
  "layer-top-bun.png",
  "layer-sauce.png",
  "layer-cheese.png",
  "layer-patty.png",
  "layer-greens.png",
  "layer-bottom-bun.png",
];

const ALPHA_MIN = 40;

for (const file of FILES) {
  const { data, info } = await sharp(path.join(DIR, file))
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const { width, height, channels } = info;
  let top = height;
  let bottom = -1;
  let left = width;
  let right = -1;

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      if (data[(y * width + x) * channels + 3] < ALPHA_MIN) continue;
      if (y < top) top = y;
      if (y > bottom) bottom = y;
      if (x < left) left = x;
      if (x > right) right = x;
    }
  }

  const boxW = right - left + 1;
  const boxH = bottom - top + 1;
  const pct = (n) => (n / height).toFixed(4);

  console.log(
    [
      file.padEnd(22),
      `frame=${width}x${height}`,
      `top=${pct(top)}`,
      `bottom=${pct(bottom)}`,
      `h=${pct(boxH)}`,
      `w=${(boxW / width).toFixed(4)}`,
      `cy=${pct(top + boxH / 2)}`,
    ].join("  ")
  );
}
