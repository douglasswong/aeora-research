import { expect, test } from "@playwright/test";
import { openPage } from "./helpers";

for (const width of [390, 898, 1280, 1440]) {
  test(`metric explanations fit at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await openPage(page, "/");
    const metric = page.locator('.numbers__item:has(p[aria-label="Avg Annual Portfolio Target"])');
    await metric.scrollIntoViewIfNeeded();
    const note = metric.locator(".numbers__note");
    await expect(note).toHaveText("* Estimated company portfolio ROI: +18.77% YTD");
    expect(await note.evaluate((element) => {
      const noteBox = element.getBoundingClientRect();
      const cardBox = element.closest(".numbers__item")!.getBoundingClientRect();
      return noteBox.left >= cardBox.left && noteBox.right <= cardBox.right && noteBox.bottom <= cardBox.bottom;
    })).toBe(true);
    await openPage(page, "/pinnacle");
    await expect(page.getByText("Latest class students who proceeded with onboarding")).toBeVisible();
  });
}

test("published notes can be searched and filtered", async ({ page }) => {
  await openPage(page, "/research");
  const archive = page.locator(".research-archive");
  const initial = await archive.locator("ol li").count();
  expect(initial).toBeGreaterThan(1);
  await archive.getByLabel("Search published notes").fill("silver");
  await expect(archive.locator("ol li")).toHaveCount(1);
  await expect(archive.locator("ol li").first()).toContainText("Silver");
  await archive.getByLabel("Search published notes").fill("not-a-real-topic-xyz");
  await expect(archive.getByText("No notes match your search.", { exact: false })).toBeVisible();
  await archive.getByLabel("Search published notes").clear();
  await archive.getByLabel("Category").selectOption({ label: "Precious Metals & Macro" });
  await expect(archive.locator("ol li")).toHaveCount(1);
  await archive.getByLabel("Category").selectOption("");
  await expect(archive.locator("ol li")).toHaveCount(initial);
});

test("desktop ticker can be collapsed and reopened", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await openPage(page, "/");
  const ticker = page.locator(".market-ticker");
  await ticker.getByRole("button", { name: "Hide market quotes" }).click();
  await expect(ticker.getByRole("button", { name: "Show market quotes" })).toHaveAttribute("aria-expanded", "false");
  await expect(page.locator("#market-quotes-widget")).toBeHidden();
  await ticker.getByRole("button", { name: "Show market quotes" }).click();
  await expect(page.locator("#market-quotes-widget")).toBeVisible();
});

test("mobile galleries expand and collapse without losing photos", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await openPage(page, "/pinnacle");
  const event = page.locator(".pinnacle-gallery__event").first();
  const photos = event.locator(".pinnacle-gallery__tile");
  const total = await photos.count();
  expect(total).toBeGreaterThan(3);
  await expect(photos.nth(3)).toBeHidden();
  await event.getByRole("button", { name: `View all ${total} photos` }).click();
  await expect(photos.nth(3)).toBeVisible();
  await event.getByRole("button", { name: "Show fewer photos" }).click();
  await expect(photos.nth(3)).toBeHidden();
});
