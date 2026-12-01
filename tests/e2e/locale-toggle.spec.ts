import { expect, test } from "@playwright/test";

test("locale toggle switches between Hindi and English preserving panchayat query", async ({ page }) => {
  await page.goto("/hi/gram/?c=293961&fy=2026-27");
  await expect(page.locator("h1")).toContainText("बांसेली");

  await page.getByRole("link", { name: /Switch to English/i }).click();
  await expect(page).toHaveURL(/\/en\/gram\/\?c=293961&fy=2026-27/);
  await expect(page.locator("h1")).toContainText("Banseli");
});
