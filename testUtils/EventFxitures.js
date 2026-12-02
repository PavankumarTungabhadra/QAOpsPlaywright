const{test: base}=require('@playwright/test');
const{EventUtils}= require('./EventUtils.js');



exports.test= base.test.extend(
    {
        authenticatedPage: async({browser},use)=>
        {

        },
        createEvent:async({},use)=>
        {

        },
        testData:
        {
            title:"My Name"
        }
    }
);