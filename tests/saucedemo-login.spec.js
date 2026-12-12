
const { test, expect } = require('@playwright/test');

test('locked out user cannot login', async ({ page }) => {

  // Open SauceDemo
  await page.goto('https://www.saucedemo.com/');

  // Enter locked out user credentials
  await page.locator('[data-test="username"]').fill('locked_out_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');

  // Click login
  await page.locator('[data-test="login-button"]').click();

  // Verify error message
  await expect(page.locator('[data-test="error"]'))
    .toContainText('Sorry, this user has been locked out');

});
