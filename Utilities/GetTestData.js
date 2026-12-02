
const ExcelJS = require('exceljs');

class GetTestData {

    async getTestData(testID) {

        const workbook = new ExcelJS.Workbook();

        await workbook.xlsx.readFile( "C:/PlayWrightAutomation/TestData/InputSheet.xlsx" );

        const workSheet = workbook.getWorksheet("inputData");

        const headerRow = workSheet.getRow(1);

        let primaryCellIndex;

        const testData = {};

        // Identify the primary column
        headerRow.eachCell((cell, columnNumber) => {

            if (cell.value === "TestCaseNumber") {
                primaryCellIndex = columnNumber;
            }
        });

        if (!primaryCellIndex) {
            throw new Error("TestCaseNumber column not found");
        }

        // Find matching test case
        for (let rowNumber = 2; rowNumber <= workSheet.rowCount; rowNumber++) {

            const row = workSheet.getRow(rowNumber);

            if (row.getCell(primaryCellIndex).value === testID) {

                headerRow.eachCell((cell, columnNumber) => {

                    const columnName = cell.value;

                    if (columnName) {
                        testData[columnName] =
                            row.getCell(columnNumber).value;
                    }

                });

                return testData;
            }
        }

        throw new Error(`Test data not found for ${testID}`);
    }
}

module.exports = { GetTestData };
