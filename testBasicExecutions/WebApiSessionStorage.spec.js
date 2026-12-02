const{test,expect,request}= require('@playwright/test');
let webContext;

test.beforeAll(async({browser})=>
{
    const context= await browser.newContext();
    const page= await context.newPage();
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await page.getByPlaceholder("email@example.com").fill("pavankumartr.91@gmail.com");
    await page.getByPlaceholder("enter your passsword").fill("Tunga@6456");
    await page.getByRole("button",{name:"Login"}).click();
    await page.waitForLoadState('networkidle');
    await context.storageState({path:"state.json"});

    webContext= await browser.newContext({storageState:"state.json"});

});

test('login to client application', async()=>{
    const page= await webContext.newPage();
    const cardTitle= page.locator("[class='card-body']");
     console.log(await cardTitle.locator("b").allTextContents());
     const count=await cardTitle.count();
     console.log(count);

     console.log(await cardTitle.nth(0).textContent());
});