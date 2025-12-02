const {test, expect} = require('@playwright/test');

test('@Web Login Demo', async({browser})=>{
    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await page.locator("#userEmail").fill("user@playwright.com");
    await page.locator("[type='password']").fill("John@1234");

    await page.pause();
    await page.locator(".login-btn").click();

    await expect(page.locator("li button").nth(3)).toBeVisible();

});

test('Page Playwright Demo', async ({page})=>{
    await page.goto("https://google.com");
    await page.pause();
})