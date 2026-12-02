const base = require('@playwright/test');
const {request}= require('@playwright/test');
const { CreateOrderApiUtils } = require('./CreateOrderApiUtils');
const userName = "pavankumartr.91@gmail.com";
const password = "Tunga@6456";
const loginPayload = { userEmail: "pavankumartr.91@gmail.com", userPassword: "Tunga@6456" };
const createOrderPayload = { orders: [{ country: "New Zealand", productOrderedId: "6960eae1c941646b7a8b3ed3" }] };
let token;
let orderID;
let response;



exports.customtest = base.test.extend({
    authenticatedPage: async ({ browser }, use) => {
        const context = await browser.newContext();
        const page = await context.newPage();
        await page.goto("https://rahulshettyacademy.com/client");
        await page.getByPlaceholder("email@example.com").fill(userName);
        await page.getByPlaceholder("enter your passsword").fill(password);
        await page.locator("#login").click();
        await page.waitForLoadState('networkidle');
        await use(page);
        //teardown

        await context.close();

    },
    createOrder: async ({ }, use) => {
        const apiContext = await request.newContext();
        const  createOrderApiUtils = new CreateOrderApiUtils(apiContext, loginPayload);
        
         response =await  createOrderApiUtils.CreateOrder(createOrderPayload);
      await  use(response);
    },
    testDataForOrder:{
        productName:'Adidas Original'
    },


})