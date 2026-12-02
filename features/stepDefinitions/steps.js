const { Given, When, Then } = require('@cucumber/cucumber');
const { Before, After } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const { chromium } = require('@playwright/test');


let placedOrderId;
Given('Valid user credentials {string} and {string}',{tag: "@regression or @Parameterized"}, async function (userName, password) {
    /** @type {import ('@playwright/test').Page}*/

    await this.page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await this.page.getByPlaceholder("email@example.com").fill(userName);
    await this.page.getByPlaceholder("enter your passsword").fill(password);
    await this.page.getByRole("button", { name: "login" }).click();
    await this.page.locator("[class='card-body'] b").first().waitFor();
    await this.page.waitForLoadState('networkidle');

});

When('when user clicks on add to cart based on the required {string} product product should be added to cart',{tag: "@regression or @Parameterized"}, async function (reqProduct) {
    // Write code here that turns the phrase above into concrete actions
    await this.page.locator(".card-body").filter({ hasText: reqProduct }).getByText("Add To Cart").click();
});
Then('verify the item is the {string} in cart page',{tag: "@regression or @Parameterized"}, async function (reqProduct) {
    // Write code here that turns the phrase above into concrete actions
    await this.page.getByRole("listitem").getByText("Cart").click();
    await this.page.locator("div li").first().waitFor();
    await expect(this.page.getByText(reqProduct)).toBeVisible();
    await this.page.getByRole("button", { name: "Checkout" }).click();
});

When('user enters the valid user address',{tag: "@regression"}, async function () {
    // Write code here that turns the phrase above into concrete actions
    await this.page.locator("[class='payment__type payment__type--cc active']").first().waitFor();
    await this.page.getByText("Credit Card").first().click();
    await this.page.getByText("Credit Card Number ").locator("xpath=following::input[1]").fill("4542 9931 9292 1234");
    const selectMonth = this.page.locator("select[class*='ddl']").first();
    await selectMonth.selectOption("08");
    const selectDate = this.page.locator("select[class*='ddl']").last();
    await selectDate.selectOption("01");
    await this.page.getByText("CVV Code ").locator("xpath=following::input[1]").fill("339");
    await this.page.getByText("Name on Card ").locator("xpath=following::input[1]").fill("Pavankumar T");
    await this.page.getByText("Apply Coupon ").locator("xpath=following::input[@name='coupon']").fill("rahulshettyacademy");
    await this.page.getByPlaceholder("Select Country").pressSequentially("Ind");
    await this.page.locator("[class='ta-results list-group ng-star-inserted']").waitFor();
    await this.page.getByRole("button", { name: "India" }).nth(1).click();
    await this.page.getByText("Place Order ").click();
});


When('User enters valid user details {string} {string} {string} {string} {string} {string} {string} {string}',{tag:"@Parameterized"},async  function (creditCardNumber, date, month, cvv, coupon, nameOnCard, country, countryCode) {
  await this.page.locator("[class='payment__type payment__type--cc active']").first().waitFor();
    await this.page.getByText("Credit Card").first().click();
    await this.page.getByText("Credit Card Number ").locator("xpath=following::input[1]").fill(creditCardNumber);
    const selectMonth = this.page.locator("select[class*='ddl']").first();
    await selectMonth.selectOption(date);
    const selectDate = this.page.locator("select[class*='ddl']").last();
    await selectDate.selectOption(month);
    await this.page.getByText("CVV Code ").locator("xpath=following::input[1]").fill(cvv);
    await this.page.getByText("Name on Card ").locator("xpath=following::input[1]").fill(nameOnCard);
    await this.page.getByText("Apply Coupon ").locator("xpath=following::input[@name='coupon']").fill(coupon);
    await this.page.getByPlaceholder("Select Country").pressSequentially(countryCode);
    await this.page.locator("[class='ta-results list-group ng-star-inserted']").waitFor();
    await this.page.getByRole("button", { name: country }).nth(1).click();
    await this.page.getByText("Place Order ").click();
});
 
Then('verify the order is successfull {string}',{tag: "@regression or @Parameterized"}, async function (reqProduct) {
    // Write code here that turns the phrase above into concrete actions
    const successMessage = this.page.locator(".hero-primary");
    await successMessage.waitFor();
    await expect(this.page.getByText(" Thankyou for the order. ")).toBeVisible({ timeout: 5000 });
    const orderId = await this.page.getByText(" Thankyou for the order. ").locator("xpath=following::label").last().textContent();
    console.log("order id -" + orderId);
    this.actualorderId = orderId.split("|");
    console.log("order id is " + this.actualorderId[1].trim());
    this.actualorderId = this.actualorderId[1].trim();
    placedOrderId = this.actualorderId;
    await expect(this.page.getByText(reqProduct)).toBeVisible();
});

Then('verify the order in my orders {string}',{tag: "@regression or @Parameterized"}, async function (userName) {
    await this.page.getByRole("button", { name: "ORDERS" }).click();
    const rows = this.page.locator("tbody tr");
    await rows.first().waitFor();
    await this.page.locator("tbody tr").filter({ hasText: this.actualorderId }).getByRole("button", { name: "View" }).click();
    //view my order details
    const orderSummary = this.page.locator("[class='email-container']");
    await orderSummary.waitFor();
    await expect(this.page.locator("[class='email-container']").filter({ hasText: userName })).toBeVisible();
});

