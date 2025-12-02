class OrderPage{

    constructor(page){
        this.page = page;
        this.orderBtn = page.locator("li [routerlink*='/dashboard/myorders']");
        this.orderTable = page.locator("tbody");
        this.row = page.locator("tbody tr");
    }

    async getOrderHistory(expectedOrderId){
        await this.orderBtn.click();
        await this.orderTable.waitFor();
       
        for (let i = 0; i <await this.row.count(); i++) {
            const orderId = (await this.row.nth(i).locator("th").textContent());
            
            if (orderId.includes(expectedOrderId)) {
                console.log("MATCHED! Clicking row", i);
                await this.row.nth(i).locator("button").first().click();
                // console.log(`Clicked orderId: ${orderId}`);
                break;
            }
        }
        // const orderIdDetails = await this.page.locator(".col-text").textContent();
        // expect(orderIdDetails.includes(expectedOrderId)).toBeTruthy();
}
}

module.exports = {OrderPage};