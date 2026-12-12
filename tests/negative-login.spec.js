
const { test, expect } = require('@playwright/test');

test('user cannot login with invalid credentials', async ({ page }) => {

  // Open SauceDemo
  await page.goto('https://www.saucedemo.com/');

  // Enter invalid username
  await page.locator('[data-test="username"]').fill('wrong_user');

  // Enter invalid password
  await page.locator('[data-test="password"]').fill('wrong_password');

  // Click login
  await page.locator('[data-test="login-button"]').click();

  // Verify error message
  await expect(page.locator('[data-test="error"]'))
    .toContainText('Username and password do not match');

});
