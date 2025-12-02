const  {test,expect} = require('@playwright/test')

// test.describe.configure({mode: 'serial'})
test('Popup Validations', async({page})=>{

    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");

    await expect(page.locator("#displayed-text")).toBeVisible();
    await page.locator("#hide-textbox").click();
    await  expect(page.locator("#displayed-text")).toBeHidden();


    await page.pause();
    page.on('dialog',dialog=>dialog.accept()); // to accept any dialog box then use accept() to reject any dialog box use dismiss()
    await page.locator("#confirmbtn").click();

    await page.locator("#mousehover").hover();

    const framePage = page.frameLocator("#courses-iframe");
    await framePage.locator("li a[href*='lifetime-access']:visible").click()
    const textcheck = await framePage.locator(".text h2").textContent();
    console.log(textcheck.split(" ")[1]);

    // await page.goto("https://google.com");
    // await page.goBack();
    // await page.goForward();
})

test('Screenshot & Visual Comparision', async({page})=>{
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    await expect(page.locator("#displayed-text")).toBeVisible();
    await page.locator("#displayed-text").screenshot({path:'partialScreenshot.png'});
    await page.locator("#hide-textbox").click();
    await page.screenshot({path:'screenshot.png'})
    await  expect(page.locator("#displayed-text")).toBeHidden();

})

test('visual', async({page})=>{
    await page.goto("https://www.google.com/");
    expect(await page.screenshot()).toMatchSnapshot('landing.png');
})