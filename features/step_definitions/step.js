const { When, Then, Given } = require('@cucumber/cucumber')
const { POManager } = require('../../PageObject/POManager')
const {expect} = require('@playwright/test')


Given('Login to Ecommerce website with {string} and {string}', { timeout: 90 * 1000 }, async function (username, password) {
    // Write code here that turns the phrase above into concrete actions

    this.username = username;
    this.password = password;
    const loginPage = this.pOManager.getLoginPage();
    await loginPage.goTo();
    await loginPage.loginUser(username, password);
});

When('Add {string} to cart', async function (productName) {
    // Write code here that turns the phrase above into concrete actions
    this.dashboardPage = this.pOManager.getDashboardPage();
    await this.dashboardPage.searchProduct(productName);
    await this.dashboardPage.navigateToCart();
});

Then('Verify {string} is displayed in the cart', async function (productName) {
    // Write code here that turns the phrase above into concrete actions
    const cartPage = this.pOManager.getCartPage();
    await cartPage.myCart(productName);
    await cartPage.checkout();
});

When('Enter valid details and place the order', async function () {
    // Write code here that turns the phrase above into concrete actions
    const checkoutPage = this.pOManager.getCheckoutPage();
    await checkoutPage.placeOrderProcess("123", this.username, "rahulshettyacademy", "ind", " India");
    await checkoutPage.verifyEmailId(this.username);
    await checkoutPage.submitAndGetOrderConfirmation();
});

Then('Verify the order is diplayed in order history', { timeout: 60 * 1000 }, async function () {
    // Write code here that turns the phrase above into concrete actions
    const orderPage = this.pOManager.getOrderPage();
    await orderPage.getOrderHistory(this.orderId);
});

Given('Login to Ecommerce2 website with {string} and {string}', async function (user, pwd) {
    // Write code here that turns the phrase above into concrete actions
    await this.page.goto("http://www.rahulshettyacademy.com/loginpagePractise/");
    console.log(await this.page.title());
    const username = this.page.locator("#username");
    const password = this.page.locator("#password");
    const signIn = this.page.locator("#signInBtn");
    const cardTitles = this.page.locator(".card-body a");

    await username.fill(user);
    await password.fill(pwd);
    await signIn.click();
});

 Then('Verify Error message is displayed.', async function () {
           console.log(await this.page.locator("[style*='block']").textContent());
   await expect(this.page.locator("[style*='block']")).toContainText('Incorrect');
         });

//
//    console.log(await page.locator("[style*='block']").textContent());
//    await expect(page.locator("[style*='block']")).toContainText('Incorrect');

//    await username.fill("rahulshettyacademy");
//    await password.fill("learning");
//    await signIn.click();
