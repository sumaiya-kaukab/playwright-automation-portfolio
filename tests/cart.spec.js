const {login} = require('../utils/login');
import { test, expect } from '@playwright/test';

test('user can add a product to cart', async ({ page }) => {

  // Open the demo e-commerce website
  await page.goto('https://www.saucedemo.com/');

  // Login
  await login(page);

  // Verify products page
  await expect(page.locator('.title')).toHaveText('Products');

  // Add first product to cart
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();

  // Verify cart badge
  await expect(page.locator('.shopping_cart_badge')).toHaveText('1');


  // Open shopping cart
  await page.locator('.shopping_cart_link').click();

  // Verify cart page
  await expect(page.locator('.title')).toHaveText('Your Cart');

  // Verify product in cart
  await expect(
    page.locator('.inventory_item_name')
  ).toHaveText('Sauce Labs Backpack');

  // Verify checkout button
  await expect(
    page.locator('[data-test="checkout"]')
  ).toBeVisible();


  // Click checkout
  await page.locator('[data-test="checkout"]').click();

  // Verify checkout information page
  await expect(page.locator('.title')).toHaveText('Checkout: Your Information');

  // Enter customer details
  await page.locator('[data-test="firstName"]').fill('John');
  await page.locator('[data-test="lastName"]').fill('Smith');
  await page.locator('[data-test="postalCode"]').fill('12345');

  // Continue to checkout overview
  await page.locator('[data-test="continue"]').click();

  // Verify overview page
  await expect(page.locator('.title')).toHaveText('Checkout: Overview');


  // Verify product price
  await expect(
    page.locator('.inventory_item_price')
  ).toHaveText('$29.99');

  // Finish the order
  await page.locator('[data-test="finish"]').click();

  // Verify successful order confirmation
  await expect(page.locator('.title')).toHaveText('Checkout: Complete!');

  await expect(
    page.locator('.complete-header')
  ).toHaveText('Thank you for your order!');

});
