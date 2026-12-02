const {test, expect, request}=require('@playwright/test');

const requestPayload={userEmail: "pavankumartr.91@gmail.com", userPassword: "Tunga@6456"}
let token;
test.beforeAll(async()=>
{
    const apiContext= await request.newContext();
    const loginResponse=await apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
    {
        data:requestPayload
    });
    await expect( loginResponse.ok()).toBeTruthy();
    const jasonResponse=  await loginResponse.json();
    token=jasonResponse.token;
    console.log(token)

});

test('Cleint dashboard login',async ({page})=>
{
    await  page.addInitScript(value=>
    {
        window.localStorage.setItem('token',value)
    },token);
    await page.goto("https://rahulshettyacademy.com/client");
    await page.pause();
})

