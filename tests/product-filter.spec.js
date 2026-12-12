
import { test, expect } from '@playwright/test';

test('user can filter products by price', async ({ page }) => {

  // Login
  await page.goto('https://www.saucedemo.com/');

  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();

  // Filter products from low to high
  await page.locator('[data-test="product-sort-container"]').selectOption('lohi');

  // Get all product prices
  const prices = await page.locator('.inventory_item_price').allTextContents();

  // Convert prices into numbers
  const numericPrices = prices.map(price => Number(price.replace('$', '')));

  // Verify prices are sorted in ascending order
  const sortedPrices = [...numericPrices].sort((a, b) => a - b);

  expect(numericPrices).toEqual(sortedPrices);

});
