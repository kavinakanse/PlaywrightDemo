import {test, expect, Page} from '@playwright/test';
import { POManager } from '../PageObject/POManager';
import {CustomTest} from './Utils_ts/test-base';
// const {test, expect, Page} = require('@playwright/test')
// const { POManager} = require('../PageObject/POManager')
// const {customtest} = require('./Utils/test-base')
const dataset = JSON.parse(JSON.stringify(require('./Utils/PlaceholderTestData.json')))

for(const data of dataset){
test(`Client App Login ${data.productName}`, async({page})=>{

    const pOManager = new POManager(page);

    const loginPage = pOManager.getLoginPage();
    await loginPage.goTo();
    await loginPage.loginUser(data.username, data.password);

    const dashboardPage = pOManager.getDashBoardPage();
    await dashboardPage.searchProduct(data.productName);
    await dashboardPage.navigateToCart();
    
    const cartPage = pOManager.getCartPage();
    await cartPage.myCart(data.productName);
    await cartPage.checkout();
    
    const checkoutPage = pOManager.getCheckoutPage();
    await checkoutPage.placeOrderProcess("123",data.username, "rahulshettyacademy", "ind", " India");
    await checkoutPage.verifyEmailId(data.username);
   await  checkoutPage.submitAndGetOrderConfirmation();
    
})

}
CustomTest('Client App Full Order Flow', async({page,testDataForOrder})=>{
    
    const pOManager = new POManager(page);

    const loginPage = pOManager.getLoginPage();
    await loginPage.goTo();
    await loginPage.loginUser(testDataForOrder.username, testDataForOrder.password);

    const dashboardPage = pOManager.getDashBoardPage();
    await dashboardPage.searchProduct(testDataForOrder.productName);
    await dashboardPage.navigateToCart();
    
    const cartPage = pOManager.getCartPage();
    await cartPage.myCart(testDataForOrder.productName);
    await cartPage.checkout();
})
