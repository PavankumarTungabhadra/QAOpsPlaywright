
class ReusableMethods {
    // Author : Pavankumar T
    constructor(page) {
        /** @type {import('@playwright/test').Page} */
        this.page = page;

        this.cartIcon = page.getByRole("listitem").getByText("Cart");
        this.myCartScreen = page.getByRole("heading", { name: "My Cart" });

        this.ordersIcon = page.getByRole("listitem").getByText("ORDERS");
        this.ordersScreen = page.locator("tbody tr");

        this.signOut = page.getByRole("listitem").getByText("Sign Out");
        this.loginScreen = page.getByRole("heading", { name: "Log in" });

        this.homeIcon = page.getByRole("listitem").getByText("HOME");
        this.cardBody = page.locator("[class='card-body'] b").first();
    }

    // Author : Pavankumar T
    async navigateToHomeScreen() {
        await this.homeIcon.click();
        await this.cardBody.waitFor();
    }

    // Author : Pavankumar T
    async navigateToOrdersScreen() {
        await this.ordersIcon.click();
        await this.ordersScreen.first().waitFor();
    }

    // Author : Pavankumar T
    async doSignOut() {
        await this.signOut.click();
        await this.loginScreen.waitFor();
    }

    // Author : Pavankumar T
    async navigateToCartScreen() {
        await this.cartIcon.click();
        await this.myCartScreen.waitFor();
    }

    // Author : Pavankumar T
    async waitForClientDashBoard() {

        await this.cardBody.first().waitFor();
    }

    // Author : Pavankumar T
    getTextFieldLocatorBasedOnLabel(label) {
        return this.page.getByLabel(label, { exact: true }).locator("xpath=following::input[1]");
    }



    // Author : Pavankumar T
    getTextFieldLocatorBasedOnText(text) {
        return this.page.getByText(text,).locator("xpath=following::input[1]");
    }

    // Author : Pavankumar T
    getTextFieldLocatorBasedOnTextAndAttribute(text, value) {
        return this.page.getByText(text,).locator("xpath=following::input[@name='" + value + "']");
    }

    // Author : Pavankumar T
    async waitForTextToVisible(text) {
        await this.page.getByText("* Coupon Applied").waitFor();
    }

    // Author : Pavankumar T
    async selectDropDownOptionBasedOnNthIndex(selector, index, option) {

        const dropdown = this.page.locator(selector).nth(index);
        await dropdown.selectOption(option);
    }

    // Author : Pavankumar T
    async clickElementByButtonTextWithExactText(text) {
        await this.page.getByRole("button",{name:text,exact:true}).click();
    }

    // Author : Pavankumar T
    async clickElementByTextWithIndex(text, index)
    {
        await this.page.getByText(text).nth(index).click();
    }

    // Author : Pavankumar T
    async clickButtonBasedOnText(text) {
        await this.page.getByRole("button", { name: text, exact: true }).click();
    }
    // Author : Pavankumar T
    async clickElementByText(text)
    {
        await this.page.getByText(text).click();
    }

    // Author : Pavankumar T
    getLastTextBasedOnTextandLocator(text,locator)
    {
        return this.page.getByText(text).locator(locator).last().textContent();
    }
    
    // Author : Pavankumar T
    getLinkBasedButton(buttonName) {
        return this.page.getByRole("link", { name: buttonName });
    }
    // Author : Pavankumar T
    getButton(buttonName) {
        return this.page.getByRole("button", { name: buttonName });
    }
    // Author : Pavankumar T
    getbuttonByText(text) {
        return this.page.getByText(text);
    }

    // Author : Pavankumar T
    async getTestTate(testCaseId)
    {
        let testDataReader = new GetTestData();
        let testData = await testDataReader.getTestData(testCaseId);
        return testData;

    }

}

module.exports = { ReusableMethods };
