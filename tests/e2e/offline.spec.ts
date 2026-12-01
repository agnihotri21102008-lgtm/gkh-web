import { expect, test } from "@playwright/test";

test("viewed panchayat stays accessible offline with offline chip", async ({ page, context }) => {
  await page.goto("/hi/gram/?c=293961&fy=2026-27");
  await expect(page.locator("h1")).toContainText("बांसेली");

  await context.setOffline(true);
  await page.evaluate(() => window.dispatchEvent(new Event("offline")));

  await expect(page.getByText(/ऑफ़लाइन मोड/)).toBeVisible();
  await expect(page.locator("h1")).toContainText("बांसेली");
});
