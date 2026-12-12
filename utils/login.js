
async function login(page) {
    // Open SauceDemo
    await page.goto('https://www.saucedemo.com/');

    // Enter username
    await page.locator('[data-test="username"]').fill('standard_user');

    // Enter password
    await page.locator('[data-test="password"]').fill('secret_sauce');

    // Click login
    await page.locator('[data-test="login-button"]').click();
}

module.exports = { login };
