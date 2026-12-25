import { expect, test } from "@playwright/test";
import { AxeBuilder } from "@axe-core/playwright";
import { createHash } from "node:crypto";
import { expectNoHorizontalOverflow, openPage } from "./helpers";

const path = "/research/aeora-2026-prop-desk-trading-recap";
const finalFigures = ["+$134.04k", "Approx. RM556,467", "−$70.97k", "Approx. −RM294,632", "+$63.07k", "Approx. RM261,835", "−$2,666.71", "Approx. −RM11,071", "$60.4k", "Approx. RM250,751"];

for (const viewport of [{ name: "desktop", width: 1440, height: 900 }, { name: "mobile", width: 390, height: 844 }, { name: "small mobile", width: 320, height: 800 }]) {
  test(`recap renders correctly on ${viewport.name}`, async ({ page }) => {
    await page.setViewportSize({ width: viewport.width, height: viewport.height });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await openPage(page, path);
    await expect(page.locator(".research-article__draft-status")).toHaveCount(0);
    await expect(page.locator('meta[name="robots"][content*="noindex"]')).toHaveCount(0);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", `https://aeora-research.com${path}`);
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content", /2026-trading-recap-cover\.png/);
    await expect(page.locator('meta[property="article:modified_time"]')).toHaveAttribute("content", /2026-12-25/);
    await expect(page.locator(".research-article__header h1")).toHaveText("2026 Outright Trading Recap");
    await expect(page.locator(".recap-chart__row")).toHaveCount(23);
    await expect(page.locator(".recap-market-mark")).toHaveCount(23);
    await expect(page.locator(".recap-market-chart")).toHaveCount(5);
    await expect(page.locator(".recap-risk")).toContainText("57.84%");
    await expect(page.locator(".recap-risk")).toContainText("17.96%");
    await expect(page.locator(".recap-risk")).toContainText("−$12,110.27");
    await expect(page.locator(".recap-risk figcaption")).not.toContainText("not shown");
    await expect(page.locator(".research-article__meta")).toContainText("Aeora Trading Team");
    await expect(page.locator(".recap-note")).toContainText("through 25 December");
    await expect(page.locator(".recap-note")).toContainText("unaudited");
    await expect(page.locator(".recap-summary figcaption")).toContainText("USD1 = RM4.1515");
    await expect(page.locator(".recap-summary__number")).toHaveCount(5);
    await expect(page.locator(".recap-summary [data-animated-current]")).toHaveCount(10);
    await expect(page.locator(".recap-body")).toContainText("RM250,751");
    await expect(page.locator(".recap-body")).toContainText("not an account return");
    await expect(page.locator(".recap-collaboration")).toContainText("research collaboration");
    await expect(page.locator(".recap-collaboration a")).toHaveAttribute("href", "/#connect");
    await expect(page.locator(".recap-collaboration")).not.toContainText(/investment|funding/i);
    await expect.poll(() => page.locator(".recap-cover img").evaluate(img => (img as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
    const lineCount = await page.locator(".research-article__header h1").evaluate(title => Math.ceil(title.getBoundingClientRect().height / Number.parseFloat(getComputedStyle(title).lineHeight) - 0.05));
    expect(lineCount).toBeLessThanOrEqual(3);
    await expectNoHorizontalOverflow(page);
  });
}

test("research hub features the recap and its cover", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await openPage(page, "/research");
  const feature = page.locator(".research-feature");
  await expect(feature).toHaveAttribute("href", path);
  await expect(feature.locator("h3")).toHaveText("2026 Outright Trading Recap");
  await expect.poll(() => feature.locator(".recap-cover img").evaluate(img => (img as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
  await expectNoHorizontalOverflow(page);
  const sitemap = await page.request.get("/sitemap.xml");
  expect(await sitemap.text()).toContain(path);
});

for (const viewport of [{ name: "desktop", width: 1440, height: 900 }, { name: "mobile", width: 390, height: 844 }]) {
  test(`market charts open, zoom and close on ${viewport.name}`, async ({ page }) => {
    await page.setViewportSize({ width: viewport.width, height: viewport.height });
    await openPage(page, path);
    for (const market of ["NAS100", "Gold", "Silver", "Bitcoin", "Brent"]) {
      await page.getByRole("button", { name: `View ${market} chart in detail` }).click();
      const dialog = page.getByRole("dialog", { name: `${market} chart viewer` });
      await expect(dialog).toBeVisible();
      await expect(dialog.getByRole("button", { name: "Close chart" })).toBeFocused();
      await expect.poll(() => dialog.locator("img").evaluate(img => (img as HTMLImageElement).naturalWidth)).toBe(1672);
      const blocked = await dialog.locator("img").evaluate(img => !img.dispatchEvent(new MouseEvent("contextmenu", { bubbles: true, cancelable: true })));
      expect(blocked).toBe(true);
      await dialog.getByRole("button", { name: "Zoom in on chart" }).click();
      await expect(dialog.locator("img")).toHaveClass(/is-zoomed/);
      await dialog.getByRole("button", { name: "Fit chart to screen" }).click();
      await expect(dialog.locator("img")).not.toHaveClass(/is-zoomed/);
      await page.keyboard.press("Escape");
      await expect(dialog).not.toBeVisible();
    }
    await expectNoHorizontalOverflow(page);
  });
}

test("new snapshots are linked and distinguished from the 24 December figures", async ({ page }) => {
  await openPage(page, path);
  for (const [name, image] of [["View MT5 activity image", "trading-recap-activity-snapshot.png"], ["View MT5 risk snapshot", "trading-recap-risk-snapshot.png"], ["MT5 profit snapshot at 25 December 2026 close", "trading-recap-profit-summary-snapshot.png"]]) {
    const link = page.getByRole("link", { name });
    await expect(link).toHaveAttribute("href", `/research/${image}`);
    const response = await page.request.get(`/research/${image}`);
    expect(response.ok()).toBeTruthy();
    expect(response.headers()["content-type"]).toContain("image/png");
    expect((await response.body()).length).toBeGreaterThan(1000);
  }
  await expect(page.locator(".recap-summary figcaption")).toContainText("rounded as displayed");
  await expect(page.getByRole("heading", { name: "Activity by market" }).locator("../..")).toContainText("3,520");
});

test("recap has no serious or critical mobile accessibility violations", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await openPage(page, path);
  const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa"]).analyze();
  expect(results.violations.filter(v => v.impact === "serious" || v.impact === "critical")).toEqual([]);
});

test("process, chart and summary animate into their exact reported values", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await openPage(page, path);
  const process = page.locator(".recap-reveal--process");
  await process.scrollIntoViewIfNeeded();
  await expect(process).toHaveClass(/is-visible/);
  await expect.poll(() => process.locator(".recap-process > span").first().evaluate(el => getComputedStyle(el).animationName)).toBe("recap-step");
  const chart = page.locator(".recap-reveal--chart").first();
  await chart.scrollIntoViewIfNeeded();
  await expect(chart).toHaveClass(/is-visible/);
  await expect.poll(() => chart.locator(".recap-chart__bar").first().evaluate(el => getComputedStyle(el).animationName)).toBe("recap-bar");
  const summary = page.locator(".recap-summary");
  await summary.scrollIntoViewIfNeeded();
  await expect(summary).toHaveAttribute("data-count-phase", "running");
  const current = summary.locator("[data-animated-current]").first();
  const initial = await current.innerText();
  await expect.poll(() => current.innerText()).not.toBe(initial);
  await expect(summary).toHaveAttribute("data-count-phase", "done");
  await expect(summary.locator("[data-animated-current]")).toHaveText(finalFigures);
  await expect(summary.locator(".recap-count > .sr-only")).toHaveText(finalFigures);
  await expectNoHorizontalOverflow(page);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect.poll(() => process.locator(".recap-process > span").first().evaluate(el => getComputedStyle(el).animationName)).toBe("none");
  await expect.poll(() => chart.locator(".recap-chart__bar").first().evaluate(el => getComputedStyle(el).animationName)).toBe("none");
});

test("reduced motion shows final values without counting", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await openPage(page, path);
  const summary = page.locator(".recap-summary");
  await summary.scrollIntoViewIfNeeded();
  await expect(summary).toHaveAttribute("data-count-phase", "done");
  await expect(summary.locator("[data-animated-current]").first()).toHaveText("+$134.04k");
  await expect(summary.locator("[data-animated-current]").nth(8)).toHaveText("$60.4k");
});

test("earlier MT5 images are linked and identified as earlier snapshots", async ({ page }) => {
  await openPage(page, path);
  for (const [name, image, hash] of [["View earlier net profit image", "trading-recap-net-profit-snapshot.png", "e57e12f3f9ea394fdb5a82e99b8cb597eab2011b3a342b758548b87d0b026ba9"], ["View earlier profit factor image", "trading-recap-profit-factor-snapshot.png", "60af6b07456c6ce633dfe2f2d59dd7a2f94553a7c6c6096075425b4ac0ba9424"]]) {
    const link = page.getByRole("link", { name });
    await expect(link).toHaveAttribute("href", `/research/${image}`);
    await expect(link.locator(".." )).toContainText("earlier snapshot; figures may differ");
    const response = await page.request.get(`/research/${image}`);
    expect(response.ok()).toBeTruthy();
    expect(response.headers()["content-type"]).toContain("image/png");
    expect(createHash("sha256").update(await response.body()).digest("hex")).toBe(hash);
    const [popup] = await Promise.all([page.waitForEvent("popup"), link.click()]);
    await popup.waitForLoadState("load");
    expect(popup.url()).toContain(image);
    await popup.close();
  }
});

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });
  test("final summary figures remain visible", async ({ page }) => {
    const response = await page.goto(path, { waitUntil: "domcontentloaded" });
    expect(response?.ok()).toBeTruthy();
    await expect(page.locator(".recap-summary [data-animated-current]").first()).toHaveText("+$134.04k");
    await expect(page.locator(".recap-summary [data-animated-current]").nth(8)).toHaveText("$60.4k");
  });
});

test("a loaded article view count has an accessible label", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.route("**/api/research/views**", async (route) => {
    await route.fulfill({ contentType: "application/json", body: JSON.stringify({ enabled: true, counts: { "aeora-2026-prop-desk-trading-recap": 12 } }) });
  });
  await openPage(page, path);
  await expect(page.getByRole("group", { name: "12 qualified article views" })).toBeVisible();
  const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa"]).analyze();
  expect(results.violations.filter(v => v.impact === "serious" || v.impact === "critical")).toEqual([]);
});
