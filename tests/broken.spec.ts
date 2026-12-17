import { test, expect } from "@playwright/test";

// This test FAILS ON PURPOSE. Run it, read the report or trace,
// work out why it fails, then fix it.
test("inventory title is shown", { tag: "@exercise" }, async ({ page }) => {
  await page.goto("/");
  await page.getByPlaceholder("Username").fill("standard_user");
  await page.getByPlaceholder("Password").fill("secret_sauce");
  await page.getByRole("button", { name: "Login" }).click();

  await expect(page.locator(".title")).toHaveText("Products");
});
