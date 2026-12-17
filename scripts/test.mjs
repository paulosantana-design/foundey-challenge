import { chromium } from "playwright-core";
import assert from "node:assert/strict";
import { writeFileSync, mkdirSync } from "node:fs";
const root = process.env.BASE_URL || "http://127.0.0.1:4173/foundey-challenge/";
const browser = await chromium.launch({ channel: "chrome" });
const errors = [];
const samples = new Set();
try {
  for (const width of [1440, 390, 320]) {
    const p = await browser.newPage({
      viewport: { width, height: 880 },
      hasTouch: width < 500,
      reducedMotion: "reduce",
    });
    p.setDefaultTimeout(8000);
    p.on("pageerror", (e) => errors.push(e.message));
    p.on("response", (r) => {
      if (r.status() >= 400) errors.push(r.status() + " " + r.url());
    });
    const check = async () => {
      await p.evaluate(() => document.fonts.ready);
      assert(
        await p.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        "overflow " + p.url() + " " + width,
      );
    };
    const btn = (name) => p.getByRole("button", { name, exact: true }).first();
    const link = (name) => p.getByRole("link", { name, exact: true }).first();
    const click = async (target) =>
      width < 500 ? target.tap() : target.click();
    await p.goto(root);
    await check();
    assert.equal(await p.locator("nav a").count(), 4);
    await click(link("Site"));
    await btn("My tasks").waitFor();
    await click(btn("Team tasks"));
    await check();
    await click(btn("Review"));
    await btn("Start review").waitFor();
    await p.keyboard.press("Escape");
    await p.locator("dialog").waitFor({ state: "hidden" });
    await click(btn("Review"));
    await click(btn("Start review"));
    await click(btn("My tasks"));
    const claimed = p.locator(".ui-table tbody tr").filter({ hasText: "#4821" });
    await click(claimed.getByRole("button", { name: "Open", exact: true }));
    await click(btn("Finish review"));
    await click(btn("Next page"));
    assert.equal(await p.locator(".ui-table tbody tr").count(), 3);
    await p.getByRole("searchbox").fill("4821");
    await btn("View details").waitFor();
    await click(btn("Clear search"));
    for (const [path, name, content] of [
      ["reports", "Reports", ".record"],
      ["notifications", "Notifications", "tbody tr"],
      ["orders", "Orders", "tbody tr"],
      ["recent-activity", "Recent activity", ".record"],
      ["settings", "Settings", ".settingsSheet"],
      ["team-comms", "Team comms", "tbody tr"],
      ["", "Dashboard", ".summaryMetric"],
    ]) {
      if (await btn("Menu").isVisible()) await click(btn("Menu"));
      await click(p.getByRole("navigation", { name: "Operations" }).getByRole("link", { name, exact: true }));
      await p.getByRole("heading", { name, exact: true, level: 1 }).waitFor();
      await p.locator(content).first().waitFor();
      if (path === "reports") assert.match(await p.locator("main").innerText(), /Completed reviews/);
      await check();
      if (path === "recent-activity")
        assert.match(
          await p.locator(".record").first().innerText(),
          /finished reviewing Order #4821/,
        );
      if (path === "settings") {
        await click(btn("Reset sample shift"));
        const save = p.locator(".opsTitle").getByRole("button", { name: "Save changes" });
        assert(await save.isDisabled());
        await click(p.getByText("Compact", { exact: true }));
        assert(await save.isEnabled());
        await p.reload();
        assert(await p.getByRole("radio", { name: "Comfortable", exact: true }).isChecked());
        await p.getByLabel("First name", { exact: true }).fill("Sam");
        await click(p.getByText("Compact", { exact: true }));
        await click(save);
        await p.reload();
        assert(await p.getByRole("radio", { name: "Compact", exact: true }).isChecked());
        assert.equal(await p.getByLabel("First name", { exact: true }).inputValue(), "Sam");
        assert(await save.isDisabled());
      }
    }
    await p.goto(root + "documentation/");
    await p.locator("main").waitFor();
    await check();
    await p.goto(root + "design-system/");
    await p.getByRole("heading", { name: "Getting started", exact: true }).waitFor();
    await click(p.getByRole("link", { name: "component catalog", exact: true }));
    await p.locator(".gallery").waitFor();
    await check();
    assert.equal(await p.locator(".gallery a").count(), 10);
    await click(btn("Dark"));
    assert.equal(await p.locator("html").getAttribute("class"), "dark");
    const urls = await p
      .locator(".gallery a")
      .evaluateAll((els) => els.map((el) => el.href));
    for (const url of urls) {
      await p.goto(url);
      await p.locator(".playground").waitFor();
      await check();
      for (const b of await p.locator(".variants .ui-segments button").all()) {
        await click(b);
        await check();
        samples.add(await p.locator("pre").innerText());
      }
      if (url.endsWith("/dialog/")) {
        await click(btn("Open dialog"));
        await click(btn("Got it"));
      }
      if (url.endsWith("/button/")) {
        await click(btn("Save changes"));
        await btn("Saved").waitFor();
        await click(p.getByRole("switch", { name: "Disabled" }));
        assert(await btn("Save changes").isDisabled());
      }
    }
    await p.goto(root + "design-system/foundations/");
    await p.getByRole("heading", {name:"Foundations", exact:true}).waitFor();
    for (const name of ["Color", "Iconography", "Typography"]) assert(await p.getByRole("heading",{name,exact:true}).isVisible());
    assert.equal(await p.locator(".colorGrid > div").count(),18);
    await check();
    for (const [slug, name] of [["color","Color"],["iconography","Iconography"],["geometry","Shape and motion"],["typography","Typography"]]) {
      await p.goto(root + "design-system/foundations/" + slug + "/");
      await p.getByRole("heading", { name, exact:true, level:1 }).waitFor();
      await check();
    }
    console.log(width, "px passed");
    await p.close();
  }
  assert.deepEqual(errors, []);
  console.log(samples.size, "code variants");
  if (process.env.SAMPLES) {
    mkdirSync(process.env.SAMPLES, { recursive: true });
    [...samples].forEach((v, i) =>
      writeFileSync(process.env.SAMPLES + "/" + i + ".tsx", v),
    );
  }
} finally {
  await browser.close();
}
