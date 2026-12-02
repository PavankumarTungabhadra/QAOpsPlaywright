const{test,expect,request}= require('@playwright/test');

const userName="pavankumartr.91@gmail.com";
const password="Tunga@6456";
let webContext;

test.beforeAll(async({browser})=>
{
    // const context=await browser.newContext();
    // const page= await context.newPage();
    // await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    // await page.getByPlaceholder("email@example.com").fill(userName);
    // await page.getByPlaceholder("enter your passsword").fill(password);
    // await page.locator("#login").click();

    // await page.waitForLoadState('networkidle');
    // await context.storageState({path:'state.json'});
   webContext= await browser.newContext({storageState:'state.json'});
});

test('login test',async()=>
{
    const requiredProduct="ADIDAS ORIGINAL";

    const page=await  webContext.newPage();
    await page.goto("https://rahulshettyacademy.com/client");
    await page.waitForLoadState('networkidle');
      await page.locator(".card-body").filter({hasText:requiredProduct}).getByText("Add To Cart").click();
    await page.getByRole("listitem").getByText("Cart").click();
    await page.locator("div li").first().waitFor();
   await expect(page.getByText(requiredProduct)).toBeVisible();


});