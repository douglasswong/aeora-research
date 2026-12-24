import { expect, test } from "@playwright/test";
import { AxeBuilder } from "@axe-core/playwright";
import { expectNoHorizontalOverflow, openPage } from "./helpers";

const path = "/research/aeora-2026-prop-desk-trading-recap";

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
    await expect(page.locator(".recap-chart__row")).toHaveCount(17);
    await expect(page.locator(".recap-market-mark")).toHaveCount(17);
    await expect(page.locator(".recap-note")).toContainText("through 24 December");
    await expect(page.locator(".recap-note")).toContainText("unaudited");
    await expect(page.locator(".recap-fx-note")).toContainText("USD1 = RM4.1515");
    await expect(page.locator(".recap-body")).toContainText("RM249,239");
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

test("recap has no serious or critical mobile accessibility violations", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await openPage(page, path);
  const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa"]).analyze();
  expect(results.violations.filter(v => v.impact === "serious" || v.impact === "critical")).toEqual([]);
});

test("process and chart animations respect reduced motion", async ({ page }) => {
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
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect.poll(() => process.locator(".recap-process > span").first().evaluate(el => getComputedStyle(el).animationName)).toBe("none");
  await expect.poll(() => chart.locator(".recap-chart__bar").first().evaluate(el => getComputedStyle(el).animationName)).toBe("none");
});
