# Playwright Automation Portfolio

## About This Project
This project contains end-to-end UI automation tests built using Playwright and JavaScript.

The tests use the SauceDemo demo application to practice real-world QA automation scenarios.

## Tools & Technologies
- Playwright
- JavaScript
- Node.js
- Visual Studio Code
- Git (planned)

## Test Scenarios

- Login with valid credentials
- Login with invalid credentials
- Locked-out user validation
- Add products to cart
- Remove products from cart
- Product sorting
- Checkout process
- Checkout validation
- Multiple product selection

## Project Structure

- `tests/` – Automated test cases
- `utils/` – Reusable helper functions
- `playwright.config.js` – Playwright configuration
- `package.json` – Project dependencies

## How to Run Tests

Run all tests in Chromium:

```bash
npx playwright test --project=chromium
```

Open the HTML report:

```bash
npx playwright show-report
```

## Test Results

Latest Chromium execution:
- Total tests: 11
- Passed: 11
- Failed: 0

## Application Under Test
https://www.saucedemo.com/

## Author
QA Automation Portfolio Project
