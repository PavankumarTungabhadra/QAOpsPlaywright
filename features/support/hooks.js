const { Before, After, BeforeStep,AfterStep, Status} = require('@cucumber/cucumber');
const { chromium } = require('@playwright/test');

Before({tag: "@regression"}, async function () {

    this.browser = await chromium.launch({
        headless: false
    });

    this.context = await this.browser.newContext();

    this.page = await this.context.newPage();

});

After({tag: "@regression"},async function () {

    await this.browser?.close();

});

BeforeStep({tag: "@regression"},function ()
{

});

AfterStep({tag: "@regression"},async function({result}){
   

    if(result.status===Status.FAILED)
    {
        this.page.screenshot({path:'Failed Screenshot.png'});
    }
})