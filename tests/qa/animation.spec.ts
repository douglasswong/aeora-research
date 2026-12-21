import { expect, test, type Locator } from "@playwright/test";
import { openPage } from "./helpers";

async function expectFullyRevealed(locator: Locator) {
  await locator.scrollIntoViewIfNeeded();
  await expect(locator).toBeVisible();
  await expect
    .poll(() => locator.evaluate((element) => Number(getComputedStyle(element).opacity)))
    .toBeGreaterThan(0.98);
}

test("homepage scroll-triggered content becomes visible", async ({ page }) => {
  await openPage(page, "/");

  for (const selector of [
    ".pillars__grid .pillar-card",
    ".philosophy__terms span",
    ".connect__pathways span",
    ".connect__cta"
  ]) {
    await expectFullyRevealed(page.locator(selector).first());
  }
});

test("mobile homepage uses observer-driven reveals without the desktop ticker", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await openPage(page, "/");

  const home = page.locator(".home-page");
  await expect(home).toHaveAttribute("data-home-motion", "observer");

  const firstPillar = page.locator(".pillar-card").first();
  await firstPillar.scrollIntoViewIfNeeded();
  await expect(firstPillar).toHaveAttribute("data-home-reveal", "revealed");
  await expect
    .poll(() => firstPillar.evaluate((element) => Number(getComputedStyle(element).opacity)))
    .toBeGreaterThan(0.98);
  await expect(firstPillar).toHaveCSS("animation-name", "home-pillar-block-enter");

  await expect(page.locator(".market-field__candle").first()).toHaveCSS(
    "animation-name",
    "field-candle-pulse"
  );
  await expect(page.locator(".market-context-field__trace")).toHaveCSS(
    "animation-name",
    "context-field-trace"
  );

  const numbers = page.locator(".numbers");
  await numbers.scrollIntoViewIfNeeded();
  await expect
    .poll(() =>
      page.locator(".numbers__value-main").first().textContent()
    )
    .not.toBe("0-0");

  await expect(page.locator(".market-ticker")).toHaveCount(0);
  await expect(page.locator(".site-footer")).toHaveCSS("padding-bottom", "0px");

  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight / 2));
  await expect
    .poll(() =>
      page.locator(".site-header").evaluate((element) =>
        Number.parseFloat(element.style.getPropertyValue("--site-reading-progress"))
      )
    )
    .toBeGreaterThan(0);
});

test("homepage metric qualifiers and AUM precision remain accurate", async ({
  page
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await openPage(page, "/");

  const annualTargetMetric = page.locator(
    '.numbers__item:has(p[aria-label="Avg Annual Portfolio Target"])'
  );
  const propTraderMetric = page.locator(
    '.numbers__item:has(p[aria-label="Number of Prop Traders"])'
  );
  const aumMetric = page.locator('.numbers__item:has(p:text-is("Latest AUM"))');

  await propTraderMetric.scrollIntoViewIfNeeded();
  await expect(propTraderMetric.locator(".numbers__label-line")).toHaveText([
    "Number of",
    "Prop Traders"
  ]);
  await expect(propTraderMetric.locator(".numbers__value-main")).toHaveText("15");
  await expect(propTraderMetric.locator(".numbers__value-suffix")).toHaveText("+");
  const datedNote = propTraderMetric.locator(".numbers__note");

  await expect(datedNote).toHaveText("* As of Nov 2026");
  await expect(datedNote).toHaveCSS("white-space", "nowrap");
  await expect(
    datedNote.evaluate((element) => element.scrollWidth <= element.clientWidth)
  ).resolves.toBe(true);

  await expect(annualTargetMetric.locator(".numbers__note")).toHaveText(
    "* Estimated company portfolio ROI: +18.77% (2026 YTD)"
  );
  await expect(aumMetric.locator(".numbers__value-main")).toHaveText("2.38");
  await expect(aumMetric.locator(".numbers__value-suffix")).toHaveText(
    "mil MYR+"
  );
  await expect(aumMetric.locator(".numbers__note")).toHaveText("* Last reported in 2026");
});

test("homepage metrics keep four desktop columns and include monthly volume", async ({
  page
}) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await openPage(page, "/");

  const metrics = page.locator(".numbers__item");
  const grid = page.locator(".numbers__grid");
  const monthlyVolumeMetric = page.locator(
    '.numbers__item:has(p[aria-label="Avg Monthly Volume"])'
  );

  await grid.scrollIntoViewIfNeeded();
  await expect(metrics).toHaveCount(4);
  await expect
    .poll(() =>
      grid.evaluate((element) =>
        getComputedStyle(element).gridTemplateColumns.trim().split(/\s+/).length
      )
    )
    .toBe(4);
  await expect(monthlyVolumeMetric.locator(".numbers__label-line")).toHaveText([
    "Avg Monthly",
    "Volume"
  ]);
  await expect(monthlyVolumeMetric.locator(".numbers__value-main")).toHaveText(
    "500-1000"
  );
  await expect(monthlyVolumeMetric.locator(".numbers__value-suffix")).toHaveText(
    "lots"
  );

  const ytdNote = monthlyVolumeMetric.locator(".numbers__note");

  await expect(ytdNote).toHaveText("* Actual 2026 YTD data");
  await expect(ytdNote).toHaveCSS("white-space", "nowrap");
  await expect(
    ytdNote.evaluate((element) => element.scrollWidth <= element.clientWidth)
  ).resolves.toBe(true);
});

test("trader development cards use observer-backed entrances", async ({ page }) => {
  await openPage(page, "/pinnacle");

  const pinnacle = page.locator(".pinnacle-page");
  await expect(pinnacle).toHaveAttribute("data-page-motion", "observer");

  const firstCard = page.locator(".pinnacle-why__item").first();
  await firstCard.scrollIntoViewIfNeeded();
  await expect(firstCard).toHaveAttribute("data-page-reveal", "revealed");
  await expectFullyRevealed(firstCard);
  await expect(firstCard).toHaveCSS("animation-name", "why-item-enter");
});

test("courses panels use observer-backed entrances", async ({ page }) => {
  await openPage(page, "/courses");

  const courses = page.locator(".courses-page");
  await expect(courses).toHaveAttribute("data-page-motion", "observer");

  const heroField = page.locator(".courses-hero__field");
  await expect(heroField).toHaveAttribute("data-page-reveal", "revealed");
  await expectFullyRevealed(heroField);
  await expect(heroField).toHaveCSS("animation-name", "courses-section-enter");

  await expect(page.locator(".courses-hero__title span").first()).toHaveCSS(
    "animation-name",
    "courses-hero-copy-enter"
  );

  const firstCourse = page.locator(".courses-card").first();
  await firstCourse.scrollIntoViewIfNeeded();
  await expect(firstCourse).toHaveAttribute("data-page-reveal", "revealed");
  await expectFullyRevealed(firstCourse);
  await expect(firstCourse).toHaveCSS("animation-name", "courses-section-enter");
});

test("motion-reduced course content remains visible", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await openPage(page, "/courses");

  await expect(page.locator(".courses-page")).toHaveAttribute(
    "data-page-motion",
    "reduced"
  );
  await expect(page.locator(".courses-card").first()).toBeVisible();
  await expect(page.locator(".courses-pricing__card").first()).toBeVisible();
});

test("event campaign sections use observer-backed entrances", async ({ page }) => {
  await openPage(page, "/atfx-wtc");

  const campaign = page.locator(".wtc-page");
  await expect(campaign).toHaveAttribute("data-page-motion", "observer");

  for (const { selector, animationName } of [
    { selector: ".wtc-region__heading", animationName: "wtc-scroll-reveal" },
    { selector: ".wtc-region__banner", animationName: "wtc-scroll-reveal" },
    { selector: ".wtc-route__stage", animationName: "wtc-stage-enter" },
    { selector: ".wtc-prizes__summary > div", animationName: "wtc-prize-row-enter" }
  ]) {
    const element = page.locator(selector).first();
    await element.scrollIntoViewIfNeeded();
    await expect(element).toHaveAttribute("data-page-reveal", "revealed");
    await expectFullyRevealed(element);
    await expect(element).toHaveCSS("animation-name", animationName);
  }
});

test("motion-reduced campaign content remains visible", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await openPage(page, "/atfx-wtc");

  await expect(page.locator(".wtc-page")).toHaveAttribute("data-page-motion", "reduced");
  await expect(page.locator(".wtc-region__heading").first()).toBeVisible();
  await expect(page.locator(".wtc-route__stage").first()).toBeVisible();
});
