const{test,expect}=require('@playwright/test');

test('Handling Frames and aler popups',async({browser})=>
{
    test.setTimeout(40000);
    const slowExpect= expect.configure({timeout:20000});

    const context=await browser.newContext();
    const page= await context.newPage();

    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    // await page.goto("https://mail.google.com/");
    // await page.goBack();
    // await page.goForward();
    // await page.goBack();

    await page.getByPlaceholder("Enter Your Name").fill("HII");
    page.on("dialog",dialog=> dialog.accept());
    await page.getByRole("button",{name:"Confirm"}).click();


    await page.getByRole("button",{name:"Mouse Hover"}).hover();
 const framePage=   page.frameLocator("#courses-iframe");
 await framePage.getByRole("link",{name:"All Access plan"}).click();
 
 await framePage.locator("h2[style*='padding-bottom:']").waitFor();
 await slowExpect(framePage.locator("h2[style*='padding-bottom:']")).toContainText(" Happy Subscibers!");
await page.pause();
    
})