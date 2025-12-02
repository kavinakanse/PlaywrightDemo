const {test, expect} = require('@playwright/test')

test('@Web EndToEndProject', async({page})=>{
    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');

    const productName = 'ZARA COAT 3';
    const emailValue = "user@playwright.com";
    const products = page.locator('.card-body');
    const email = page.locator("#userEmail");
    const password = page.locator("#userPassword");
    const login = page.locator("#login");
    const cardTitles = page.locator(".card-body b");

    //login page
    await email.fill(emailValue);
    await password.fill("John@1234");
    await login.click();
    
    //home page items 
    console.log(await cardTitles.first().waitFor());
    // await page.waitForLoadState('networkidle');
    const titles = await cardTitles.allTextContents();
    console.log(titles);

    //selecting particular item and adding to cart
    const count = await products.count();
    for(let i=0;i<=count;i++){
        if(await products.nth(i).locator('b').textContent() === productName){
            await products.nth(i).locator('text= Add To Cart').click();
            break;
        }
    }
    
    //verifying correct item is added to cart nd checkout
    await page.locator("[routerlink*='cart']").click();
    await page.locator('div li').first().waitFor();
    const bool = await  page.locator("h3:has-text('ZARA COAT 3')").isVisible();
    expect(bool).toBeTruthy();

    await page.locator("text=Checkout").click();

    //add cvv
    await page.locator(".field.small .input.txt").nth(0).fill("987");

    //apply coupon
    await page.locator("[name='coupon']").fill("rahulshettyacademy");
    await page.locator(".btn.btn-primary.mt-1").click();
    await expect(page.locator(".mt-1.ng-star-inserted")).toContainText("* Coupon");

    //select country
    await page.locator("[placeholder='Select Country']").pressSequentially('ind');
    const dropdown = page.locator(".ta-results.list-group.ng-star-inserted");
    await dropdown.waitFor();
    const optionCount = await dropdown.locator(".ta-item.list-group-item.ng-star-inserted").count();
    for(let i=0;i<optionCount;i++){
        const text = await dropdown.locator(".ta-item.list-group-item.ng-star-inserted").nth(i).textContent();
        if(text === " India"){
            await dropdown.locator(".ta-item.list-group-item.ng-star-inserted").nth(i).click();
            break;
        }
    }


    await expect(page.locator(".user__name [type='text']").first()).toHaveText(emailValue);
    await page.locator(".btnn").click();

    expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
    const text = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
    console.log(text);

    await page.locator("li [routerlink*='/dashboard/myorders']").click();

    // const table = page.locator("tr");
    // await page.locator("tbody tr").count();
    // for(let i=0;i<=count;i++){
    //     const orderId = await page.locator("tbody tr").nth(i).textContent();
    //     if(text.includes(orderId)){
    //         await orderId.locator("button").first().click();
    //         console.log("OrderId:  ",orderId);
    //         break;
    //     }
    // }

    await page.locator("tbody").waitFor();
   const row = page.locator("tbody tr");                   

    for (let i = 0; i <await row.count(); i++) {
        const orderId = (await row.nth(i).locator("th").textContent());
        if (text.includes(orderId)) {
            await row.nth(i).locator("button").first().click();
            // console.log(`Clicked orderId: ${orderId}`);
            break;
        }
    }

    const orderIdDetails = await page.locator(".col-text").textContent();
    expect(text.includes(orderIdDetails)).toBeTruthy();
    



    await page.pause();
    
})