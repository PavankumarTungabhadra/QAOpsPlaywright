const { test, request, expect } = require('@playwright/test');
const { getTestData, updateCellData } = require('../excelTestDataManager/TestDataUtil.js');


const filePath = "C:/Users/Dell/Downloads/download.xlsx";

test('validate excelData', async ({ browser }) => {

    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto("https://rahulshettyacademy.com/upload-download-test/index.html");
    await page.waitForLoadState('networkidle');
    await page.getByRole("button", { name: "Download" }).waitFor();

    const downloadPromise = page.waitForEvent('download');

    await page.getByRole("button", { name: "Download" }).click();
    const download = await downloadPromise;
    await download.saveAs(filePath);

    // update data

    updateCellData(3, "fruit_name", "pomegranate");

    // await page.locator("#fileinput").setInputFiles(filePath);
    const uploadPromise = page.waitForEvent('filechooser');
    await page.locator("#fileinput").click();
    const fileChooser = await uploadPromise;
    await fileChooser.setFiles(filePath);

    await page.locator("[class='Toastify__toast-icon Toastify--animate-icon Toastify__zoom-enter']").waitFor();
    //verify 
    const allRows = page.locator("div[role='row']");

    const reqRow = allRows.filter({ has: page.locator("div[role='cell'][data-column-id='1']").getByText("3", { exact: true }) });

    await expect(reqRow).toHaveCount(1);
    await expect(reqRow.locator("div[role='cell'][data-column-id='2']") ).toHaveText("pomegranate");
    // await expect(reqRow.locator("#cell-3-undefined")).toHaveText("Red");
})

