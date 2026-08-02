import puppeteer from "puppeteer-core";
import { mkdir } from "node:fs/promises";
import path from "node:path";

// Screenshots the pinned hero across its scroll so the handoff can be checked
// by eye. Not part of the build; run manually with the dev server up.

const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const URL = process.env.URL ?? "http://localhost:3000";
const OUT = path.resolve("assets/shots");

// isMobile/hasTouch emulation is deliberately off: capturing under device
// metrics override re-lays-out the page mid-capture and desyncs the pin, which
// looks like a broken pin in the image. Width alone drives the breakpoints.
const VIEWPORTS = [
  { name: "desktop", width: 1440, height: 900 },
  { name: "mobile", width: 390, height: 844 },
];

const STOPS = [0, 0.3, 0.55, 0.75, 1];

await mkdir(OUT, { recursive: true });

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: "new",
  args: ["--hide-scrollbars"],
});

for (const vp of VIEWPORTS) {
  const page = await browser.newPage();
  await page.setViewport({
    width: vp.width,
    height: vp.height,
    deviceScaleFactor: 1,
  });
  await page.goto(URL, { waitUntil: "networkidle0", timeout: 60000 });
  // Outlast the loading overlay, then let ScrollTrigger settle on a final
  // layout — measuring before that gives a pin distance that is already stale.
  await new Promise((r) => setTimeout(r, 4000));

  // The pin distance lives in the spacer's bottom padding, so read it rather
  // than assuming the end value.
  const pinPx = await page.evaluate(() => {
    const s = document.querySelector(".pin-spacer");
    return s ? parseFloat(getComputedStyle(s).paddingBottom) : 0;
  });

  for (const stop of STOPS) {
    await page.evaluate((y) => window.scrollTo(0, y), Math.round(pinPx * stop));
    await new Promise((r) => setTimeout(r, 1500));
    const file = path.join(OUT, `${vp.name}-${Math.round(stop * 100)}.png`);
    await page.screenshot({ path: file, captureBeyondViewport: false });
  }
  console.log(`${vp.name}: pin distance ${Math.round(pinPx)}px`);

  await page.close();
}

await browser.close();
console.log(`saved to ${OUT}`);
