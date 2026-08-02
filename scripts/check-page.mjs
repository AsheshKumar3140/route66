import puppeteer from "puppeteer-core";

const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const URL = process.env.URL ?? "http://localhost:3000";

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: "new",
  args: ["--hide-scrollbars"],
});

const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });

page.on("console", (m) => {
  if (["error", "warning"].includes(m.type())) {
    console.log(`[console:${m.type()}] ${m.text()}`);
  }
});
page.on("pageerror", (e) => console.log(`[pageerror] ${e.message}`));
page.on("requestfailed", (r) =>
  console.log(`[failed] ${r.url()} :: ${r.failure()?.errorText}`)
);
page.on("response", (r) => {
  if (r.status() >= 400) console.log(`[http ${r.status()}] ${r.url()}`);
});

await page.goto(URL, { waitUntil: "networkidle0", timeout: 60000 });
await new Promise((r) => setTimeout(r, 4000));

const state = await page.evaluate(() => {
  const main = document.querySelector("main");
  return {
    title: document.title,
    mainOpacity: main ? getComputedStyle(main).opacity : null,
    bodyText: document.body.innerText.slice(0, 200),
    docHeight: document.documentElement.scrollHeight,
    overlay: !!document.querySelector('[aria-busy="true"]'),
    imgBroken: [...document.images]
      .filter((i) => i.complete && i.naturalWidth === 0)
      .map((i) => i.currentSrc || i.src),
  };
});
console.log(JSON.stringify(state, null, 2));

await page.screenshot({ path: "assets/shots/check.png" });
await browser.close();
