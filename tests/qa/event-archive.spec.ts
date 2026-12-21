import { expect, test } from "@playwright/test";
import { capturePage, expectNoHorizontalOverflow, openPage } from "./helpers";

for (const viewport of [
  { name: "mobile", width: 390, height: 844 },
  { name: "desktop", width: 1440, height: 1000 }
]) {
  test(`expired Stage 1 registration is clearly archived on ${viewport.name}`, async ({ page }, testInfo) => {
    await page.setViewportSize({ width: viewport.width, height: viewport.height });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await openPage(page, "/atfx-wtc");

    await expect(page).toHaveTitle(/Campaign Archive/);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href", "https://aeora-research.com/atfx-wtc"
    );
    await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /Archive of the completed/);
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content", /atfx-world-trading-cup-regions/);
    await expect(page.getByRole("heading", { level: 1 })).toContainText("2026 campaign archive.");
    await expect(page.locator(".wtc-hero__image")).toHaveAttribute("src", /atfx-world-trading-cup-regions/);
    await expect(page.locator(".wtc-hero__lead")).toContainText("has ended");
    await expect(page.getByRole("complementary", { name: "Campaign status" })).toContainText(
      "This event has ended"
    );
    await expect(page.getByRole("link", { name: /register with atfx/i })).toHaveCount(0);
    await expect(page.locator('a[href*="login-gm.atfx.com/register"]')).toHaveCount(0);
    await expect(page.getByRole("link", { name: "View archived terms" })).toHaveAttribute("href", "#terms-title");
    await expect(page.getByRole("link", { name: "WhatsApp Douglas" })).toHaveAttribute("href", "https://wa.me/60198899296");
    await expect(page.getByRole("navigation", { name: "Footer navigation" }).getByRole("link", { name: "Past Event" })).toHaveAttribute("href", "/atfx-wtc");
    await expectNoHorizontalOverflow(page);
    await capturePage(page, testInfo, `event-archive-${viewport.name}`);
  });
}
