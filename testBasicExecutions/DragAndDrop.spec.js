const {test,expect}=require('@playwright/test');

test('Drag and Rop test',async ({browser})=>
{
    const context= await browser.newContext();
    const page= await context.newPage();

    page.goto("https://seleniumbase.io/other/drag_and_drop");
   const source= page.locator("img#drag1");
    const target=page.locator("div#div1");

    await source.dragTo(target);

    await page.waitForTimeout(5000);


})