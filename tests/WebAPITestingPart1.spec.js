const { test, request, expect } = require('@playwright/test');
const {APIUtils} = require('./Utils/APIUtils');

const loginPayload = { userEmail: "user@playwright.com", userPassword: "John@1234" };
const orderPayload = { orders: [{ country: "India", productOrderedId: "68a961459320a140fe1ca57a" }] }

let response; 
test.beforeEach(async () => {
    const apiContext = await request.newContext();
    const apiUtils = new APIUtils(apiContext, loginPayload);
    response = await apiUtils.createOrder(orderPayload);
    
});

//create order is successfully
test('Place The Order', async ({ page }) => {

    page.addInitScript(value => {
        window.localStorage.setItem('token', value);
    }, response.token);

    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");

    await page.locator("li [routerlink*='/dashboard/myorders']").click();
    await page.locator("tbody").waitFor();
    const row = page.locator("tbody tr");

    for (let i = 0; i < await row.count(); i++) {
        const orderId = (await row.nth(i).locator("th").textContent());
        if (response.orderId.includes(orderId)) {
            await row.nth(i).locator("button").first().click();
            // console.log(`Clicked orderId: ${orderId}`);
            break;
        }
    }

    const orderIdDetails = await page.locator(".col-text").textContent();
    await page.pause();
    expect(response.orderId.includes(orderIdDetails)).toBeTruthy();
})