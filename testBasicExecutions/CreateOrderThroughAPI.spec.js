
const { test, expect, request } = require('@playwright/test');
const { ApiTestUtils}= require('../utils/ApiTestUtils');

const loginPayload = { userEmail: "pavankumartr.91@gmail.com", userPassword: "Tunga@6456" };
const createOrderPayload = { orders: [{ country: "New Zealand", productOrderedId: "6960eae1c941646b7a8b3ed3" }] };
let token;
let orderID;
let response;

test.beforeAll(async () => {
    const apiContext = await request.newContext();
    const apiTestUtils=new ApiTestUtils(apiContext,loginPayload);
  response= await  apiTestUtils.createdOrder(createOrderPayload);
  token= response.token;
  orderID=response.orderID;
});

test('create and verify order details', async ({ page }) => {

    await page.addInitScript(value => {
        window.localStorage.setItem('token', value)
    }, token);
    
    console.log("order id is "+orderID);
    await page.goto("https://rahulshettyacademy.com/client/#/dashboard/myorders");
    const orderTable = page.locator("tbody tr");
    await orderTable.first().waitFor();
    await orderTable.filter({ hasText: orderID }).getByRole("button", { name: "View" }).click();
    const orderSummary = page.locator("[class*='col-md-']").nth(1);
    await orderSummary.waitFor();
    await expect(orderSummary.filter({ hasText: orderID })).toBeVisible();
    await page.getByText("View Orders").click();
    await page.pause();
});