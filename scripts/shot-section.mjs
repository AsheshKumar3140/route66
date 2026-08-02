import puppeteer from "puppeteer-core";

const id = process.argv[2] ?? "gallery";
const width = Number(process.argv[3] ?? 1440);
const height = Number(process.argv[4] ?? 900);

const browser = await puppeteer.launch({
  channel: "chrome",
  headless: "new",
  args: ["--no-sandbox"],
});
const page = await browser.newPage();
await page.setViewport({ width, height, deviceScaleFactor: 1 });
await page.goto("http://localhost:3000", { waitUntil: "networkidle0" });
await new Promise((r) => setTimeout(r, 3500));

const el = await page.$(`#${id}`);
if (!el) throw new Error(`no #${id} on page`);
await el.scrollIntoView();
await new Promise((r) => setTimeout(r, 1500));

const out = `shots/section-${id}-${width}.png`;
await el.screenshot({ path: out });
console.log(out);
await browser.close();
