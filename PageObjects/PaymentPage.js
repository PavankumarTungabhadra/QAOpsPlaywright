const { expect } = require('@playwright/test');
const { ReusableMethods } = require('./ReusableMethods');
const {GetTestData}= require('../Utilities/GetTestData');
class PaymentPage {
    // Author : Pavankumar T
    constructor(page,testDataContext,testData) {
       /** @type {import('@playwright/test').Page} */
        this.page = page;
        this.testDataContext= testDataContext;
        this.testData=testData;
        this.reusableMethods = new ReusableMethods(this.page);
        //locators
        this.paymentPageWaitFor = this.page.locator("[class='payment__type payment__type--cc active']").first();
        this.paymentOptionCreditCard = this.page.getByText("Credit Card").first();
        this.paymentOptionPaypal = this.page.getByText("Paypal").first();
        this.paymentOptionSEPA = this.page.getByText("SEPA").first();
        this.paymentOptionInvoice = this.page.getByText("Invoice").first();
        this.applyCoupon = this.page.getByRole("button", { name: "Apply Coupon" });
        this.selectCountry = this.page.getByPlaceholder("Select Country");
        this.countryOptions = this.page.locator("[class='ta-item list-group-item ng-star-inserted']");
        this.defaultUserName = this.page.locator("[class='input txt text-validated ng-pristine ng-valid ng-touched']");



    }

    // Author : Pavankumar T
    async fillPaymentDetails() {

        await this.paymentPageWaitFor.waitFor();
        await this.paymentOptionCreditCard.click();
        await this.reusableMethods.getTextFieldLocatorBasedOnText("Credit Card Number ").fill(this.testData.creditCardNumber);
        await this.reusableMethods.selectDropDownOptionBasedOnNthIndex( "select[class*='ddl']", 0, this.testData.expiryDate);
        await this.reusableMethods.selectDropDownOptionBasedOnNthIndex("select[class*='ddl']", 1, this.testData.expiryMonth);
        await this.reusableMethods.getTextFieldLocatorBasedOnText("CVV Code ").fill(this.testData.cvv);
        await this.reusableMethods.getTextFieldLocatorBasedOnText("Name on Card ").fill(this.testData.nameOnCard);
        await this.reusableMethods.getTextFieldLocatorBasedOnTextAndAttribute("Apply Coupon ","coupon").fill(this.testData.coupon);
        await this.reusableMethods.clickButtonBasedOnText("Apply Coupon");

        await this.reusableMethods.waitForTextToVisible("* Coupon Applied");
        await this.selectCountry.pressSequentially(this.testData.country);
        await this.countryOptions.first().waitFor();
        await this.reusableMethods.clickElementByTextWithIndex(this.testData.country,1);
        await this.reusableMethods.clickElementByText("Place Order ");
    }

}
module.exports = { PaymentPage }