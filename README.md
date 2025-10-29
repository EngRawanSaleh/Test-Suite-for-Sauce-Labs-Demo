# Automated Test Suite for Sauce Labs Demo Website


## overview

This project automates the checkout process on [SauceDemo](https://www.saucedemo.com)  
,the tests simulate a user selection 3 random products, adding them to the cart,and successfully completing the checkout process.

---

## Tech Stack
- **Programming Language:** JavaScript 
- **Framework:** (Playwright)
- **Assertion Library:** Built-in assertions 
- **Reporting Tool:** Built-in reporter

---

## Setup Instructions

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/automated-test-suite.git
cd automated-test-suite

2. **Install dependencies**
```bash
npm install
npm install -D @playwright/test

3. ** Run the test**
npx playwright test

4. **Reporting**
you can open reports with:
npx playwright show-report


# Test Scenario
1. Log in using standard_user / secret_sauce
2. Add 3 random products to the cart
3. Proceed to checkout
4. Fill in the checkout form with user data
5. Complete the order 
6. Verify success message "Thank you for your order!"

# Project Structure
Playwright_Automation/
│
├── node_modules
├── playwright-report
├── test-results
├── tests/
│   └── saucedemo.spec.js
├── package-lock.json
├── package.json
└── README.md



# Author
developed by Rawan Saleh AL Zahrani




