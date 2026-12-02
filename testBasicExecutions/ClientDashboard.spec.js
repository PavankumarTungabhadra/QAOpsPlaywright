const{test,expect}=require('@playwright/test');


test('Cleint dashboard E2E Automation',async({browser})=>
{
    const requiredProduct="ZARA COAT 3";
    const slowExpect=expect.configure({timeout:9000});

    const context=await browser.newContext();
    const page= await context.newPage();
    const userName="pavankumartr.91@gmail.com";
    const password="Tunga@6456";
    

    const userNameTextField=page.locator("#userEmail");
    const passwordTextField=page.locator("#userPassword");
    const signInBtn=page.locator("#login");
    const cart=page.locator("[routerlink*='cart']");

    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await userNameTextField.fill(userName);
    await passwordTextField.fill(password);
    await signInBtn.click();
    await page.locator("[class='card-body'] b").first().waitFor();
    await page.waitForLoadState('networkidle');
     const cardTitle=await page.locator("[class='card-body']");
     console.log(await cardTitle.locator("b").allTextContents());
     const count=await cardTitle.count();
     console.log(count);

     console.log(await cardTitle.nth(0).textContent());
     for(let i=0;i<count;++i)
if(await cardTitle.nth(i).locator("b").textContent()===requiredProduct)
{
    console.log(await cardTitle.nth(i).locator("b").textContent());
    await cardTitle.nth(i).locator("text= Add To Cart").click();
    break;
}
await page.locator("[routerlink*='cart']").click();
await page.locator("div li").first().waitFor();
const exp=await page.locator("h3:has-text('"+requiredProduct+"')").isVisible();
await expect(exp).toBeTruthy();
await page.locator("button:has-text('Checkout')").click();
await page.locator("[class='payment__type payment__type--cc active']").first().waitFor();
await page.locator("div:has-text('Credit Card')").first().click();
await page.getByText("Credit Card Number ").locator("xpath=following::input[1]").fill("4542 9931 9292 1234");
const selectMonth= page.locator("select[class*='ddl']").first();
await selectMonth.selectOption("08");
const selectDate= page.locator("select[class*='ddl']").last();
await selectDate.selectOption("01");
await page.getByText("CVV Code ").locator("xpath=following::input[1]").fill("339");
await page.getByText("Name on Card ").locator("xpath=following::input[1]").fill("Pavankumar T");
await page.getByText("Apply Coupon ").locator("xpath=following::input[@name='coupon']").fill("rahulshettyacademy");
await page.locator("[placeholder='Select Country']").pressSequentially("Ind");
const countries= page.locator(".ta-results");
await countries.waitFor();
const countriesCount=await countries.locator("button").count();
console.log(await countries.locator("button").allTextContents());
console.log("countries count "+countriesCount);
let text;
for(let i=0; i<countriesCount;++i)
{
text= await countries.locator("button").nth(i).textContent();
console.log("country -"+text);
if(text===" India")
{
await countries.locator("button").nth(i).click();
break;
}
}

await page.locator("a[class='btnn action__submit ng-star-inserted']").click();

const successMessage= page.locator(".hero-primary");

await successMessage.waitFor();
await expect(successMessage.first()).toHaveText(" Thankyou for the order. ");
console.log(await successMessage.textContent());
const orderId=await page.getByText(" Thankyou for the order. ").locator("xpath=following::label").last().textContent();
console.log("order id -"+orderId);
let actualorderId=orderId.split("|");
console.log("order id is "+actualorderId[1].trim());
actualorderId=actualorderId[1].trim();
await expect(page.locator(".title").first()).toHaveText(requiredProduct,{timeout});

await page.locator("button[routerlink*='myorders']").click();
const rows= page.locator("tbody tr");
await rows.first().waitFor();
const rowCount= await rows.count();
for(let i=0;i<rowCount;++i)
{
const rowOrderId= await rows.nth(i).locator("th").textContent();
console.log("order id in for loop "+rowOrderId)
if(actualorderId===rowOrderId)
{
    console.log("clicking on view ")
     await rows.nth(i).locator("button").first().click();
    break;
}
}
const orderSummary=page.locator("[class='email-container']");
await orderSummary.waitFor();

const orderDetails= await orderSummary.textContent();
await slowExpect(orderDetails.includes(actualorderId)).toBeTruthy();

await page.pause();
});


test('test', async ({ page }) => {
  await page.goto('https://rahulshettyacademy.com/angularpractice/');
  await page.getByRole('link', { name: 'Shop' }).click();
  await page.locator('app-card').filter({ hasText: 'iphone X $24.99 Lorem ipsum' }).getByRole('button').click();
  await page.locator('app-card').filter({ hasText: 'Samsung Note 8 $24.99 Lorem' }).getByRole('button').click();
  await page.locator('app-card').filter({ hasText: 'Nokia Edge $24.99 Lorem ipsum' }).getByRole('button').click();
  await page.getByText('Checkout ( 3 ) (current)').click();
  await page.getByRole('row', { name: 'iphone X by Sim cart Status:' }).getByRole('button').click();
  await expect(page.locator('tbody')).toContainText('Samsung Note 8');
  await page.getByRole('link', { name: 'Samsung Note' }).click();
  await page.getByRole('link', { name: 'Shop' }).click();
  await page.getByText('Checkout ( 0 ) (current)').click();
  await page.getByRole('link', { name: 'Shop' }).click();
  await page.locator('app-card').filter({ hasText: 'Samsung Note 8 $24.99 Lorem' }).getByRole('button').click();
  await page.getByText('Checkout ( 1 ) (current)').click();
  await expect(page.getByRole('link').nth(4)).toBeVisible();
  await page.getByRole('cell', { name: 'Samsung Note 8 by Sim cart' }).click();
  await expect(page.getByRole('heading', { name: '₹.' }).getByRole('strong')).toBeVisible();
  await page.getByRole('button', { name: 'Checkout' }).click();
  await page.getByRole('textbox', { name: 'Please choose your delivery' }).click();
  await page.getByRole('textbox', { name: 'Please choose your delivery' }).fill('india');
  await page.getByText('India').click();
  await page.getByText('India').click();
  await page.getByText('I agree with the term &').click();
  await page.getByRole('checkbox', { name: 'I agree with the term &' }).check();
  await page.getByRole('button', { name: 'Purchase' }).click();
  await expect(page.locator('app-checkout')).toContainText('× Success! Thank you! Your order will be delivered in next few weeks :-).');
  await expect(page.locator('app-checkout')).toMatchAriaSnapshot(`
    - link "close":
      - /url: "#"
      - text: ×
    - strong: Success!
    - text: Thank you! Your order will be delivered in next few weeks :-).
    `);
});