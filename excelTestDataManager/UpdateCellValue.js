
const ExcleJS= require('exceljs');

async function updateTestData()
{
    const workbook= new ExcleJS.Workbook();
    await workbook.xlsx.readFile("C:/Users/Dell/Downloads/exceldownloadTest.xlsx");
    const workSheet= workbook.getWorksheet("Sheet1");

    workSheet.eachRow((row,rowNumber)=>
    {
        row.eachCell((cell,columnNumber)=>{

            if(cell.value==="sno")
            {
                const targetCell= workSheet.getCell(rowNumber,columnNumber);
                targetCell.value="Serial No";
                
               workbook.xlsx.writeFile("C:/Users/Dell/Downloads/exceldownloadTest.xlsx");
            }

        });
    });
}

updateTestData();
