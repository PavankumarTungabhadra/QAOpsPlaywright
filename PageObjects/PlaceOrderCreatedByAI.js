const { expect } = require('@playwright/test');

class PlaceOrderCreatedByAI {
    constructor(page) {
        /** @type {import('@playwright/test').Page} */
        this.page = page;
        this.userName = "pavankumartr.91@gmail.com";
        this.password = "Tunga@6456";
        this.productName = "ZARA COAT 3";

        this.emailInput = this.page.getByPlaceholder("email@example.com");
        this.passwordInput = this.page.getByPlaceholder("enter your passsword");
        this.loginButton = this.page.getByRole("button", { name: "login" });
        this.productCards = this.page.locator(".card-body");
        this.productAddedMessage = this.page.getByText("Product Added To Cart", { exact: true });
        this.cartLink = this.page.locator("button[routerlink='/dashboard/cart']");
        this.myCartHeading = this.page.getByRole("heading", { name: "My Cart", exact: true });
        this.cartProductName = this.page.locator(".cartSection h3").first();
        this.checkoutButton = this.page.getByRole("button", { name: "Checkout" });
        this.paymentSection = this.page.locator("[class='payment__type payment__type--cc active']").first();
    }

    async login() {
        await this.page.goto("https://rahulshettyacademy.com/client/#/auth/login");
        await this.emailInput.fill(this.userName);
        await this.passwordInput.fill(this.password);
        await this.loginButton.click();
        await expect(this.productCards.first()).toBeVisible();
    }

    async addProductToCart() {
        await this.productCards
            .filter({ hasText: this.productName })
            .getByText("Add To Cart", { exact: true })
            .click();
        await expect(this.productAddedMessage).toBeVisible();
    }

    async verifyProductAndCheckout() {
        await this.cartLink.click();
        await expect(this.myCartHeading).toBeVisible();
        await expect(this.cartProductName).toHaveText(this.productName);
        await this.checkoutButton.click();
        await expect(this.paymentSection).toBeVisible();
    }

    async placeOrderFlow() {
        await this.login();
        await this.addProductToCart();
        await this.verifyProductAndCheckout();
    }
}

module.exports = { PlaceOrderCreatedByAI };
