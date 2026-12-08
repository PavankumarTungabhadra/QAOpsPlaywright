const { ReusableMethods } = require('./ReusableMethods');
const { GetTestData } = require('../Utilities/GetTestData');

class ClientDashBoardPage {
    // Author : Pavankumar T
    constructor(page,testDataContext,testData) {
        /** @type {import('@playwright/test').Page} */
        this.page = page;
        this.testDataContext=testDataContext;
        this.testData=testData;
        this.reusableMethods = new ReusableMethods(this.page);
        this.cardBody = this.page.locator(".card-body");
        this.addToCartButton = 'button:has-text("Add To Cart")';
        this.productCartedPopUp = this.page.getByText("Product Added To Cart", { exact: true });
    }

    

    // Author : Pavankumar T
    async selectItem() {
        
        await this.reusableMethods.waitForClientDashBoard();
        await this.cardBody.filter({ hasText: this.testData.productName}).locator(this.addToCartButton).click();
        await this.productCartedPopUp.waitFor();
    }
}
module.exports = { ClientDashBoardPage };