// tests/triage.spec.ts
import { test, expect } from "@playwright/test";

test("add to cart (wrong locator)", { tag: "@exercise" }, async ({ page }) => {
  await page.goto("/");
  await page.getByPlaceholder("Username").fill("standard_user");
  await page.getByPlaceholder("Password").fill("secret_sauce");
  await page.getByRole("button", { name: "Login" }).click();
  await page.getByTestId("add-to-cart-backpack").click(); // real id: add-to-cart-sauce-labs-backpack
  await expect(page.getByTestId("shopping-cart-badge")).toHaveText("1");
});
