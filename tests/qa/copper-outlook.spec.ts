import { expect, test } from "@playwright/test";
import { AxeBuilder } from "@axe-core/playwright";
import { capturePage, expectNoHorizontalOverflow, openPage } from "./helpers";

const path = "/research/high-grade-copper-march-2027-outlook";

for (const viewport of [{ name: "desktop", width: 1440, height: 1000 }, { name: "mobile", width: 390, height: 844 }]) {
  test(`copper article and data display on ${viewport.name}`, async ({ page }, testInfo) => {
    await page.setViewportSize({ width: viewport.width, height: viewport.height });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await openPage(page, path);
    await expect(page.locator(".research-article__draft-status")).toHaveCount(0);
    await expect(page.locator('meta[name="robots"][content*="noindex"]')).toHaveCount(0);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", `https://aeora-research.com${path}`);
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content", /copper-hgh27-warehouse-december-2026\.png/);
    await expect(page.locator(".research-article__meta time")).toHaveAttribute("datetime", "2026-12-07");
    await expect(page.locator(".copper-table__row")).toHaveCount(5);
    await expect(page.locator(".copper-signals > div")).toHaveCount(3);
    await expect(page.getByText("$5.6555", { exact: true }).first()).toBeVisible();
    await expect(page.getByText("26 February 2027 as first notice", { exact: false })).toBeVisible();
    await expect.poll(() => page.locator(".copper-cover img").evaluate(img => (img as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
    if (viewport.name === "desktop") {
      const lineCount = await page.locator(".research-article__header h1").evaluate(title => Math.ceil(title.getBoundingClientRect().height / Number.parseFloat(getComputedStyle(title).lineHeight) - 0.05));
      expect(lineCount).toBeLessThanOrEqual(3);
    }
    await expectNoHorizontalOverflow(page);
    await capturePage(page, testInfo, `copper-outlook-${viewport.name}`);
  });
}

test("copper is featured in the hub with the correct image and sitemap entry", async ({ page }, testInfo) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await openPage(page, "/research");
  const feature = page.locator(".research-feature");
  await expect(feature).toHaveAttribute("href", path);
  await expect(feature.locator(".copper-cover img")).toHaveAttribute("alt", /copper sheets and wire/i);
  await expect.poll(() => feature.locator(".copper-cover img").evaluate(img => (img as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
  await expectNoHorizontalOverflow(page);
  await capturePage(page, testInfo, "copper-hub-mobile");
  const sitemap = await page.request.get("/sitemap.xml");
  expect(await sitemap.text()).toContain(path);
});

test("copper article has no serious or critical mobile accessibility violations", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await openPage(page, path);
  const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa"]).analyze();
  expect(results.violations.filter(v => v.impact === "serious" || v.impact === "critical")).toEqual([]);
});
