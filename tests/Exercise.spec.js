const {test} = require('@playwright/test');

test('First  Playwright Exercise', async({browser})=>
{
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');
    console.log(await page.title());

    const email = page.locator("#userEmail");
    const password = page.locator("#userPassword");
    const login = page.locator("#login");
    const cardTitles = page.locator(".card-body b");

    await email.fill("user@playwright.com");
    await password.fill("John@1234");
    await login.click();

    console.log(await cardTitles.first().waitFor().textContent());
    await page.waitForLoadState('networkidle');
    const titles = await cardTitles.allTextContents();
    console.log(titles);

}

)