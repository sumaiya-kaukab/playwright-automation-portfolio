# Playwright Automation Portfolio

## About This Project

This project contains end-to-end UI automation tests built using Playwright and JavaScript.

The tests use the SauceDemo demo application to practice real-world QA automation scenarios.

## Tools & Technologies

- Playwright
- JavaScript
- Node.js
- Visual Studio Code
- Git
- GitHub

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

- `tests/` – Contains separate test specification files for different UI scenarios.
- `utils/` – Contains reusable helper functions, including the login helper (`login.js`).
- `playwright.config.js` – Playwright configuration.
- `package.json` – Project dependencies and scripts.

## Test Organization

The tests are organised into separate specification files inside the `tests/` folder. This makes individual scenarios easier to maintain and execute.

A reusable login helper is maintained in `utils/login.js`. It contains the common login steps and can be imported into multiple test files, reducing code duplication and improving maintainability.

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

Latest recorded Chromium execution:

- Total tests: 11
- Passed: 11
- Failed: 0

## Application Under Test

[https://www.saucedemo.com/](https://www.saucedemo.com/)

## Author

QA Automation Portfolio Project
