import { chromium } from "playwright-core";
import { mkdirSync } from "node:fs";
const live = process.argv.includes("live");
const base =
  process.env.BASE_URL ||
  (live ? "https://paulosantana-design.github.io" : "http://127.0.0.1:4173") +
    "/foundey-challenge/";
const dir = process.env.REVIEW_DIR || "review";
mkdirSync(dir, { recursive: true });
const browser = await chromium.launch({ channel: "chrome", headless: true });
if (!live && (process.argv.length === 2 || process.argv.includes("doc"))) {
  const detail = await browser.newPage({
    viewport: { width: 1150, height: 820 },
    deviceScaleFactor: 2,
    reducedMotion: "reduce",
  });
  await detail.goto(base + "site/");
  await detail.getByRole("button", { name: "Team tasks", exact: true }).click();
  await detail.evaluate(() => document.fonts.ready);
  const panel = detail
    .locator("section.panel")
    .filter({
      has: detail.getByRole("heading", { name: "Tasks", exact: true }),
    });
  await panel.screenshot({
    path: "public/task-handoff.png",
    animations: "disabled",
    omitBackground: true,
    style: `
      :is(html, body, div, main):has(section.panel .taskControls) { background: transparent !important; }
      section.panel:has(.taskControls) { box-shadow: none !important; }
    `,
  });
  await detail.locator(".summaries").screenshot({
    path: "public/shift-counts.png", omitBackground: true,
    style: `:is(html, body, div, main):has(.summaries) { background: transparent !important; }
      .summaries .summary { box-shadow: none !important; }`,
  });
  await detail.setViewportSize({width: 1150, height: 700});
  await panel.getByRole("button", {name:"Review", exact:true}).first().click();
  await detail.locator(".reviewDrawer").screenshot({
    path: "public/order-review.png", animations:"disabled", omitBackground:true,
    style: `html, body { background: transparent !important; }
      body > #root .ops { visibility: hidden; }
      .reviewDrawer { visibility: visible; box-shadow: none !important; }
      .reviewDrawer::backdrop { background: transparent !important; }`,
  });
  await detail.close();
}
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
  if (name === "doc" && !live) {
    for (const asset of ["task-handoff.png", "shift-counts.png", "order-review.png"]) await page.route("**/" + asset, (route) =>
      route.fulfill({
        path: "public/" + asset,
        contentType: "image/png",
      }),
    );
    await page.reload();
    await page.evaluate(() => document.fonts.ready);
  }
  await page.evaluate(() =>
    Promise.all(Array.from(document.images, (img) => img.decode())),
  );
  if (!path) await page.locator(".parcel.ready").waitFor();
  await page.screenshot({ path: dir + "/" + name + ".png", fullPage: true });
  if (name === "doc" && !live) {
    await page.evaluate(() => { document.title = "Amazon Fulfillment | Senior Product Designer Challenge | Paulo Santana"; });
    await page.pdf({
      tagged: true,
      path: "public/fulfillment.pdf",
      printBackground: true,
      preferCSSPageSize: true,
    });
  }
}
await browser.close();
