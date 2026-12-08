const { ReusableMethods } = require("./ReusableMethods");
const { expect } = require("@playwright/test");

class MyOrdersPage{
    // Author : Pavankumar T
    constructor(page,testDataContext,testData) {
       /** @type {import('@playwright/test').Page} */
        this.page = page;
        this.testDataContext= testDataContext;
        this.testData=testData;

        this.reusableMethods = new ReusableMethods(this.page);
    
        this.rows = this.page.locator("tbody tr");
        this.orderSummary = this.page.locator("[class='email-container']");

    }

    // Author : Pavankumar T
    async verifyOrderInMyOrdersTable()
    {

        console.log(this.testDataContext.get("Order Id")+"----");
         await this.orderSummary.waitFor();
         await expect(this.page.getByText(this.testDataContext.get("Order Id"))).toBeVisible();
         await expect(this.orderSummary.filter({ hasText: this.testData.userName})).toBeVisible();
    }
}
module.exports={MyOrdersPage};