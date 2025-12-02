const { expect } = require('@playwright/test');

class CartPage {

    constructor(page) {
        this.page = page;
        this.cartItemDiv = page.locator('div li');
        // this.checkout = page.locator("text=Checkout");
        this.checkoutButton = page.locator("text=Checkout");
    }

    //verifying correct item is added to cart nd checkout
    async myCart(productName) {
        await this.cartItemDiv.first().waitFor();

        const bool = await(await this.getProductLocator(productName)).isVisible();
        expect(bool).toBeTruthy();


    }

   async checkout() {
        await this.checkoutButton.click();
    }

    async getProductLocator(productName) {
        return this.page.locator("h3:has-text('" + productName + "')");
    }


}

module.exports = { CartPage }