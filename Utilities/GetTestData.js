
const ExcelJS = require('exceljs');
const path = require('path');

class GetTestData {

    async getTestData(testID) {

        const workbook = new ExcelJS.Workbook();

        const filePath = path.join(
            __dirname,
            '..',
            'TestData',
            'InputSheet.xlsx'
        );

        await workbook.xlsx.readFile(filePath);

        const workSheet = workbook.getWorksheet('inputData');

        if (!workSheet) {
            throw new Error("Worksheet 'inputData' not found");
        }

        const headerRow = workSheet.getRow(1);

        let primaryCellIndex;

        const testData = {};

        // Identify the primary column
        headerRow.eachCell((cell, columnNumber) => {

            if (String(cell.value).trim() === 'TestCaseNumber') {
                primaryCellIndex = columnNumber;
            }

        });

        if (!primaryCellIndex) {
            throw new Error('TestCaseNumber column not found');
        }

        // Find matching test case
        for (let rowNumber = 2; rowNumber <= workSheet.rowCount; rowNumber++) {

            const row = workSheet.getRow(rowNumber);

            const excelTestID = String(
                row.getCell(primaryCellIndex).value ?? ''
            ).trim();

            if (excelTestID === String(testID).trim()) {

                headerRow.eachCell((cell, columnNumber) => {

                    const columnName = cell.value;

                    if (columnName) {

                        testData[String(columnName).trim()] =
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
