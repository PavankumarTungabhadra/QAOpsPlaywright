const { test } = require('@playwright/test');
const { PlaceOrderCreatedByAI } = require('../PageObjects/PlaceOrderCreatedByAI');

test('PlaceOrderCreatedByAI - add ZARA COAT 3 and checkout', async ({ page }) => {
    const placeOrderCreatedByAI = new PlaceOrderCreatedByAI(page);

    await placeOrderCreatedByAI.login();
    await placeOrderCreatedByAI.addProductToCart();
    await placeOrderCreatedByAI.verifyProductAndCheckout();
});
