// Prints the horizontal extent of a PNG's opaque pixels row by row, so the
// assembled hero and the stacked layer set can be matched by silhouette shape
// rather than by bounding box alone. Dev tool: node scripts/profile-silhouette.mjs <file>
import sharp from "sharp";
import path from "node:path";

const file = process.argv[2] ?? "burger-double.png";
const STEP = Number(process.argv[3] ?? 24);
const ALPHA_MIN = 40;

const { data, info } = await sharp(path.resolve("public/images", file))
  .ensureAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });

const { width, height, channels } = info;
console.log(`${file}  ${width}x${height}`);
console.log("yFrac\tleftFrac\trightFrac\twidthFrac");

for (let y = 0; y < height; y += STEP) {
  let left = -1;
  let right = -1;
  for (let x = 0; x < width; x++) {
    if (data[(y * width + x) * channels + 3] < ALPHA_MIN) continue;
    if (left < 0) left = x;
    right = x;
  }
  if (left < 0) continue;
  console.log(
    [
      (y / height).toFixed(3),
      (left / width).toFixed(3),
      (right / width).toFixed(3),
      ((right - left + 1) / width).toFixed(3),
    ].join("\t")
  );
}
