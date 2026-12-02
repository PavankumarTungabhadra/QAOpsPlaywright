const { expect } = require('@playwright/test');
const { customtest } = require('../utils/EventFixtures.js');
const { getTestData, updateCellData } = require('../excelTestDataManager/TestDataUtil.js');



customtest('create event using fixture and validate event', async ({ authenticatedPage, createEvent, testData }) => {
    console.log("data id is " + createEvent.dataId);
    await authenticatedPage.goto("https://eventhub.rahulshettyacademy.com/events");
    await authenticatedPage.getByTestId("nav-events").click();
    await authenticatedPage.waitForLoadState('networkidle');
    const eventCard = authenticatedPage.locator("#event-card");
    await expect(eventCard.filter({ hasText: testData.title})).toBeVisible();



});

