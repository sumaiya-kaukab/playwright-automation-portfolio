const {login} = require('../utils/login');

import { test, expect } from '@playwright/test';

test('user can complete checkout successfully', async ({ page }) => {

  // Step 1: Login
  await login(page);

  // Step 2: Add product to cart
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();

  // Step 3: Open cart
  await page.locator('[data-test="shopping-cart-link"]').click();

  // Step 4: Verify product in cart
  await expect(page.locator('.inventory_item_name').first())
    .toHaveText('Sauce Labs Backpack');

  // Step 5: Start checkout
  await page.locator('[data-test="checkout"]').click();

  // Step 6: Enter customer details
  await page.locator('[data-test="firstName"]').fill('John');
  await page.locator('[data-test="lastName"]').fill('Smith');
  await page.locator('[data-test="postalCode"]').fill('12345');

  await page.locator('[data-test="continue"]').click();

  // Step 7: Verify checkout overview
  await expect(page.locator('.inventory_item_name')).toHaveCount(1);

  await expect(page.locator('.inventory_item_name').first())
    .toHaveText('Sauce Labs Backpack');

  // Step 8: Finish purchase
  await page.locator('[data-test="finish"]').click();

  // Step 9: Verify successful order
  await expect(page.locator('.complete-header'))
    .toHaveText('Thank you for your order!');

});
