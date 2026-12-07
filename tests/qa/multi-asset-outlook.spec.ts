import { expect, test } from "@playwright/test";
import { AxeBuilder } from "@axe-core/playwright";
import { capturePage, expectNoHorizontalOverflow, openPage } from "./helpers";

const path = "/research/gold-silver-brent-palm-oil-outlook-2027";

for (const viewport of [{ name: "desktop", width: 1440, height: 1000 }, { name: "mobile", width: 390, height: 844 }]) {
  test(`multi-asset article displays on ${viewport.name}`, async ({ page }, testInfo) => {
    await page.setViewportSize({ width: viewport.width, height: viewport.height });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await openPage(page, path);
    await expect(page.locator(".research-article__draft-status")).toHaveCount(0);
    await expect(page.locator('meta[name="robots"][content*="noindex"]')).toHaveCount(0);
    await expect(page.locator(".multi-dashboard > div")).toHaveCount(4);
    await expect(page.locator(".multi-bar")).toHaveCount(4);
    await expect(page.locator(".multi-signal")).toHaveCount(3);
    await expect(page.getByText("Silver (XAG)")).toBeVisible();
    await expect(page.getByText("Brent (UKOIL)")).toBeVisible();
    await expect(page.locator(".multi-cover img")).toHaveJSProperty("complete", true);
    await expect(page.locator(".multi-cover__heading")).toHaveCount(0);
    await expect.poll(() => page.locator(".multi-cover img").evaluate((img) => (img as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
    await expect(page.getByText("RM4,264", { exact: false }).first()).toBeVisible();
    await expectNoHorizontalOverflow(page);
    await capturePage(page, testInfo, `multi-asset-outlook-${viewport.name}`);
  });
}

test("published note appears in the research hub and sitemap", async ({ page }, testInfo) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await openPage(page, "/research");
  const feature = page.locator(".research-feature");
  await expect(feature).toHaveAttribute("href", path);
  await expect(feature.locator(".multi-cover img")).toHaveAttribute("alt", /gold and silver bars/i);
  await expect(feature.locator(".multi-cover__heading")).toHaveCount(0);
  await expect.poll(() => feature.locator(".multi-cover img").evaluate((img) => (img as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
  await expectNoHorizontalOverflow(page);
  await capturePage(page, testInfo, "multi-asset-research-hub-mobile");
  const sitemap = await page.request.get("/sitemap.xml");
  expect(sitemap.ok()).toBeTruthy();
  expect(await sitemap.text()).toContain(path);
});

test("article has no serious accessibility violations", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await openPage(page, path);
  const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa"]).analyze();
  expect(results.violations.filter(v => v.impact === "critical" || v.impact === "serious")).toEqual([]);
});
