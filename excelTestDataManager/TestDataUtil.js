const ExcelJS = require('exceljs');

let primaryKeyColumnName = "TestCaseNo";
async function getWorkBook()
{
const workbook = new ExcelJS.Workbook();
    await workbook.xlsx.readFile("C:/PlayWrightAutomation/TestData/InputSheet.xlsx");
    return workbook;
}
async function getSheet() {
    const workbook=await getWorkBook();
    const worksheet = workbook.getWorksheet("Sheet1");
    return worksheet;
}

async function getTestData(testID, columnName) {
    let primaryColumnIndex;
    let targetColumnIndex;
    const worksheet = await getSheet();

    const headerRow = worksheet.getRow(1);

    headerRow.eachCell((cell, columnNumber) => {
        if (cell.value === primaryKeyColumnName) {
            primaryColumnIndex = columnNumber;
        }
        if (cell.value === columnName) {
            targetColumnIndex = columnNumber;
        }
    });

    worksheet.eachRow((row, rowNumber) => {
        if (rowNumber > 1 && (row.getCell(primaryColumnIndex).value === testID)) {
            console.log(row.getCell(targetColumnIndex).value);

        }

    });

}


async function updateCellData(testId, columnName,updatedData) {
    let primaryColumnIndex;
    let targetColumnIndex;
    const workbook= await getWorkBook();
    const worksheet = workbook.getWorksheet("Sheet1");
    

    const headerRow = worksheet.getRow(1);

    headerRow.eachCell((cell, columNumber) => {

        if (cell.value===primaryKeyColumnName)
        {
            primaryColumnIndex=columNumber;
        }
        if(cell.value===columnName)
        {
            targetColumnIndex=columNumber;
        }
    });

    worksheet.eachRow((row,rowNumber)=>
    {
        if(rowNumber>1 && (row.getCell(primaryColumnIndex).value===testId))
        {
            const cell= row.getCell(targetColumnIndex);

            cell.value=updatedData;
        }
    });
    await  workbook.xlsx.writeFile("C:/PlayWrightAutomation/TestData/InputSheet.xlsx");

}
// getTestData("3",'season');
// updateCellData("3",'season');


module.exports = { getTestData, updateCellData };