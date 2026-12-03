import { expect, test } from "@playwright/test";

test.use({ viewport: { width: 360, height: 740 } });

test("mobile menu: aria-expanded, focus trap, Escape (3.4)", async ({ page }) => {
  await page.goto("/en/");
  const toggle = page.getByRole("button", { name: "Open menu" });
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await toggle.click();
  const close = page.getByRole("button", { name: "Close menu" });
  await expect(close).toHaveAttribute("aria-expanded", "true");

  const menu = page.locator("#mobile-menu");
  await expect(menu).toBeVisible();
  const links = menu.getByRole("link");
  const count = await links.count();

  // Tab past the last link wraps back to the toggle; Shift+Tab from the toggle goes to the last link.
  await close.focus();
  for (let i = 0; i < count; i++) await page.keyboard.press("Tab");
  await expect(links.last()).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(close).toBeFocused();
  await page.keyboard.press("Shift+Tab");
  await expect(links.last()).toBeFocused();

  await page.keyboard.press("Escape");
  await expect(menu).toBeHidden();
  await expect(page.getByRole("button", { name: "Open menu" })).toBeFocused();
});

test("mobile menu link navigates and closes the menu", async ({ page }) => {
  await page.goto("/en/");
  await page.getByRole("button", { name: "Open menu" }).click();
  await page.locator("#mobile-menu").getByRole("link", { name: "Projects" }).click();
  await expect(page).toHaveURL(/\/en\/projects\/$/);
  await expect(page.locator("#mobile-menu")).toBeHidden();
});

test("no horizontal scroll at 360px", async ({ page }) => {
  for (const path of ["/kk/", "/ru/education/", "/en/projects/", "/kk/contact/"]) {
    await page.goto(path);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow, path).toBeLessThanOrEqual(0);
  }
});
