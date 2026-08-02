import puppeteer from "puppeteer-core";

const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const URL = process.env.URL ?? "http://localhost:3000";

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: "new",
  args: ["--hide-scrollbars"],
});

for (const vp of [
  { name: "desktop", width: 1440, height: 900, isMobile: false },
  { name: "mobile", width: 390, height: 844, isMobile: true },
]) {
  const page = await browser.newPage();
  await page.setViewport({
    width: vp.width,
    height: vp.height,
    isMobile: vp.isMobile,
    hasTouch: vp.isMobile,
    deviceScaleFactor: 1,
  });
  await page.goto(URL, { waitUntil: "networkidle0", timeout: 60000 });
  await new Promise((r) => setTimeout(r, 3500));

  const spacer = await page.evaluate(() => {
    const s = document.querySelector(".pin-spacer");
    const sec = document.querySelector("#top");
    return {
      spacerH: s ? Math.round(s.getBoundingClientRect().height) : null,
      spacerPadding: s ? getComputedStyle(s).padding : null,
      sectionH: sec ? Math.round(sec.getBoundingClientRect().height) : null,
      innerH: window.innerHeight,
      spacerCount: document.querySelectorAll(".pin-spacer").length,
    };
  });
  console.log(`\n${vp.name}`, JSON.stringify(spacer));

  for (const y of [0, 200, 400, 700, 1000, 1400, 1800]) {
    const row = await page.evaluate((target) => {
      window.scrollTo(0, target);
      return new Promise((res) =>
        setTimeout(() => {
          const sec = document.querySelector("#top");
          const r = sec.getBoundingClientRect();
          const whole = document.querySelector(".hero-whole");
          const wr = whole ? getComputedStyle(whole).opacity : null;
          res({
            scrollY: Math.round(window.scrollY),
            sectionTop: Math.round(r.top),
            wholeOpacity: wr,
          });
        }, 700)
      );
    }, y);
    console.log(
      `  scrollY=${row.scrollY}  sectionTop=${row.sectionTop}  wholeOpacity=${row.wholeOpacity}`
    );
  }

  await page.close();
}

await browser.close();
