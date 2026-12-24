import { expect, test } from "@playwright/test";
import { openPage } from "./helpers";

const path = "/research/aeora-2026-prop-desk-trading-recap";

test("draft recap is unavailable publicly and excluded from the hub and sitemap", async ({ page }) => {
  const article = await page.request.get(path);
  expect(article.status()).toBe(404);

  await openPage(page, "/research");
  await expect(page.locator(`a[href="${path}"]`)).toHaveCount(0);

  const sitemap = await page.request.get("/sitemap.xml");
  expect(await sitemap.text()).not.toContain(path);
});

test("other published research remains available", async ({ page }) => {
  const article = await page.request.get("/research/high-grade-copper-march-2027-outlook");
  expect(article.ok()).toBeTruthy();
});
