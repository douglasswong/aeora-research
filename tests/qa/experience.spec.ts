import { expect, test } from "@playwright/test";
import { openPage } from "./helpers";

test("featured research cover does not repeat its listing headline", async ({ page }) => {
  await openPage(page, "/research");
  const feature = page.locator(".research-feature");
  const heading = await feature.locator("h3").innerText();
  const coverText = await feature.locator("figure").innerText();
  const normalize = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, "");
  expect(normalize(coverText)).not.toContain(normalize(heading));
});

for (const width of [390, 898, 1280, 1440]) {
  test(`metric explanations fit at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await openPage(page, "/");
    const metric = page.locator('.numbers__item:has(p[aria-label="Avg Annual Portfolio Target"])');
    await metric.scrollIntoViewIfNeeded();
    const note = metric.locator(".numbers__note");
    await expect(note).toHaveText("* Estimated company portfolio ROI: +18.77% (2026 YTD)");
    expect(await note.evaluate((element) => {
      const noteBox = element.getBoundingClientRect();
      const cardBox = element.closest(".numbers__item")!.getBoundingClientRect();
      return noteBox.left >= cardBox.left && noteBox.right <= cardBox.right && noteBox.bottom <= cardBox.bottom;
    })).toBe(true);
    for (const metricNote of await page.locator(".numbers__note").all()) {
      expect(await metricNote.evaluate((element) => {
        const box = element.getBoundingClientRect();
        const item = element.closest(".numbers__item")!.getBoundingClientRect();
        return element.scrollWidth <= element.clientWidth + 1 && box.right <= item.right && box.bottom <= item.bottom;
      })).toBe(true);
    }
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
  await expect(archive.locator('a[href="/research/silver-below-50-gold-silver-ratio-outlook"]')).toBeVisible();
  await expect.poll(() => archive.locator("ol li").count()).toBeLessThan(initial);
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

for (const slug of ["gold-silver-brent-palm-oil-outlook-2027", "silver-below-50-gold-silver-ratio-outlook"]) {
  test(`article contents link to sections: ${slug}`, async ({ page }) => {
    await openPage(page, `/research/${slug}`);
    const contents = page.getByRole("navigation", { name: "Article contents" });
    await contents.locator("summary").click();
    const links = contents.locator("a");
    expect(await links.count()).toBeGreaterThan(2);
    const href = await links.first().getAttribute("href");
    expect(href).toBeTruthy();
    await links.first().click();
    await expect(page).toHaveURL(new RegExp(`${href}$`));
    await expect(page.locator(href!)).toBeVisible();
  });
}

test("gallery viewer navigates photos and restores focus", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await openPage(page, "/pinnacle");
  const opener = page.locator(".pinnacle-gallery__tile").first();
  await opener.click();
  const dialog = page.getByRole("dialog", { name: /.+/ }).filter({ has: page.locator(".pinnacle-lightbox__image") });
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole("button", { name: "Close" })).toBeFocused();
  await expect(dialog.locator(".pinnacle-lightbox__navigation span")).toContainText("1 /");
  await dialog.getByRole("button", { name: "Next photo" }).click();
  await expect(dialog.locator(".pinnacle-lightbox__navigation span")).toContainText("2 /");
  await page.keyboard.press("ArrowLeft");
  await expect(dialog.locator(".pinnacle-lightbox__navigation span")).toContainText("1 /");
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(opener).toBeFocused();
});
