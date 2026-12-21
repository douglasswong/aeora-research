import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { capturePage, expectNoBrowserIssues, expectNoHorizontalOverflow, openPage, watchBrowserIssues } from "./helpers";

for (const viewport of [{ name: "mobile", width: 390, height: 844 }, { name: "desktop", width: 1440, height: 1000 }]) {
  test(`USDT/MYR terms and layout on ${viewport.name}`, async ({ page }, testInfo) => {
    await page.setViewportSize({ width: viewport.width, height: viewport.height });
    const issues = watchBrowserIssues(page);
    await openPage(page, "/usdtmyr");
    const main = page.locator("main");
    await expect(main.getByRole("heading", { name: "USDT / MYR" })).toBeVisible();
    await expect(main.getByText("Local trusted exchange service.")).toBeVisible();
    await expect(main.getByText("Volume Requirement")).toBeVisible();
    await expect(main.getByText("Malaysia Time (GMT+8)")).toBeVisible();
    await expect(main.getByRole("link", { name: /Call the official Aeora hotline/i })).toBeVisible();
    await expect(main.getByText(/booking one day ahead is recommended to prepare the entire deal/i)).toBeVisible();
    await expect(main.locator(".usdt-exchange-visual")).toBeVisible();
    await expect(main.locator(".usdt-exchange-visual")).toHaveAttribute("aria-hidden", "true");
    await expect(main.locator(".usdt-exchange-visual img")).toHaveCount(2);
    await expect(main.locator(".usdt-exchange-visual")).toContainText("(Fiat Currency)");
    await expect(main.locator(".usdt-exchange-visual")).toContainText("(Cryptocurrency)");
    await expect(main.locator(".usdt-details ul")).toHaveCount(2);
    await expect(main.getByText("100 USDT", { exact: true })).toBeVisible();
    await expect(main.getByText("10,000 USDT", { exact: true })).toBeVisible();
    await expect(main.getByText(/15-minute rate window/i)).toBeVisible();
    await expect(main.getByText(/RM50 plus runner fees/i)).toBeVisible();
    await expect(main.getByText(/front of the IC is required for now/i)).toBeVisible();
    await expect(main.getByRole("link", { name: /Verify official Aeora channels/ })).toHaveAttribute("href", "/security");
    await expect(main.locator('input[type="file"]')).toHaveCount(0);
    await expectNoHorizontalOverflow(page);
    await capturePage(page, testInfo, `usdtmyr-${viewport.name}`);
    expectNoBrowserIssues(issues);
  });
}

test("USDT/MYR page has no serious or critical accessibility violations", async ({ page }) => {
  await openPage(page, "/usdtmyr");
  const results = await new AxeBuilder({ page }).include("main").withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
  expect(results.violations.filter((violation) => ["serious", "critical"].includes(violation.impact ?? ""))).toEqual([]);
});

test("motion respects the reduced-motion setting", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await openPage(page, "/usdtmyr");
  await expect(page.locator(".usdt-page")).toHaveAttribute("data-usdt-motion", "reduced");
  await expect(page.locator(".usdt-exchange-visual")).toBeVisible();
  await expect(page.locator(".usdt-exchange-visual__route--out span")).toHaveCSS("animation-name", "none");
  await expect(page.locator(".usdt-intro__rate")).toHaveCSS("animation-name", "none");
  await expect(page.locator(".usdt-steps li")).toHaveCount(4);
});

test("exchange visual animates when motion is enabled", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await openPage(page, "/usdtmyr");
  await expect(page.locator(".usdt-exchange-visual__route--out span")).toHaveCSS("animation-name", "usdt-transfer-out");
  await expect(page.locator(".usdt-intro__rate")).toHaveCSS("animation-name", "usdt-rate-glow");
});

test("USDT/MYR page is discoverable and indexable", async ({ page, request }) => {
  await openPage(page, "/usdtmyr");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "https://aeora-research.com/usdtmyr");
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /index,\s*follow/);
  await expect(page.locator("footer").getByRole("link", { name: "USDT / MYR" })).toHaveAttribute("href", "/usdtmyr");
  const footerLinks = await page.locator('nav[aria-label="Footer navigation"] a').allTextContents();
  const otherServicesIndex = footerLinks.findIndex((label) => label.trim() === "Other Services");
  expect(otherServicesIndex).toBeGreaterThanOrEqual(0);
  expect(footerLinks[otherServicesIndex + 1].trim()).toBe("USDT / MYR");
  await expect(page.locator(".site-footer__copyright")).toContainText(`© ${Math.max(2027, new Date().getFullYear())} Aeora Research. All rights reserved.`);
  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.ok()).toBeTruthy();
  expect(await sitemap.text()).toContain("https://aeora-research.com/usdtmyr");
  const robots = await request.get("/robots.txt");
  expect(robots.ok()).toBeTruthy();
  expect(await robots.text()).toContain("Allow: /");
});
