const { login } = require('../utils/login');

import { test, expect } from '@playwright/test';

test('checkout should require customer information', async ({ page }) => {

  // Login
  await login(page);
  
  // Add product
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();

  // Open cart
  await page.locator('[data-test="shopping-cart-link"]').click();

  // Start checkout
  await page.locator('[data-test="checkout"]').click();

  // Try continuing without customer details
  await page.locator('[data-test="continue"]').click();

  // Verify error message
  await expect(page.locator('[data-test="error"]'))
    .toContainText('First Name is required');

});
