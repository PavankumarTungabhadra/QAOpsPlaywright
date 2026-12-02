const { test, expect } = require('@playwright/test');

test('Cleint dashboard E2E Automation', async ({ browser }) => {
    const requiredProduct = "ZARA COAT 3";
    const slowExpect = expect.configure({ timeout: 9000 });
    const context = await browser.newContext();
    const page = await context.newPage();
    const userName = "pavankumartr.91@gmail.com";
    const password = "Tunga@6456";
    //login
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await page.getByPlaceholder("email@example.com").fill(userName);
    await page.getByPlaceholder("enter your passsword").fill(password);
    await page.getByRole("button", { name: "login" }).click();
    await page.locator("[class='card-body'] b").first().waitFor();
    await page.waitForLoadState('networkidle');
    //add product

    await page.locator(".card-body").filter({ hasText: requiredProduct }).getByText("Add To Cart").click();
    //cart
    await page.getByRole("listitem").getByText("Cart").click();
    await page.locator("div li").first().waitFor();
    // await expect(page.getByText(requiredProduct)).toBeVisible();
    await page.getByRole("button", { name: "Checkout" }).click();
    //payment
    await page.locator("[class='payment__type payment__type--cc active']").first().waitFor();
    await page.getByText("Credit Card").first().click();
    await page.getByText("Credit Card Number ").locator("xpath=following::input[1]").fill("4542 9931 9292 1234");
    const selectMonth = page.locator("select[class*='ddl']").first();
    await selectMonth.selectOption("08");
    const selectDate = page.locator("select[class*='ddl']").last();
    await selectDate.selectOption("01");
    await page.getByText("CVV Code ").locator("xpath=following::input[1]").fill("339");
    await page.getByText("Name on Card ").locator("xpath=following::input[1]").fill("Pavankumar T");
    await page.getByText("Apply Coupon ").locator("xpath=following::input[@name='coupon']").fill("rahulshettyacademy");
    await page.getByPlaceholder("Select Country").pressSequentially("Ind");
    await page.locator("[class='ta-results list-group ng-star-inserted']").waitFor();
    await page.getByRole("button", { name: "India" }).nth(1).click();
    await page.getByText("Place Order ").click();
    //order succes
    const successMessage = page.locator(".hero-primary");
    await successMessage.waitFor();
    await expect(page.getByText(" Thankyou for the order. ")).toBeVisible({ timeout: 5000 });
    const orderId=await page.getByText(" Thankyou for the order. ").locator("xpath=following::label").last().textContent();
console.log("order id -"+orderId);

    console.log("order id -" + orderId);
    let actualorderId = orderId.split("|");
    console.log("order id is " + actualorderId[1].trim());
    actualorderId = actualorderId[1].trim();
    await expect(page.getByText(requiredProduct)).toBeVisible();

    //my orders
    await page.getByRole("button", { name: "ORDERS" }).click();
    const rows = page.locator("tbody tr");
    await rows.first().waitFor();
    await page.locator("tbody tr").filter({ hasText: actualorderId }).getByRole("button", { name: "View" }).click();
    //view my order details
    const orderSummary = page.locator("[class='email-container']");
    await orderSummary.waitFor();
    await expect(page.locator("[class='email-container']").filter({ hasText: userName })).toBeVisible();
    // await page.pause();
});
