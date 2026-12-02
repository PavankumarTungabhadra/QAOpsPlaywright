const {test,expect,request}=require('@playwright/test');
const {ApiUtils}=require('../utils/ApiUtils');
const loginPayload = { userEmail: "pavankumartr.91@gmail.com", userPassword: "Tunga@6456" };
const createOrderPayLoad={orders: [{country: "American Samoa", productOrderedId: "6960eac0c941646b7a8b3e68"}]};
let token;
let orderId;
let response={};

test.beforeAll(async()=>
{
    const apiContext=await request.newContext();

   const apiUtils= new ApiUtils(apiContext,loginPayload);
  response=await apiUtils.createOrder(createOrderPayLoad);
  token=await response.token;
  orderId=await response.orderId;
  console.log("order id is "+orderId);

});

test('create order throught Api',async ({page})=>
{
    await page.addInitScript(value=>
    {
        window.localStorage.setItem('token',value);
    },token);

    await page.goto("https://rahulshettyacademy.com/client/#/dashboard/myorders");

})