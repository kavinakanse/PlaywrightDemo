const{test, expect} = require("@playwright/test")

test('@QW security test request intercept', async({page})=>{
    //login and reach order page
    await page.goto("https://rahulshettyacademy.com/client");
    await page.locator("#userEmail").fill("user@playwright.com");
    await page.locator("#userPassword").fill("John@1234");
    await page.locator("[value='Login']").click();
    await page.waitForLoadState('networkidle');
    await page.locator(".card-body b").first().waitFor();
    await page.locator("li [routerlink*='myorders']").click();
    await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=*",
        route=>route.continue({url:"https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=691461b25008f6a90919e845"})
    );

    await page.locator("button:has-text('View')").first().click();
    await expect(page.locator('p').last()).toHaveText("You are not authorize to view this order");

})