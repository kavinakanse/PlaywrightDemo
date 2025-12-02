const { LoginPage} = require('./LoginPage')
const { DashboardPage} = require('./DashboardPage')
const { CartPage } = require('./CartPage')
const { CheckoutPage } = require('./CheckoutPage')
const { OrderPage } = require('./OrdersPage');

class POManager{

    constructor(page){
        this.page = this.page;
        this.loginPage = new LoginPage(page);
        this.dashboardPage = new DashboardPage(page);
        this.cartPage = new CartPage(page);
        this.checkoutPage = new CheckoutPage(page);
        this.orderPage = new OrderPage(page);
    }


    getLoginPage(){
        return this.loginPage;
    }

    getDashboardPage(){
        return this.dashboardPage;
    }

    getCartPage(){
        return this.cartPage;
    }

    getCheckoutPage(){
        return this.checkoutPage;
    }

    getOrderPage(){
        return this.orderPage;
    }
}

module.exports = {POManager};