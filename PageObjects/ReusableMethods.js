
class ReusableMethods {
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

    async navigateToHomeScreen() {
        await this.homeIcon.click();
        await this.cardBody.waitFor();
    }

    async navigateToOrdersScreen() {
        await this.ordersIcon.click();
        await this.ordersScreen.first().waitFor();
    }

    async doSignOut() {
        await this.signOut.click();
        await this.loginScreen.waitFor();
    }

    async navigateToCartScreen() {
        await this.cartIcon.click();
        await this.myCartScreen.waitFor();
    }

    async waitForClientDashBoard() {

        await this.cardBody.first().waitFor();
    }

    getTextFieldLocatorBasedOnLabel(label) {
        return this.page.getByLabel(label, { exact: true }).locator("xpath=following::input[1]");
    }



    getTextFieldLocatorBasedOnText(text) {
        return this.page.getByText(text,).locator("xpath=following::input[1]");
    }

    getTextFieldLocatorBasedOnTextAndAttribute(text, value) {
        return this.page.getByText(text,).locator("xpath=following::input[@name='" + value + "']");
    }

    async waitForTextToVisible(text) {
        await this.page.getByText("* Coupon Applied").waitFor();
    }

    async selectDropDownOptionBasedOnNthIndex(selector, index, option) {

        const dropdown = this.page.locator(selector).nth(index);
        await dropdown.selectOption(option);
    }

    async clickElementByButtonTextWithExactText(text) {
        await this.page.getByRole("button",{name:text,exact:true}).click();
    }

    async clickElementByTextWithIndex(text, index)
    {
        await this.page.getByText(text).nth(index).click();
    }

    async clickButtonBasedOnText(text) {
        await this.page.getByRole("button", { name: text, exact: true }).click();
    }
    async clickElementByText(text)
    {
        await this.page.getByText(text).click();
    }

    getLastTextBasedOnTextandLocator(text,locator)
    {
        return this.page.getByText(text).locator(locator).last().textContent();
    }
    
    getLinkBasedButton(buttonName) {
        return this.page.getByRole("link", { name: buttonName });
    }
    getButton(buttonName) {
        return this.page.getByRole("button", { name: buttonName });
    }
    getbuttonByText(text) {
        return this.page.getByText(text);
    }

    async getTestTate(testCaseId)
    {
        let testDataReader = new GetTestData();
        let testData = await testDataReader.getTestData(testCaseId);
        return testData;

    }

}

module.exports = { ReusableMethods };
