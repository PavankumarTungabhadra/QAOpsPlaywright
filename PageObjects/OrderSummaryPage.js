const { expect } = require('@playwright/test');
const { ReusableMethods } = require('./ReusableMethods');

class OrderSummaryPage {
    // Author : Pavankumar T
    constructor(page,testDataContext,testData) {
       /** @type {import('@playwright/test').Page} */
        this.page = page;
        this.testDataContext= testDataContext;
        this.testData=testData;
        this.successMessage = this.page.locator(".hero-primary");
        this.orderId = this.page.getByText(" Thankyou for the order. ").locator("xpath=following::label").last();

        this.reusableMethods = new ReusableMethods(this.page);

        //locators
    }

    // Author : Pavankumar T
    async getOrderId() {
        await this.successMessage.waitFor();
        await expect(this.page.getByText(" Thankyou for the order. ")).toBeVisible({ timeout: 5000 });
        await expect(this.page.getByText(this.testData.productName)).toBeVisible();
        const orderIdText = await this.orderId.textContent();
        console.log("order id -" + orderIdText);
        const orderId = orderIdText.split("|")[1].trim();
        console.log("Order ID: " + orderId);
        this.testDataContext.set("Order Id", orderId);

    }

}
module.exports = { OrderSummaryPage };