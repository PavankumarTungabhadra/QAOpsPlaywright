const{test,expect}= require('@playwright/test')


test("test advanced locators",async ({browser})=>
{
    const context= await browser.newContext();
    const page= await context.newPage();

    await page.goto("https://rahulshettyacademy.com/angularpractice/");

    await page.getByText("Name").locator("xpath=following::input[1]").fill("Pavankumar T");
    await page.getByText("Email").locator("xpath=following::input[1]").fill("test@gmail.com");
    await page.getByPlaceholder("Password").fill("TestAutomation");
    await page.getByLabel("Check me out if you Love IceCreams!").check();
    await page.getByLabel("Gender").selectOption("Male");
    await page.getByLabel("Employed").check();
    

    await page.getByRole("button",{name:"Submit"}).click();


    await page.getByRole("link",{name:"Shop"}).click();
    

    await page.locator("app-card").filter({hasText:"Blackberry"}).getByRole("button").click();
    // await page.waitForTimeout(5000);


});