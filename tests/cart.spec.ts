// tests/cart.spec.ts
import { test, expect } from "@playwright/test";

test("user can add the backpack to the cart", async ({ page }) => {
  await page.goto("/");
  await page.getByPlaceholder("Username").fill("standard_user");
  await page.getByPlaceholder("Password").fill("secret_sauce");
  await page.getByRole("button", { name: "Login" }).click();

  await page.getByTestId("add-to-cart-sauce-labs-backpack").click();
  await expect(page.getByTestId("shopping-cart-badge")).toHaveText("1");

  await page.getByTestId("shopping-cart-link").click();
  await expect(page.getByText("Sauce Labs Backpack")).toBeVisible();
});
