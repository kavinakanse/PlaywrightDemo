class LoginPage{

    constructor(page){
        this.page = page;
        this.email = page.locator("#userEmail");
        this.password = page.locator("#userPassword");
        this.signIn = page.locator("#login");

    }

    async goTo(){
        await this.page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    }

    async loginUser(username, password){
        await this.email.fill(username);
        await this.password.fill(password);
        await this.signIn.click();
        // await this.page.waitForLoadState('networkidle');
    }

}

module.exports = {LoginPage};