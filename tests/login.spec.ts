import { test, expect } from '@playwright/test';

// Model test: read this first. Every test follows Arrange -> Act -> Assert.
test.describe('Login', () => {
  test.beforeEach(async ({ page }) => {
    // Arrange: open the login page (baseURL comes from playwright.config.ts)
    await page.goto('/');
  });

  test('valid user lands on the products page', async ({ page }) => {
    // Act
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();

    // Assert: web-first assertions wait automatically, so no sleeps are needed
    await expect(page).toHaveURL(/inventory\.html/);
    await expect(page.getByText('Products')).toBeVisible();
  });

  test('locked-out user sees an error', async ({ page }) => {
    // Act
    await page.getByPlaceholder('Username').fill('locked_out_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();

    // Assert
    // SauceDemo marks elements with data-test, so a CSS attribute locator works well here
    await expect(page.locator('[data-test="error"]')).toContainText('locked out');
  });
});
