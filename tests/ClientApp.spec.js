const {test, expect} = require("@playwright/test")

test('client app login using special method', async({page})=>{
    const email = "user@playwright.com";
    const password = "John@1234";

    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");

    //Login page
    await page.getByPlaceholder("email@example.com").fill(email);
    await page.getByPlaceholder("enter your passsword").fill(password);
    await page.getByRole("button", {name:"Login"}).click();

    //Home page
    await page.waitForLoadState('networkidle');
    await page.locator(".card-body").filter({hasText:"ZARA COAT 3"}).getByRole("button",{name:"Add To Cart"}).click();

    await page.getByRole("Listitem").getByRole("button",{name:"Cart"}).click();

    await page.locator('div li').first().waitFor();
    expect(await page.getByText("ZARA COAT 3")).toBeVisible();
    
    await page.getByRole("button", {name:"Checkout"}).click();

    // await page.getByLabel("CVV Code ?").fill("123");

    await page.pause();


    await page.getByPlaceholder("Select Country").pressSequentially("ind");
    await page.getByRole("button", {name:"India"}).nth(1).click();

    await page.getByText("PLACE ORDER").click();

    await page.getByText(" Thankyou for the order. ").toBeVisible();



})