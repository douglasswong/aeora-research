import { expect, test } from "@playwright/test";
import { expectNoHorizontalOverflow, openPage } from "./helpers";

for (const width of [390, 768, 898, 1280, 1440]) {
  test(`research lists stay aligned at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.route("**/api/research/views?**", (route) => route.fulfill({
      json: { enabled: true, counts: { "silver-below-50-gold-silver-ratio-outlook": 123, "prop-firm-vs-prop-desk-malaysia": 23 } }
    }));
    await openPage(page, "/research");
    const notes = page.locator(".research-archive");
    const note = notes.locator('a[href="/research/silver-below-50-gold-silver-ratio-outlook"]');
    await expect(note.locator(".research-archive__excerpt")).toBeVisible();
    await expect(note.locator(".research-archive__reading-time")).toBeVisible();
    await expect(note.locator(".article-view-count")).toContainText("123 views");
    await expect(note.locator(".research-archive__read-note")).toHaveText("Read note");
    const positions = await note.evaluate((element) => {
      const title = element.querySelector(".research-archive__detail")!.getBoundingClientRect();
      const action = element.querySelector(".research-archive__action")!.getBoundingClientRect();
      const row = element.getBoundingClientRect();
      return { titleRight: title.right, actionLeft: action.left, actionRight: action.right, rowRight: row.right, actionTop: action.top, titleBottom: title.bottom };
    });
    expect(positions.actionRight).toBeLessThanOrEqual(positions.rowRight + 1);
    if (width > 720) expect(positions.actionLeft).toBeGreaterThanOrEqual(positions.titleRight - 1);
    else expect(positions.actionTop).toBeGreaterThanOrEqual(positions.titleBottom - 1);
    const guides = page.locator(".research-authority__list > li");
    await expect(guides).toHaveCount(8);
    await expect(guides.first().locator(".article-view-count")).toContainText("23 views");
    await expect(guides.first().getByText("Read guide")).toBeVisible();
    await expect(guides.first().locator(".research-authority__content p")).toHaveCount(0);
    await expectNoHorizontalOverflow(page);
  });
}

for (const reduced of [false, true]) {
  test(`research framework remains visible with ${reduced ? "reduced" : "normal"} motion`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: reduced ? "reduce" : "no-preference" });
    await openPage(page, "/research");
    const framework = page.locator(".research-framework-section");
    await framework.scrollIntoViewIfNeeded();
    await expect(framework).toHaveAttribute("data-page-motion", reduced ? "reduced" : "observer");
    const first = framework.locator(".research-framework__list > li").first();
    if (!reduced) await expect(first).toHaveAttribute("data-page-reveal", "revealed");
    await expect(first).toBeVisible();
    if (reduced) await expect(first).toHaveCSS("animation-name", "none");
  });
}
