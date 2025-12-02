const {test, expect} = require('@playwright/test');
const { log } = require('console');
const { request } = require('http');

test(' First Playwright Test', async ({browser})=> 
{
    // chrome - Plugins/cookies
   const context = await browser.newContext();
   const page = await context.newPage();

//    page.route('**/*.css', route=> route.abort());
    page.on('request',request=> console.log(request.url()));
    page.on('response', response=>console.log(response.url(), response.status()))

    
   await page.goto("http://www.rahulshettyacademy.com/loginpagePractise/");
   console.log(await page.title());
   const username = page.locator("#username");
   const password = page.locator("#password");
   const signIn = page.locator("#signInBtn");
   const cardTitles = page.locator(".card-body a");

   await username.fill("rahul");
   await password.fill("rahul1234");
   await signIn.click();
   console.log(await page.locator("[style*='block']").textContent());
   await expect(page.locator("[style*='block']")).toContainText('Incorrect');

   await username.fill("rahulshettyacademy");
   await password.fill("learning");
   await signIn.click();

//    console.log(await cardTitles.first().textContent());
//    console.log(await cardTitles.nth(1).textContent());

   const allTitles = await cardTitles.allTextContents();
   console.log(allTitles);



});

test('Page Playwright Test', async({page})=>{  //.only is used execute only this test and skip remaining

    await page.goto("https://www.google.com/");
    console.log(await page.title());
    await expect(page).toHaveTitle("Google");
});

test('UI Controls', async({page})=>{
    await page.goto("http://www.rahulshettyacademy.com/loginpagePractise/");

    const radioButton = await page.locator(".radiotextsty");
    const dropdown = await page.locator("select.form-control");
    const documentList = page.locator("[href*='documents-request']");

    radioButton.last().click();

    await dropdown.selectOption("consult");
    
    await page.locator("#okayBtn").click();
    console.log(await radioButton.last().isChecked());
    await expect(radioButton.last()).toBeChecked();

    await page.locator("#terms").click();
    await expect(page.locator("#terms")).toBeChecked();
    await page.locator("#terms").uncheck();
    expect(await page.locator("#terms").isChecked()).toBeFalsy();
    await expect(documentList).toHaveAttribute("class","blinkingText");

    // await page.pause();
   
});

test('Child windows hadl', async({browser})=>
{
    const context = await browser.newContext();
    const page = await context.newPage();
    const username = page.locator("#username");

    await page.goto("http://www.rahulshettyacademy.com/loginpagePractise/");
    const documentLink = page.locator("[href*='documents-request']");

    const [newPage] = await Promise.all([
        context.waitForEvent('page'),//listen for any new page pending,rejected,fulfilled
        documentLink.click(),
    ])

    const text = await newPage.locator(".red").textContent();
    const arrayText = text.split("@");
    const domain = arrayText[1].split(" ")[0];
    // console.log(domain);
    await page.locator("#username").fill(domain);
    await page.pause();
    console.log(await page.locator("#username").inputValue());
});
 
