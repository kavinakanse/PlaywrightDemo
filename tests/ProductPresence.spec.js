const { test, expect } = require('@playwright/test');
const { POManager } = require('../PageObject/POManager');

// PageObject usage: LoginPage, DashboardPage

test('Verify ADIDAS ORIGINAL product presence after login', async ({ page }) => {
  const pOManager = new POManager(page);
  const loginPage = pOManager.getLoginPage();
  await loginPage.goTo();
  await loginPage.loginUser('user@playwright.com', 'John@1234');

  // Wait for navigation to dashboard
  await expect(page).toHaveURL('https://rahulshettyacademy.com/client/#/dashboard/dash');

  const dashboardPage = pOManager.getDashboardPage();
  // Use dashboardPage to verify product presence
  const productLocator = page.locator(".card-body b", { hasText: "ADIDAS ORIGINAL" });
  await expect(productLocator).toBeVisible();
});
