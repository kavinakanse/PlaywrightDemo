const { BeforeStep, AfterStep, Before, Status, AfterAll } = require("@cucumber/cucumber");
const { POManager } = require('../../PageObject/POManager')
const path = require("path");
const { chromium } = require('playwright');



Before(async function(){
     const browser = await chromium.launch({
            headless:false
        });
        const context = await browser.newContext();
        this.page = await context.newPage();
    
        this.pOManager = new POManager(this.page);
})

BeforeStep(function(){

})

AfterStep(async function({result}){
    if(result.status  === Status.FAILED){
        await this.page.screenshot({path: 'screenshot1.png'})
    }
})

AfterAll(function(){
    console.log("I am last to exeute.")
})