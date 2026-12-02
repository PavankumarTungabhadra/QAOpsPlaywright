const { expect } = require('@playwright/test');
const { customtest } = require('../utils/fixtures.js');

customtest('create order using custom fixtures', async ({ authenticatedPage, createOrder,testDataForOrder }) => {
    await authenticatedPage.goto("https://rahulshettyacademy.com/client");
    await authenticatedPage.getByRole("button", { name: "ORDERS" }).click();
    //  await authenticatedPage.waitforLoadState('networkidle');
    await authenticatedPage.locator("tbody").first().waitFor();
    console.log(createOrder.orderID + " is the order id");
    await authenticatedPage.locator("tbody tr").filter({ hasText: createOrder.orderID }).getByRole("button", { name: "View" }).click();
    await authenticatedPage.waitForLoadState('networkidle');
    console.log(testDataForOrder.productName);
    await authenticatedPage.pause();

});



