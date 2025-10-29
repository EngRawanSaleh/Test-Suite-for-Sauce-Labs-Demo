const { test, expect } = require('@playwright/test');

test('Complete checkout flow on SauceDemo', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  // Login
  await page.fill('#user-name', 'standard_user');
  await page.fill('#password', 'secret_sauce');
  await page.click('#login-button');
  await page.waitForSelector('.inventory_item');
  await await page.waitForURL('**/inventory.html');


  // Select 3 random items
  const items = await page.$$('.inventory_item button')
  const randomItems = items.sort(() => 0.5 - Math.random()).slice(0, 3);
  for (const item of randomItems) {
    await item.click();
  }

  // Go to cart
  await page.click('.shopping_cart_link');
  await expect(page).toHaveURL(/cart.html/);

  // Checkout
  await page.click('#checkout');
  await page.fill('#first-name', 'Rawan');
  await page.fill('#last-name', 'S');
  await page.fill('#postal-code', '12345');
  await page.click('#continue');
  await page.click('#finish');

  // Verify checkout success
  await expect(page.locator('.complete-header')).toHaveText('Thank you for your order!');
});
