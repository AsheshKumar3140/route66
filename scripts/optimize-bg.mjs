import sharp from "sharp";
import path from "node:path";

// Full-bleed backdrops are art-directed with <picture>, which bypasses
// next/image, so they are resized and re-encoded here instead.

const DIR = path.resolve("public/images");

const JOBS = [
  { from: "anatomy-bg.jpg", to: "anatomy-bg.webp", width: 1920 },
  { from: "anatomy-bg-portrait.jpg", to: "anatomy-bg-portrait.webp", width: 900 },
  { from: "hero-plate.jpg", to: "hero-plate.webp", width: 1920 },
  { from: "hero-plate-portrait.jpg", to: "hero-plate-portrait.webp", width: 900 },
];

for (const job of JOBS) {
  const out = path.join(DIR, job.to);
  const info = await sharp(path.join(DIR, job.from))
    .resize({ width: job.width, withoutEnlargement: true })
    .webp({ quality: 72 })
    .toFile(out);
  console.log(`${job.to}: ${info.width}x${info.height} ${(info.size / 1024).toFixed(0)} KB`);
}
