const{test,expect, chromium}=require('@playwright/test');
const { runInNewContext } = require('node:vm');


test('set timeouts',async({browser})=>
{
    test.setTimeout(6000);
    expect.configure({timeout:70000});

    const context= await browser.newContext();
    const page= await context.newPage();

    await expect(page.locator("")).toHaveText("test",{timeout:3000});
    await page.locator("").click({timeout:5000});
    

})

test.only('window maximize', async ({})=>
{
   const browser = await chromium.launch({
        headless: false,
        args: [
            '--start-maximized',
            '--window-position=0,0',
            '--window-size=1940,1100'
        ]
    });
    const context = await browser.newContext();
    const page= await context.newPage();
    await page.goto("https://rahulshettyacademy.com/")
    await page.pause();

})