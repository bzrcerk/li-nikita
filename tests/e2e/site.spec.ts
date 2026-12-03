import { expect, test } from "@playwright/test";

const locales = ["kk", "ru", "en"] as const;
const pages = ["", "education/", "education/map/", "experience/", "projects/", "beyond/", "plans/", "contact/"];

test.describe("every page in every language (FR-09, NFR-07)", () => {
  for (const lang of locales)
    for (const page of pages)
      test(`/${lang}/${page}`, async ({ page: p }) => {
        const response = await p.goto(`/${lang}/${page}`);
        expect(response?.status()).toBe(200);
        await expect(p.locator("html")).toHaveAttribute("lang", lang);
        await expect(p.locator("h1")).toHaveCount(1);
        await expect(p.locator("main#main")).toBeVisible();
        // hreflang alternates for all three languages
        for (const l of locales) await expect(p.locator(`link[rel=alternate][hreflang=${l}]`)).toHaveCount(1);
      });
});

test("root redirects by browser language (AC-05)", async ({ browser }) => {
  const context = await browser.newContext({ locale: "ru-RU" });
  const page = await context.newPage();
  await page.goto("/");
  await expect(page).toHaveURL(/\/ru\/$/);
  await context.close();
});

test("root prefers the saved language over the browser (AC-06)", async ({ browser }) => {
  const context = await browser.newContext({ locale: "ru-RU" });
  await context.addInitScript(() => localStorage.setItem("lang", "kk"));
  const page = await context.newPage();
  await page.goto("/");
  await expect(page).toHaveURL(/\/kk\/$/);
  await context.close();
});

test("root works without JavaScript via language links (FR-10)", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto("/");
  for (const l of locales) await expect(page.locator(`main a[href="/${l}/"]`)).toBeVisible();
  await context.close();
});

test("language switcher keeps the page and saves the choice (AC-03)", async ({ page }) => {
  await page.goto("/en/experience/");
  await page.getByRole("navigation", { name: "Language" }).getByRole("link", { name: "Русский" }).click();
  await expect(page).toHaveURL(/\/ru\/experience\/$/);
  expect(await page.evaluate(() => localStorage.getItem("lang"))).toBe("ru");
});

test("theme toggle switches and remembers dark mode (AC-13)", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/en/");
  const toggle = page.getByRole("switch", { name: "Dark theme" });
  await expect(page.locator("html")).not.toHaveClass(/dark/);
  await toggle.click();
  await expect(page.locator("html")).toHaveClass(/dark/);
  await page.reload();
  await expect(page.locator("html")).toHaveClass(/dark/);
});

test("unknown URL shows the trilingual 404 with home links (AC-14)", async ({ page }) => {
  const response = await page.goto("/en/nope/");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1, name: "404" })).toBeVisible();
  await expect(page.getByText("Бет табылмады")).toBeVisible();
  await expect(page.getByText("Страница не найдена")).toBeVisible();
  await page.getByRole("link", { name: "Go to home" }).click();
  await expect(page).toHaveURL(/\/en\/$/);
});

test("skip link moves focus to main content", async ({ page }) => {
  await page.goto("/en/");
  await page.keyboard.press("Tab");
  const skip = page.getByRole("link", { name: "Skip to content" });
  await expect(skip).toBeFocused();
  await skip.press("Enter");
  await expect(page).toHaveURL(/#main$/);
});

test("contact page shows public channels only (FR-08, FR-14)", async ({ page }) => {
  await page.goto("/en/contact/");
  for (const name of ["@gimglnl", "bzrcerk", "@bzrgimglnl"]) await expect(page.getByText(name).first()).toBeVisible();
  await expect(page.locator('a[href*="wa.me"], a[href^="tel:"]')).toHaveCount(0);
  for (const link of await page.locator('a[target="_blank"]').all())
    await expect(link).toHaveAttribute("rel", /noopener/);
});
