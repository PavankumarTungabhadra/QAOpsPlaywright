const{test,expect}=require('@playwright/test')

test('handling table',async ({browser})=>
{
    
    const context = await browser.newContext();
    const page = await context.newPage();
    let titleOfTheEventIs="Test Event";
    

    await page.goto("https://eventhub.rahulshettyacademy.com/admin/events");

    await page.getByLabel("Email").fill("pavankumartr.97@gmail.com");
    await page.getByLabel("Password").fill("Tungabhadra$6456");
    await page.getByRole("button", { name: "Sign In" }).click();

    await page.getByRole("button", { name: "Admin" }).click();
    // await page.locator("a[class*='flex items-center gap-']").nth(1).waitFor();
    await page.getByRole("link", { name: "Manage Events" }).first().click();

    

    // const tableName=page.getByText("All Events");
    const table = page.locator("table[class*='w-full text-sm']");
    await page.waitForLoadState('domcontentloaded');
    await table.first().waitFor();
    console.log("Table count:", await table.count());

    const row= table.getByTestId("event-table-row");
    const rowCount=await row.count();
    console.log("Total Rows:", rowCount);
    
    let title;
    let rowIndex;
    for(let i=0;i<rowCount;++i)
    {
        title=  row.nth(i).getByRole("cell").first();
        const actualEventTitle=await title.textContent();
        console.log("Actual Text is--"+actualEventTitle)
        if(titleOfTheEventIs===actualEventTitle)
        {
            rowIndex=i;
            await row.nth(i).getByTestId("delete-event-btn").click();
            // await row.nth(i).getByTestId("confirm-dialog-yes").click();

            await page.getByRole("button",{name:"Cancel"}).click();
            break;


        }


    }
    let columnName="Seats";
    let actualColumnName;
    let columnIndex;
    
    const headerRow=table.locator("[class*='text-left whitespace-nowrap']");
   
    const headerCount=await headerRow.count();
    console.log("total columns are "+headerCount)
    for(let h=0;h<headerCount;h++)
    {
        actualColumnName=await headerRow.nth(h).textContent();

        if(actualColumnName===columnName)
        {
            console.log(actualColumnName)
            columnIndex=h;
            break;
        }
    }
    console.log("Seat "+await row.nth(rowIndex).locator("td").nth(columnIndex).textContent());

    await page.pause();
})


