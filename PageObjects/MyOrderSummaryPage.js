
const{ReusableMethods}= require('./ReusableMethods');
class MyOrderSummaryPage
{
    // Author : Pavankumar T
    constructor(page,testDataContext,testData) {
       /** @type {import('@playwright/test').Page} */
        this.page = page;
        this.testDataContext= testDataContext;
        this.testData=testData;
        this.reusableMethods= new ReusableMethods(this.page);

    
        //locators
        this.tableRows= this.page.locator("tbody tr");
         this.rows= this.page.locator("tbody tr th");
        
    }

    // Author : Pavankumar T
    async verifyOrderInOrdersTable()
    {
        await this.reusableMethods.navigateToOrdersScreen();
        await this.tableRows.first().waitFor();
        console.log("Actual Order ID is"+ this.testDataContext.get("Order Id"));
        await this.tableRows.filter({hasText:this.testDataContext.get("Order Id")}).getByRole("button",{name:"View"}).click();
        
    }
}
module.exports={MyOrderSummaryPage};
