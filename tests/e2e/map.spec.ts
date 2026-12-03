import { expect, test } from "@playwright/test";

const node = (page: import("@playwright/test").Page, code: string) =>
  page.getByRole("button", { name: new RegExp(`^${code} `) });

test.beforeEach(async ({ page }) => {
  await page.goto("/en/education/map/");
});

test("selecting a course opens details and announces prerequisites (AC-17)", async ({ page }) => {
  await node(page, "CSCI2105").click();
  await expect(node(page, "CSCI2105")).toHaveAttribute("aria-pressed", "true");
  const panel = page.getByRole("region", { name: /Algorithms/ });
  await expect(panel).toBeVisible();
  await expect(page.getByText("Prerequisites of CSCI2105: 2")).toBeAttached();
});

test("Unlocks mode counts descendants (AC-18)", async ({ page }) => {
  await node(page, "CSCI1102").click();
  await page.getByText("Unlocks", { exact: true }).first().click();
  await expect(page.getByText("Unlocks of CSCI1102: 5")).toBeAttached();
});

test("search finds a course in Kazakh without special letters, and reports no match (AC-19)", async ({ page }) => {
  await page.goto("/kk/education/map/");
  const search = page.getByRole("combobox");
  await search.fill("деректер");
  await expect(page.getByRole("option").first()).toBeVisible();
  await search.press("Enter");
  await expect(page.locator('svg [aria-pressed="true"]')).toHaveCount(1);

  await search.fill("zzzz");
  await expect(page.getByRole("option")).toHaveCount(0);
  await expect(page.getByText(/zzzz/)).toBeVisible();
});

test("zoom and reset (AC-20)", async ({ page, isMobile }) => {
  test.skip(isMobile, "zoom buttons are covered by the desktop run");
  // The pan/zoom view is a CSS transform on the graph's root <g>.
  const graph = page.locator("svg[role=group] > g").first();
  const transform = () => graph.evaluate((el) => (el as SVGGElement).style.transform);
  await expect.poll(transform).not.toBe("");
  const before = await transform();
  await page.getByRole("button", { name: "Zoom in" }).click();
  await expect.poll(transform).not.toBe(before);
  await page.getByRole("button", { name: "Reset" }).click();
  await expect.poll(transform).toBe(before);
});

test("keyboard: Enter selects, Escape clears (AC-21)", async ({ page }) => {
  await node(page, "CSCI1103").focus();
  await page.keyboard.press("Enter");
  await expect(node(page, "CSCI1103")).toHaveAttribute("aria-pressed", "true");
  await page.keyboard.press("Escape");
  await expect(page.getByRole("button", { name: "Close details" })).toHaveCount(0);
});

test("list view is available as a non-graphical alternative (AC-21)", async ({ page }) => {
  await page.getByText("List view").click();
  await expect(page.locator("details[open]")).toContainText("CSCI2105");
});
