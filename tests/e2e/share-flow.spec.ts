import { expect, test } from "@playwright/test";

test("share button opens share card fallback with PNG preview and copy link", async ({ page }) => {
  await page.goto("/hi/gram/?c=293961&fy=2026-27");
  await expect(page.locator("h1")).toContainText("बांसेली");

  const shareBtn = page.getByRole("button", { name: /WhatsApp पर शेयर करें/i });
  await expect(shareBtn).toBeVisible();
  await shareBtn.click();

  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await expect(dialog.locator("img")).toBeVisible();
  await expect(dialog.getByRole("button", { name: /लिंक कॉपी करें/i })).toBeVisible();
});
