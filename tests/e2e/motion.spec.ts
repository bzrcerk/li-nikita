import { expect, test } from "@playwright/test";

test.use({ reducedMotion: "reduce" });

test("reduced motion: no running animations on Home (AC-16)", async ({ page }) => {
  await page.goto("/en/");
  const running = await page.evaluate(() =>
    document.getAnimations().filter((a) => a.playState === "running" && a.effect?.getComputedTiming().iterations === Infinity).length,
  );
  expect(running).toBe(0);
});

test.describe("with motion", () => {
  test.use({ reducedMotion: "no-preference" });

  test("the marquee can be paused without a mouse (WCAG 2.2.2, review F-01)", async ({ page }) => {
    await page.goto("/en/");
    const pause = page.getByRole("button", { name: "Pause animation" });
    await pause.focus();
    await page.keyboard.press("Enter");
    await expect(pause).toHaveAttribute("aria-pressed", "true");
    const states = await page.locator(".animate-marquee").evaluateAll((els) => els.map((el) => getComputedStyle(el).animationPlayState));
    expect(states.every((s) => s === "paused")).toBe(true);
  });
});
