const {test,expect,request}=require('@playwright/test');

const loginReqPayload={userEmail: "pavankumartr.91@gmail.com", userPassword: "Tunga@6456"};
let token;

test.beforeAll(async()=>
{
    const apiContext=await request.newContext();

    const apiResponseBody=await  apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
        {
            data:loginReqPayload
        }
    );
    expect(apiResponseBody.ok()).toBeTruthy();
    const apiRespJson= await apiResponseBody.json();
    token=apiRespJson.token;
    console.log(token);
});


test('login test',async ({page})=>
{
   await  page.addInitScript(value=>
    {
        window.localStorage.setItem('token',value)
    },token);

    await page.goto("https://rahulshettyacademy.com/client");
})