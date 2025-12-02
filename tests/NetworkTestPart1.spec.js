const { test, request, expect } = require('@playwright/test');
const {APIUtils} = require('./Utils/APIUtils');

const loginPayload = { userEmail: "user@playwright.com", userPassword: "John@1234" };
const orderPayload = { orders: [{ country: "India", productOrderedId: "68a961459320a140fe1ca57a" }] };
const fakePayloadOrder = {data:[],message:"No Orders"}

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

    await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*",
        async route=>{
           const response =await page.request.fetch(route.request());
           let body = JSON.stringify(fakePayloadOrder); //converts js object to json object
           route.fulfill(
            {
                response,
                body,
            })

        });


    await page.locator("li [routerlink*='/dashboard/myorders']").click();
    await page.waitForResponse("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*")
    console.log(await page.locator(".mt-4").textContent());
  
})