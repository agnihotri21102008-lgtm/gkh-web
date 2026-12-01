import { expect, test } from "@playwright/test";

test("picker search navigates to panchayat dashboard and renders KPI cards", async ({ page }) => {
  await page.goto("/hi/");
  await expect(page.locator("h1")).toContainText("अपनी ग्राम पंचायत चुनें");

  const searchBox = page.locator("#panchayat-search-input");
  await searchBox.fill("Banseli");

  const resultLink = page.locator('[role="listbox"] a', { hasText: "बांसेली" }).first();
  await expect(resultLink).toBeVisible();
  await resultLink.click();

  await expect(page).toHaveURL(/\/hi\/gram\/\?c=293961/);
  await expect(page.locator("h1")).toContainText("बांसेली");
  await expect(page.getByText("1 जुलाई 2026 से योजना बदली")).toBeVisible();
  await expect(page.getByText("डेटा नहीं मिला").first()).toBeVisible();
});
