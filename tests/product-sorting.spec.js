
const { test, expect } = require('@playwright/test');

test('user can sort products by price high to low', async ({ page }) => {

  // Login
  await page.goto('https://www.saucedemo.com/');

  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();

  // Sort products from high to low
  await page.locator('[data-test="product-sort-container"]').selectOption('hilo');

  // Get product prices
  const prices = await page.locator('.inventory_item_price').allTextContents();

  // Convert prices into numbers
  const numericPrices = prices.map(price => Number(price.replace('$', '')));

  // Verify descending order
  const sortedPrices = [...numericPrices].sort((a, b) => b - a);

  expect(numericPrices).toEqual(sortedPrices);

});
