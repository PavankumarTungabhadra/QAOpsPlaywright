const{request}= require('@playwright/test');
const base=require('@playwright/test');
const {EventUtils}= require('./EventUtils.js');

let response;
const LOGIN_URL = 'https://eventhub.rahulshettyacademy.com/login';
const API_BASE_URL = 'https://api.eventhub.rahulshettyacademy.com';
const userName = "pavankumartr.97@gmail.com";
const password = "Tungabhadra$6456";
const loginPayload = {email: "pavankumartr.97@gmail.com", password: "Tungabhadra$6456"}
const createEventPayload={
  title: "Meet indian Legend",
  description: "A legend who was born on 23rd October now ruling indinan film industry",
  category: "Festival",
  venue: "Tungabhadra Farm ",
  city: "Tungabhadra",
  eventDate: "2027-10-23T09:00:00.000Z",
  price: 1500,
  totalSeats: 500,
  imageUrl: "https://www.instagram.com/p/DZxsdZbloQs/"
}


 exports.customtest= base.test.extend(
    {
        authenticatedPage:async ({browser},use)=>{
            const context= await browser.newContext();
            const page= await context.newPage();
            await page.goto(LOGIN_URL);
            await page.getByLabel("Email").fill(userName);
            await page.getByLabel("Password").fill(password);
            await page.getByRole("button",{name:"Sign In"}).click();

            await page.waitForLoadState('networkidle');
            await use(page);
            await context.close();
        },
        createEvent: async({},use)=>
        {
            const apiContext= await request.newContext({baseURL: API_BASE_URL });
            const eventUtils= new EventUtils(apiContext,loginPayload);
            response= await eventUtils.createEvent(createEventPayload);
            await use(response);
            
        },
        testData:
        {
            title:"Meet indian Legend"
        }

    }
 )




