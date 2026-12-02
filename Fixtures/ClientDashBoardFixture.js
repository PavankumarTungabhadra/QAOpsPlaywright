const { test:base } = require('@playwright/test');

// Framework imports
const { GetTestData } = require('../Utilities/GetTestData');
const { TestDataContext } = require('../Contexts/TestDataContext');
const { PageObjectManager } = require('../PageObjects/PageObjectManager');


exports.test = base.extend(
    {
        testCaseID: async ({ }, use, testInfo) => {
            const testCaseID = testInfo.title.split("|")[0].trim();
            if (!/^TC_\d+$/i.test(testCaseID)) {
                throw new Error(`Invalid TestCaseID in test title: ${testInfo.title}`);
            }
            await use(testCaseID.toUpperCase())
        },
        testData: async ({ testCaseID}, use) => {
            const testDataReader = new GetTestData();
            const testData = await testDataReader.getTestData(testCaseID);
             if (!testData) {
            throw new Error(`Test data not found for ${testCaseID}`);
        }
        await use(testData);
        },
        testDataContext: async({},use)=>
        {
            const testDatcontext= new TestDataContext();
            await use(testDatcontext);
        },
        pageObjectManager:async ({page,testDataContext,testData},use)=>
        {
            const pageObjectManager= new PageObjectManager(page,testDataContext,testData);
            await use(pageObjectManager);
        }
    }
); 