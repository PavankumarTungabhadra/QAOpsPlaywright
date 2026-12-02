const ExcleJs= require('exceljs');

async function excelTestReader()
{

     const workbook = new ExcleJs.Workbook();

    await workbook.xlsx.readFile("C:/Users/Dell/Downloads/exceldownloadTest.xlsx");

    const workSheet= workbook.getWorksheet("Sheet1");
    workSheet.eachRow((row,rowNumber)=>
    {
        row.eachCell((cell,columnNumber)=>
        {
            console.log(cell.value);
        });
    });

}

excelTestReader();

