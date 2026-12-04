const { test } = require('../Fixtures/ClientDashBoardFixture');
const { GetTestData } = require('../Utilities/GetTestData');
const { PageObjectManager } = require('../PageObjects/PageObjectManager');
const { TestDataContext } = require('../Contexts/TestDataContext');
// const testCases = ["TC_001", "TC_002", "TC_003"];
const testCases = ["TC_001"];
for(const tesctCaseId of testCases)
{
test(`${tesctCaseId} | Cleint dashboard E2E Automation`, async ({ testCaseID, pageObjectManager }) => {

  console.log("executing Testcase id -->" + testCaseID);
  await pageObjectManager.getLoginInstance().loginToClieantApplication();
  // client dashboard
  await pageObjectManager.getClientDashBoardInstance().selectItem();
  await pageObjectManager.getMyCartInstance().validateOrderDetailsAndCheckout();
  await pageObjectManager.getPaymentInstance().fillPaymentDetails();
  //MyOrderSummary 
  await pageObjectManager.getOrderSummaryInstance().getOrderId();
  await pageObjectManager.getMyOrderSummaryInstance().verifyOrderInOrdersTable();
  await pageObjectManager.getMyOrdersInstance().verifyOrderInMyOrdersTable();
});
}

