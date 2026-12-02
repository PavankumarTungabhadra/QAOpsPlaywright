const { test, request, expect } = require('@playwright/test');
let webContext;
const userName = "pavankumartr.91@gmail.com";
const password = "Tunga@6456"; 



test('Security Testing ', async ({browser}) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await page.getByPlaceholder("email@example.com").fill(userName);
    await page.getByPlaceholder("enter your passsword").fill(password);
    await page.locator("#login").click();
    await page.waitForLoadState('networkidle');
    await page.getByRole("button", { name: "ORDERS" }).click();
    await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=*",
         route => route.continue({ url: "https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=621661f884b053f6765465b6" }));
       const viewButton=   page.getByRole("button",{name:"View"}).first();
         await viewButton.waitFor();
         await viewButton.click();
    await expect(page.locator("p").last()).toHaveText("You are not authorize to view this order");
})