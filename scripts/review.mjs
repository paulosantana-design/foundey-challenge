import { chromium } from "playwright-core";
import { mkdirSync } from "node:fs";
const live = process.argv.includes("live");
const base =
  (live ? "https://paulosantana-design.github.io" : "http://127.0.0.1:4173") +
  "/foundey-challenge/";
const dir = process.env.REVIEW_DIR || "review";
mkdirSync(dir, { recursive: true });
const browser = await chromium.launch({ channel: "chrome", headless: true });
const page = await browser.newPage({ reducedMotion: "reduce" });
page.on("pageerror", (e) => console.error(e));
for (const [name, path, width, height, dark] of [
  ["home", "", 1440, 900],
  ["work", "site/", 1440, 900],
  ["small", "", 390, 844],
  ["queue", "site/", 390, 844],
  ["catalog", "design-system/", 1366, 880],
  ["component", "design-system/button/", 1366, 920, true],
  ["doc", "documentation/", 1280, 850],
  ["smallDS", "design-system/badge/", 390, 844, true],
]) {
  if (process.argv.length > 2 && !process.argv.includes(name)) continue;
  await page.setViewportSize({ width, height });
  await page.goto(base + path);
  if (
    await page.evaluate(
      (dark) => document.documentElement.classList.contains("dark") !== dark,
      !!dark,
    )
  )
    await page
      .getByRole("button", { name: dark ? "Dark" : "Light", exact: true })
      .click();
  await page.locator("main").waitFor({ timeout: 6000 });
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(() =>
    Promise.all(Array.from(document.images, (img) => img.decode())),
  );
  if (!path) await page.locator(".parcel.ready").waitFor();
  await page.screenshot({ path: dir + "/" + name + ".png", fullPage: true });
  if (name === "doc" && !live) {
    await page
      .locator(".paper footer a")
      .evaluate(
        (a) =>
          (a.href =
            "https://paulosantana-design.github.io/foundey-challenge/site/"),
      );
    await page.pdf({
      path: "public/fulfillment.pdf",
      printBackground: true,
      preferCSSPageSize: true,
    });
  }
}
await browser.close();
