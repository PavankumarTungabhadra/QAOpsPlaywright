import { test, expect } from '@playwright/test';

// spec: specs/green-kart.test-plan.md
// seed: tests/seed.spec.ts

test.describe('Catalog and product selection', () => {
  test('Adds a selected product quantity to the cart', async ({ page }) => {
    // 1. Open the storefront in a fresh state and locate Brocolli - 1 Kg. Verify its quantity is initially 1 and its unit price is ₹120.
    await page.goto('https://rahulshettyacademy.com/seleniumPractise/#/');

    const broccoli = page.locator('.product').filter({
      has: page.getByRole('heading', { name: 'Brocolli - 1 Kg' }),
    });

    await expect(page).toHaveTitle('GreenKart - veg and fruits kart');
    await expect(broccoli).toBeVisible();
    await expect(broccoli.locator('.product-price')).toHaveText('120');
    await expect(broccoli.locator('input.quantity')).toHaveValue('1');

    // 2. Increase the quantity to 3 using the product quantity control, then add the product to the cart. Verify the cart summary reflects three units and the corresponding total of ₹360.
    const increment = broccoli.locator('.increment');
    await increment.click();
    await increment.click();
    await expect(broccoli.locator('input.quantity')).toHaveValue('3');

    await broccoli.getByRole('button', { name: 'ADD TO CART' }).click();
    await expect(page.locator('.cart-info')).toContainText('360');

    await page.getByRole('link', { name: 'Cart' }).click();
    const cartItem = page.locator('.cart-preview .cart-item').filter({
      hasText: 'Brocolli - 1 Kg',
    });
    await expect(cartItem.locator('.product-total .quantity')).toHaveText('3 Nos.');
    await expect(cartItem.locator('.product-total .amount')).toHaveText('360');
  });
});
