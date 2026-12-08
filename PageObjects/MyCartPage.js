const { expect } = require('@playwright/test');
const { ReusableMethods } = require('./ReusableMethods');
class MyCartPage {

    // Author : Pavankumar T
    constructor(page,testDataContext,testData) {
       /** @type {import('@playwright/test').Page} */
       //comments
        this.page = page;
        this.testDataContext= testDataContext;
        this.testData=testData;
        this.cartSection = this.page.locator(".cartSection").first();
        this.productName = this.page.locator(".cartSection h3").first();
        this.productCost = this.page.locator("[class='prodTotal cartSection']").first().locator("p");
        this.subTotal = this.page.locator("[class='totalRow'] span").nth(1);
        this.totalCost = this.page.locator("[class='totalRow'] span").nth(4);

        this.checkoutButton = this.page.getByRole("button", { name: "Checkout" });
        this.buyNowButton = this.page.getByRole("button", { name: "Buy Now" });
        this.deleteButton = this.page.locator("[class='btn btn-danger']");
        this.continueShoppingButton = this.page.getByRole("button", { name: "Continue Shopping" });

        this.reusableMethods = new ReusableMethods(this.page);

    }



    // Author : Pavankumar T
    async validateOrderDetailsAndCheckout() {
        let itemNumber;
        let productCost;
        await this.reusableMethods.navigateToCartScreen();
        itemNumber = await this.cartSection.locator("p").first().textContent();
        this.testDataContext.set("Item Number", itemNumber);
        console.log(this.testDataContext.get("Item Number")+" is the item Number")
        await expect(this.cartSection.locator("p").nth(2)).toHaveText(" In Stock")
        productCost = (await this.productCost.textContent()).replace(/\s+/g, "");
        
        this.testDataContext.set("Product Cost", productCost);
        console.log(this.testDataContext.get("Product Cost")+" is the cost of the product");
        await expect(this.productName).toHaveText(this.testData.productName);
        await expect(this.subTotal).toHaveText(this.testDataContext.get("Product Cost"));
        await this.checkoutButton.click();

    }

}
module.exports = { MyCartPage };