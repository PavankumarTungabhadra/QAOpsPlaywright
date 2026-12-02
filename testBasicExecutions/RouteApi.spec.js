
const { test, request, expect } = require('@playwright/test');
const { webcrypto } = require('node:crypto');
const userName = "pavankumartr.91@gmail.com";
const password = "Tunga@6456";
const fakePayload={"data":[],"message":"No Orders"};

let webContext;

test.beforeAll(async ({ browser }) => {

    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await page.getByPlaceholder("email@example.com").fill(userName);
    await page.getByPlaceholder("enter your passsword").fill(password);
    await page.locator("#login").click();

    await page.waitForLoadState('networkidle');

    await context.storageState({path:'state.json'});
    webContext= await browser.newContext({storageState:'state.json'});

})

test('route Api Test',async()=>
{
    const page= await webContext.newPage();
    await page.goto("https://rahulshettyacademy.com/client");
    
    await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/6ae85e2092a4341c4cfdaeb5",async route=>
    {
        const response= await page.request.fetch(route.request());
        let body= JSON.stringify(fakePayload);

        route.fulfill(
            {
                response,
                body,
            });

    });

    await page.getByRole("button",{name:"ORDERS"}).click();
    await page.pause();
    
});
