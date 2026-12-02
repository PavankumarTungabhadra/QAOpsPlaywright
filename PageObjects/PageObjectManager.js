const { LoginPage } = require('./LoginPage');
const {ClientDashBoardPage}= require('./ClientDashBoardPage');
const{MyOrderSummaryPage}= require('./MyOrderSummaryPage');
const{PaymentPage}= require('./PaymentPage');
const{MyCartPage}= require('./MyCartPage');
const{MyOrdersPage}= require('./MyOrdersPage');
const {OrderSummaryPage}= require('./OrderSummaryPage');



class PageObjectManager
{
    constructor(page, testDataContext,testData)
    {

        /** @type {import('@playwright/test').Page} */
        this.page= page;
        this.testDataContext = testDataContext;
        this.testData=testData;
    }

     getLoginInstance()
    {
      return this.loginPage??=new LoginPage(this.page, this.testDataContext,this.testData);
    }
    getMyOrdersInstance()
    {
        return this.myOrders??=new MyOrdersPage(this.page, this.testDataContext,this.testData);

    }
    getClientDashBoardInstance()
    {
        return this.clientDashBoardPage??= new ClientDashBoardPage(this.page, this.testDataContext,this.testData);
    }

    getMyOrderSummaryInstance()
    {
        return this.myOrderSummaryPage??= new MyOrderSummaryPage(this.page, this.testDataContext,this.testData);
    }
     getPaymentInstance()
    {
        return this.paymentPage??=new PaymentPage(this.page, this.testDataContext,this.testData);
    }

    getOrderSummaryInstance()
    {
        return this.orderSummaryPage??= new OrderSummaryPage(this.page, this.testDataContext,this.testData);
    }
    getMyCartInstance()
    {
        return this.myCartPage??= new MyCartPage(this.page, this.testDataContext,this.testData);
    }

    

}
module.exports={PageObjectManager};