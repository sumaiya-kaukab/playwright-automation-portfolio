
const { test, expect } = require('@playwright/test');

test('user can remove a product from cart', async ({ page }) => {

  // Login
  await page.goto('https://www.saucedemo.com/');

  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();

  // Add product to cart
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();

  // Open cart
  await page.locator('[data-test="shopping-cart-link"]').click();

  // Verify product is in cart
  await expect(page.locator('.cart_item')).toHaveCount(1);

  // Remove product
  await page.locator('[data-test="remove-sauce-labs-backpack"]').click();

  // Verify cart is empty
  await expect(page.locator('.cart_item')).toHaveCount(0);

});
