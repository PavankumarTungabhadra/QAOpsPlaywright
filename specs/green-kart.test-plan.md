# GreenKart Storefront Test Plan

## Application Overview

Explore the GreenKart vegetables-and-fruits storefront at https://rahulshettyacademy.com/seleniumPractise/#/. The application has a product catalog with quantity controls and search, a cart preview and order summary, promo-code handling, a country/terms checkout step, a Top Deals table with filtering/sorting/pagination, and a delivery-date picker. Run every scenario independently from a fresh browser/app state; seed its own cart when needed. The checkout is a demo flow and ends at an order-confirmation message; no real payment details are involved.

## Test Scenarios

### 1. Catalog and product selection

**Seed:** `tests/seed.spec.ts`

#### 1.1. Displays the product catalog and product controls

**File:** `tests/green-kart/catalog.spec.js`

**Steps:**
  1. Open https://rahulshettyacademy.com/seleniumPractise/#/ in a fresh state.
    - expect: The page title is GreenKart - veg and fruits kart.
    - expect: Product cards show product names and rupee prices; each card has quantity controls and an ADD TO CART button.
  2. Locate Brocolli - 1 Kg.
    - expect: The product shows price ₹120 and its quantity starts at 1.

#### 1.2. Searches the catalog and handles no matches

**File:** `tests/green-kart/catalog.spec.js`

**Steps:**
  1. Open the storefront in a fresh state and enter Mango in the catalog search field.
    - expect: Mango - 1 Kg is shown and unrelated product cards are filtered out.
  2. Replace the query with a value that does not match any product.
    - expect: No product cards are shown for the unmatched query.
  3. Clear the search field.
    - expect: The full product list is restored.

#### 1.3. Adds a selected product quantity to the cart

**File:** `tests/green-kart/catalog.spec.js`

**Steps:**
  1. Open the storefront in a fresh state and locate Brocolli - 1 Kg.
    - expect: Its quantity is initially 1 and its unit price is ₹120.
  2. Increase the quantity to 3 using the product quantity control, then add the product to the cart.
    - expect: The selected quantity is reflected in the product control and the cart summary reflects three units and the corresponding total of ₹360.

### 2. Cart and checkout

**Seed:** `tests/seed.spec.ts`

#### 2.1. Reviews and removes an item from the cart preview

**File:** `tests/green-kart/checkout.spec.js`

**Steps:**
  1. Open the storefront in a fresh state, add one Brocolli - 1 Kg, and open the Cart preview.
    - expect: The preview shows Brocolli - 1 Kg, quantity 1, line amount ₹120, and a PROCEED TO CHECKOUT action.
  2. Remove the line item using its remove control.
    - expect: The removed product no longer appears in the preview and the cart summary is updated accordingly.

#### 2.2. Rejects an invalid promo code without changing totals

**File:** `tests/green-kart/checkout.spec.js`

**Steps:**
  1. Open the storefront in a fresh state, add one Brocolli - 1 Kg, open the cart, and proceed to checkout.
    - expect: The order summary lists one Brocolli - 1 Kg with total ₹120.
  2. Enter NOTVALID as the promo code and select Apply.
    - expect: The page displays Invalid code ..! and the discount remains 0%; the total after discount remains ₹120.

#### 2.3. Applies the valid demo promo code

**File:** `tests/green-kart/checkout.spec.js`

**Steps:**
  1. Open the storefront in a fresh state, add one Brocolli - 1 Kg, open the cart, and proceed to checkout.
    - expect: The order summary shows one item and total amount ₹120.
  2. Enter rahulshettyacademy and select Apply.
    - expect: The page displays Code applied ..!, shows a 10% discount, and displays total after discount ₹108.

#### 2.4. Validates terms and completes the demo order

**File:** `tests/green-kart/checkout.spec.js`

**Steps:**
  1. Open the storefront in a fresh state, add a product, open the cart, proceed to checkout, and select Place Order.
    - expect: The checkout step displays a country selector, an unchecked terms checkbox, a Terms & Conditions link, and a Proceed button.
  2. Without accepting the terms, select Proceed.
    - expect: The order is not completed and the page displays Please accept Terms & Conditions - Required.
  3. Select Canada, accept the terms, and select Proceed.
    - expect: The page displays Thank you, your order has been placed successfully.

### 3. Top Deals and delivery date

**Seed:** `tests/seed.spec.ts`

#### 3.1. Filters Top Deals by product name

**File:** `tests/green-kart/offers.spec.js`

**Steps:**
  1. Open https://rahulshettyacademy.com/seleniumPractise/#/offers in a fresh state.
    - expect: The Top Deals table displays product name, price, and discount price columns, plus a search field.
  2. Search for Tomato.
    - expect: The table filters to Tomato with price 37 and discount price 26.
  3. Search for a value with no matching deal.
    - expect: No matching data rows are shown.

#### 3.2. Uses Top Deals page size, sorting, and pagination

**File:** `tests/green-kart/offers.spec.js`

**Steps:**
  1. Open the offers route in a fresh state.
    - expect: The page-size selector offers 5, 10, and 20 rows; the table headers can be sorted and pagination controls are available when multiple pages exist.
  2. Change page size from 5 to 10.
    - expect: Up to 10 deal rows are displayed on the current page and pagination reflects the resulting number of pages.
  3. Sort by Price and move to the next page when available.
    - expect: Price order changes according to the selected sort direction and the next page displays a different slice of the deals.

#### 3.3. Selects a delivery date from the calendar

**File:** `tests/green-kart/offers.spec.js`

**Steps:**
  1. Open the offers route in a fresh state and open the Delivery Date calendar.
    - expect: The calendar opens and displays a month heading, date tiles, and month navigation controls.
  2. Select an available day in the displayed month.
    - expect: The calendar closes and the Delivery Date control reflects the selected day, month, and year.
