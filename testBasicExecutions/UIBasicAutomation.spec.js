const {test, expect}=require('@playwright/test');
const { sign } = require('node:crypto');


test('Invoke Brouser with Browser Context', async ({browser})=>{

   const context= await browser.newContext();
   const page=await context.newPage();
   await page.goto("https://www.youtube.com/");

});

test('Playwright invoke browser only with page Fixture', async ({page})=>{
    await page.goto("https://www.google.com/maps");
    console.log(await page.title());
    await expect(page).toHaveTitle("Google Maps")
});

test('verify invalid credentials',async ({browser})=>{
    const context=await browser.newContext();
    const page=await context.newPage();

    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    await page.locator('input#username').fill("rahulshetty");
    await page.locator("[type='password']").fill("Learning@830$3mK2");
    await page.locator("[type='checkbox']").check();
    await page.locator("[id='signInBtn']").click();
    console.log(await page.locator("[style*='block']").textContent);
    await expect(page.locator("[style*='block']")).toContainText("Incorrect");

});


test('get the firt element in the UI', async ({browser})=>
{
 const context= await browser.newContext();
 const page= await context.newPage();

 const userName=page.locator("[name='username']");
 const password=page.locator("[name='password']");
 const checkbox= page.locator("input#terms");
 const signInBtn=page.locator("input#signInBtn");

 await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
 await userName.fill("rahulshettyacademy");
 await password.fill("Learning@830$3mK2");
 await userName.fill("");
 await userName.fill("rahulshettyacademy");
 await checkbox.check();
 await signInBtn.click();
console.log(await page.locator(".card-body a").first().textContent());
console.log(await page.locator(".card-body a").last().textContent());
console.log(await page.locator(".card-body a").nth(1).textContent());

});

test('register user', async ({browser})=>
{
    const context= await browser.newContext();
    const page= await context.newPage();
     const registerButton=page.getByText("Register").nth(0);
    const firstName=page.locator("input#firstName");
    const lastName=page.locator("input#lastName");
    const email=page.locator("input#userEmail");
    const mobile=page.locator("input#userMobile");
    const occupationDropdown=page.locator("[formcontrolname='occupation']");
    const password=page.locator("input#userPassword");
    const confirmPassword=page.locator("input#confirmPassword");
    const checkbox=page.locator("[type='checkbox']");
    const registerBtn=page.locator("[type='submit']");
    const navigateLoginPage=page.locator("a[class='text-reset']");

    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
   
    await registerBtn.click();
    await firstName.fill("Pavankumar");
    await lastName.type("Tungabhadra");
    await email.fill("pavankumartr.91@gmail.com");
    await mobile.fill("8553626698");
    await password.fill("Tunga@6456");
    await confirmPassword.fill("Tunga@6456");
    await checkbox.check();
    await registerBtn.click();
    await navigateLoginPage.click();
});


test('get title card', async({browser})=>
{

    const context= await browser.newContext();
    const page= await context.newPage();

    const email=page.locator("input#userEmail");
    const password=page.locator("input#userPassword");
    const sigbINButton=page.locator("input#login");
    const cardTitles=page.locator(".card-body b");

   await page.goto("https://rahulshettyacademy.com/client/#/auth/login");

   await email.fill("pavankumartr.91@gmail.com");
    await password.type("Tunga@6456");
    await sigbINButton.click();
    await page.waitForLoadState('networkidle');
    console.log(await cardTitles.allTextContents());
    


});


test('handle select dropdown',async ({browser})=>
{
const context= await browser.newContext();
const page= await context.newPage();

await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
const dropdown=page.locator("select.form-control");
await dropdown.selectOption("consult");
await page.pause();

});


test('handel radio buttons and checkboxes',async ({browser})=>
{
    const context=await browser.newContext();
    const page= await context.newPage();
    const blinkText=page.locator("[href*='documents']");
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    await  page.locator(".radiotextsty").last().click();
     await page.locator("button#okayBtn").click();
    console.log(await page.locator(".radiotextsty").last().isChecked());
    await expect(page.locator(".radiotextsty").last()).toBeChecked();
    await page.locator("input#terms").click();
    await expect(page.locator("input#terms")).toBeChecked();
    await page.locator("input#terms").uncheck();
    expect(await page.locator("input#terms").isChecked()).toBeFalsy();
    await expect(blinkText).toHaveAttribute("class","blinkingText");



});


test.only('Handling windows',async({browser})=>
{
    const context= await browser.newContext();
    const page=await context.newPage();
    
 const userName=page.locator("[name='username']");
 const password=page.locator("[name='password']");
 const checkbox= page.locator("input#terms");
 const signInBtn=page.locator("input#signInBtn");
const blinkText=page.locator("[href*='documents-request']");

    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");

    const [newPage]= await Promise.all([
        context.waitForEvent('page'),
        blinkText.click(),
    ]);

  const text=  await newPage.locator("[class*='red']").textContent();
  console.log(text);
  await newPage.close();
 const textarray=text.split("@");
 const userNameText=textarray[1].split(" ")[0];
await page.bringToFront();
 await userName.fill(userNameText);
 console.log(await userName.inputValue());
 await page.pause();
    
});



test('child Windod handle',async({browser})=>
{
    const context= await browser.newContext();
    const page=await context.newPage();
    const link=page.locator("[href*='documents-request']");


    await page .goto("https://rahulshettyacademy.com/loginpagePractise/");

    const [newPage]=await Promise.all(
        [
            context.waitForEvent('page'),
            link.click(),
        ]
    )

    text=newPage.locator("[class*='red']").context();


    console.log(text);
    newPage.close();

    


})

test('test numbers',async({browser})=>
{
    for(let i=0; i<10;++i)
        console.log(i);
});


