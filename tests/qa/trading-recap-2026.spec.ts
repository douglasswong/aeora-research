import { expect, test } from "@playwright/test";
import { AxeBuilder } from "@axe-core/playwright";
import { expectNoHorizontalOverflow, openPage } from "./helpers";

const path = "/research/aeora-2026-prop-desk-trading-recap";

for (const viewport of [{ name: "desktop", width: 1440, height: 900 }, { name: "mobile", width: 390, height: 844 }, { name: "small mobile", width: 320, height: 800 }]) {
  test(`trading recap renders honestly on ${viewport.name}`, async ({ page }) => {
    await page.setViewportSize({ width: viewport.width, height: viewport.height });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await openPage(page, path);
    await expect(page.locator(".research-article__draft-status")).toHaveCount(0);
    await expect(page.locator('meta[name="robots"][content*="noindex"]')).toHaveCount(0);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", `https://aeora-research.com${path}`);
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content", /2026-trading-recap-cover\.png/);
    await expect(page.locator(".research-article__meta time")).toHaveAttribute("datetime", "2026-12-24");
    await expect(page.locator(".recap-chart__row")).toHaveCount(21);
    await expect(page.locator(".recap-note")).toContainText("have not been reconciled");
    await expect(page.locator(".recap-chart figcaption").first()).toContainText("$21,222.52");
    await expect(page.locator(".recap-chart figcaption").first()).toContainText("$19,331.17");
    await expect.poll(() => page.locator(".recap-cover img").evaluate(img => (img as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
    const lineCount = await page.locator(".research-article__header h1").evaluate(title => Math.ceil(title.getBoundingClientRect().height / Number.parseFloat(getComputedStyle(title).lineHeight) - 0.05));
    expect(lineCount).toBeLessThanOrEqual(3);
    await expectNoHorizontalOverflow(page);
  });
}

test("research hub features the recap and its actual cover", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await openPage(page, "/research");
  const feature = page.locator(".research-feature");
  await expect(feature).toHaveAttribute("href", path);
  await expect(feature.locator(".recap-cover img")).toHaveAttribute("alt", /research desk/i);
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
