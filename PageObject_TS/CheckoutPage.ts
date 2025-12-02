import { Locator, Page, expect } from "@playwright/test";


export class CheckoutPage {

    page:Page;
    cvv:Locator;
    coupon:Locator;
    applyCoupone:Locator
    couponText:Locator;
    selectCountry:Locator;
    dropdown:Locator;
    emailVerify:Locator;
    placeOrder:Locator;
    orderId:Locator;
    orderConfirmationText:Locator;


    constructor(page:Page) {

        this.page =page;
        this.cvv = page.locator(".field.small .input.txt");
        this.coupon = page.locator("[name='coupon']");
        this.applyCoupone = page.locator(".btn.btn-primary.mt-1");
        this.couponText = page.locator(".mt-1.ng-star-inserted")
        this.selectCountry = page.locator("[placeholder='Select Country']");
        this.dropdown = page.locator(".ta-results.list-group.ng-star-inserted");
        this.emailVerify = page.locator(".user__name [type='text']");
        this.placeOrder = page.locator(".btnn");
        this.orderId = page.locator(".em-spacer-1 .ng-star-inserted");
        this.orderConfirmationText = page.locator(".hero-primary");
    }

    async placeOrderProcess(cvvCode:string, emailValue:string, couponCode:string, countryCode:string, countryName:string) {
        await this.cvv.nth(0).fill(cvvCode);

        //apply coupon
        await this.coupon.fill(couponCode);
        await this.applyCoupone.click();
        await expect(this.couponText).toContainText("* Coupon");

        //select country
        await this.selectCountry.pressSequentially(countryCode);

        await this.dropdown.waitFor();
        const optionCount = await this.dropdown.locator(".ta-item.list-group-item.ng-star-inserted").count();
        for (let i = 0; i < optionCount; i++) {
            const text = await this.dropdown.locator(".ta-item.list-group-item.ng-star-inserted").nth(i).textContent();
            if (text === countryName) {
                await this.dropdown.locator(".ta-item.list-group-item.ng-star-inserted").nth(i).click();
                break;
            }
        }
    }

    async verifyEmailId(user:string) {
        await expect(this.emailVerify.first()).toHaveText(user);

    }

    async submitAndGetOrderConfirmation() {
        await this.placeOrder.click();
         await expect(this.orderConfirmationText).toHaveText(" Thankyou for the order. ");
        return await this.orderId.textContent();
    }


}

// module.exports = { CheckoutPage };