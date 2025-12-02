const {test} = require('@playwright/test')

test("@Web Playwright Special methods", async({page}) =>{
    await page.goto("https://rahulshettyacademy.com/angularpractice/");
    await page.getByLabel("Check me out if you Love IceCreams!").click();
    await page.getByLabel("Employed").check();
    await page.getByLabel("Gender").selectOption("Female");
    await page.getByLabel("Password").fill("123455");
    await page.getByRole("button",{name:'Submit'}).click();
    await page.getByText(" The Form has been submitted successfully!.").isVisible();
    await page.getByRole("link",{name:'Shop'}).click();
    await page.locator("app-card").filter({hasText:'Nokia Edge'}).getByRole('button').click();

    
    await page.pause();
    
})