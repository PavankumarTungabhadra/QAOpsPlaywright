const { LoginPage } = require('./LoginPage');
const {ClientDashBoardPage}= require('./ClientDashBoardPage');
const{MyOrderSummaryPage}= require('./MyOrderSummaryPage');
const{PaymentPage}= require('./PaymentPage');
const{MyCartPage}= require('./MyCartPage');
const{MyOrdersPage}= require('./MyOrdersPage');
const {OrderSummaryPage}= require('./OrderSummaryPage');
const {PlaceOrderCreatedByAI}= require('./PlaceOrderCreatedByAI');



class PageObjectManager
{
    // Author : Pavankumar T
    constructor(page, testDataContext,testData)
    {

        /** @type {import('@playwright/test').Page} */
        this.page= page;
        this.testDataContext = testDataContext;
        this.testData=testData;
    }

    // Author : Pavankumar T
     getLoginInstance()
    {
      return this.loginPage??=new LoginPage(this.page, this.testDataContext,this.testData);
    }
    // Author : Pavankumar T
    getMyOrdersInstance()
    {
        return this.myOrders??=new MyOrdersPage(this.page, this.testDataContext,this.testData);

    }
    // Author : Pavankumar T
    getClientDashBoardInstance()
    {
        return this.clientDashBoardPage??= new ClientDashBoardPage(this.page, this.testDataContext,this.testData);
    }

    // Author : Pavankumar T
    getMyOrderSummaryInstance()
    {
        return this.myOrderSummaryPage??= new MyOrderSummaryPage(this.page, this.testDataContext,this.testData);
    }
    // Author : Pavankumar T
     getPaymentInstance()
    {
        return this.paymentPage??=new PaymentPage(this.page, this.testDataContext,this.testData);
    }

    // Author : Pavankumar T
    getOrderSummaryInstance()
    {
        return this.orderSummaryPage??= new OrderSummaryPage(this.page, this.testDataContext,this.testData);
    }
    // Author : Pavankumar T
    getMyCartInstance()
    {
        return this.myCartPage??= new MyCartPage(this.page, this.testDataContext,this.testData);
    }

    getPlaceOrderCreatedByAIInstance()
    {
        return this.placeOrderCreatedByAI??= new PlaceOrderCreatedByAI(this.page);
    }

    

}
module.exports={PageObjectManager};