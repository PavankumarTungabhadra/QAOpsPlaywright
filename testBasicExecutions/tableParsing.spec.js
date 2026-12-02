const {test,expect,request}= require('@playwright/test');


test('table parsing', async({page})=>
{
    await page.goto("https://rahulshettyacademy.com/upload-download-test/index.html");

    const rowHeaders= page.locator("[class*='sc-dmyCSP fwQJth rdt_TableHeadRow'] div[class='sc-eTNRI lnOUep']");
    const requiredColumn=await rowHeaders.filter({hasText:"Color"}).hover();

    const rows= page.locator("[class='sc-jsEeTM itluUR rdt_TableRow']");
    const reqRow= rows.filter({has:page.locator("div[role='cell'][id='cell-2-undefined']").getByText("Apple",{exact:true})});
   await expect(reqRow).toHaveCount(1);

    const color= await reqRow.locator("div[role='cell'][id='cell-3-undefined']").textContent();
    console.log(color);
    await page.pause();




})

test.only('tap on cell', async({page})=>
{
    await page.goto("https://rahulshettyacademy.com/upload-download-test/index.html");
    const rows= page.locator("[id*='row-']");

    const requiredRow= rows.filter({has:page.locator("#cell-1-undefined").getByText("5",{exact:true})});
    


    const targetCell= requiredRow.locator("div[data-column-id='4']");


    
    await targetCell.hover();
    await targetCell.dblclick()
    await page.pause();

})