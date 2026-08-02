import sharp from "sharp";
import { readdir, rename, unlink } from "node:fs/promises";
import path from "node:path";

// Generated plates come back around 2.5MB each. next/image still re-encodes on
// request, but keeping multi-megabyte sources in the repo slows dev and git for
// no gain, so downscale them in place.

const DIR = path.resolve("public/images");
const MAX_WIDTH = 1600;

const files = (await readdir(DIR)).filter(
  (f) => f.startsWith("gallery-") && f.endsWith(".jpg")
);

for (const file of files) {
  const src = path.join(DIR, file);
  const tmp = path.join(DIR, `.tmp-${file}`);
  const before = (await sharp(src).metadata()).size ?? 0;

  const info = await sharp(src)
    .resize({ width: MAX_WIDTH, withoutEnlargement: true })
    .jpeg({ quality: 80, mozjpeg: true })
    .toFile(tmp);

  await unlink(src);
  await rename(tmp, src);
  console.log(
    `${file}: ${(before / 1024).toFixed(0)} KB -> ${(info.size / 1024).toFixed(0)} KB (${info.width}px)`
  );
}
