const { test, expect } = require('@playwright/test');



test('Create Event', async ({ browser }) => {
    // test.setTimeout(20000);
    // const slowExpect=expect.configure({timeout:10000});

    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto("https://eventhub.rahulshettyacademy.com/admin/events");

    await page.getByLabel("Email").fill("pavankumartr.97@gmail.com");
    await page.getByLabel("Password").fill("Tungabhadra$6456");
    await page.getByRole("button", { name: "Sign In" }).click();

    await page.getByRole("button", { name: "Admin" }).click();
    // await page.locator("a[class*='flex items-center gap-']").nth(1).waitFor();
    await page.getByRole("link", { name: "Manage Events" }).first().click();
    const eventTitle = "Meet and Greet With Indaia's Biggest Super Start Prabhas";
    await expect(page.getByRole("heading", { name: "+ New Event" })).toBeVisible();
    await page.getByPlaceholder("Event title").fill("Meet and Greet With Indaia's Biggest Super Start Prabhas");
    await page.getByPlaceholder("Describe the event…").fill("Get ready for an unforgettable experience! Join us for an exclusive meet and greet with **India's Biggest Superstar, Prabhas**. Celebrate the star, share the excitement, and create memories that will last a lifetime. A once-in-a-lifetime opportunity for every true fan!");
    await page.getByRole("combobox", { name: "Category" }).filter({ hasText: "Festival" }).click();
    await page.getByPlaceholder("e.g. Bangalore").fill("Raichur");
    await page.getByRole("textbox", { name: "Venue" }).fill("Tungabhadra Farm House");
    await page.locator("[type='datetime-local']").fill("2026-11-07T14:03");
    await page.getByPlaceholder("0.00").fill("100000");
    let noOfSeats = 300;
    await page.getByPlaceholder("e.g. 500").fill(noOfSeats.toString());
    // await page.getByPlaceholder("https://…").fill("C:/Users/Dell/Downloads/Prabhas.webp");
    await page.getByRole("button", { name: "+ Add Event" }).click();
    await page.getByText("Event created!").waitFor();
    await expect(page.getByText("Event created!")).toBeVisible();

    await page.getByRole("link", { name: "Home" }).first().click();
    //book event
    const heading = page.getByRole("heading", { name: "Featured Events" }).first();
    await expect(heading).toContainText("Featured Events");
    const eventArticle = page.getByRole("article").filter({ hasText: "Biggest Super Start Prabhas" });
    let verifySeats;
    let noOfSeat = await eventArticle.locator("[class*='text-xs font-semibold text-emerald']").textContent();
    verifySeats = noOfSeat;
    noOfSeat = noOfSeat.split(" ")[0].trim();
    await eventArticle.getByTestId("book-now-btn").click();

    //booking screen
    const bookingTile = page.locator("[class*='lg:col-span-'] div[class*='lg:sticky lg:top']").last();

    let cost = await bookingTile.locator("span").first().textContent();
    cost = cost.replace(/[^a-zA-Z0-9]/g, "");

    const addButton = bookingTile.getByRole("button").nth(1);
    let wantedSeats = 3;
    for (let i = 0; i < wantedSeats; ++i) {

        await addButton.click();
    }
    wantedSeats = wantedSeats + 1;
    await page.getByLabel("Full Name").fill("Pavankumar T");
    await page.getByLabel("Email").fill("pavankumartr.97@gmail.com");
    await page.getByLabel("Phone Number").fill("9876543210");
    let total = wantedSeats * cost;
    console.log(total);
    //booking success
    await page.getByRole("button", { name: "Confirm Booking" }).click();
    const bookingSummary = page.getByRole("heading", { name: "Book Tickets" });
    await page.getByText("Booking Confirmed! 🎉").isVisible();
    await page.getByRole("button", { name: "View My Bookings" }).click();

    //view booking
    await page.getByRole("heading", { name: "My Bookings" });
    const bookingCard = page.getByTestId("booking-card").filter({ hasText: eventTitle }).first();
    await bookingCard.waitFor();
    await expect(bookingCard.filter({ hasText: "Meet and Greet With Indaia's Biggest Super Start Prabhas" })).toBeVisible();
    await expect(bookingCard.filter({ hasText: "confirmed" })).toBeVisible();
    await page.getByRole("link", { name: "Home" }).click();
    //verify no.of seatc pending
    let pendingSeats = noOfSeats - wantedSeats;
    await expect(await eventArticle.locator("[class*='text-xs font-semibold text-emerald']")).toHaveText(pendingSeats + " seats available");

    //cencle booking 
    await page.getByRole("link", { name: "My Bookings" }).first().click();
    await bookingCard.waitFor();
    await bookingCard.getByRole("button", { name: "Cancel Booking" }).click();
    await page.getByTestId("confirm-dialog-yes").click();
    await page.getByRole("link", { name: "HOME" }).click();
    await eventArticle.waitFor();
    await expect(eventArticle.filter({ hasText: verifySeats })).toBeVisible();

    //delete event

    await page.getByRole("button", { name: "Admin" }).click();
    // await page.locator("a[class*='flex items-center gap-']").nth(1).waitFor();
    await page.getByRole("link", { name: "Manage Events" }).first().click();

    await expect(page.getByRole("heading", { name: "+ New Event" })).toBeVisible();
    // const eventsTable= page.getByRole("table").first().getByRole("row").getByRole("cell");

    const tableName = page.getByText("All Events");

    const table = tableName.getByRole("table");

    const row = table.getByRole("row");

    const rowCount = row.count();
    console.log(row);



    // await page.getByTestId("delete-event-btn").click();
    // await page.getByTestId("confirm-dialog-yes").click();

    // await expect (page.getByRole("cell").filter({hasNot:"Biggest Super Start Prabhas"})).toBeTruthy();

    await page.pause();

});

test.only('test Refund status', async ({ browser }) => {
    // test.setTimeout(25000);
    // const slowExpect=expect.configure({timeout:10000});

    const context = await browser.newContext();
    const page = await context.newPage();
    const eventTitle = "Test Event";


    await page.goto("https://eventhub.rahulshettyacademy.com/admin/events");

    await page.getByLabel("Email").fill("pavankumartr.97@gmail.com");
    await page.getByLabel("Password").fill("Tungabhadra$6456");
    await page.getByRole("button", { name: "Sign In" }).click();

    // await page.getByRole("button", { name: "Admin" }).click();
    // // await page.locator("a[class*='flex items-center gap-']").nth(1).waitFor();
    // await page.getByRole("link", { name: "Manage Events" }).first().click();

    const eventArticle =  page.getByRole("article").filter({ hasText: eventTitle });
    await eventArticle.first().waitFor();

    await eventArticle.getByTestId("book-now-btn").click();
    await page.getByRole("heading", { name: "Book Tickets" }).first().waitFor();
    let reqSeats = 3;
    const bookingTile = page.locator("[class*='lg:col-span-'] div[class*='lg:sticky lg:top']").last();
      const addButton = bookingTile.getByRole("button").nth(1);
      
      if(reqSeats>1)
      {
    for (let i = 1; i < reqSeats; ++i) {

        await addButton.click();
    }
}
    await page.getByLabel("Full Name").fill("Pavankumar T");
    await page.getByLabel("Email").fill("pavankumartr.97@gmail.com");
    await page.getByLabel("Phone Number").fill("9876543210");
    await page.getByRole("button", { name: "Confirm Booking" }).click();

    const bookingSuccess = page.locator("[class*='text-center py']").first();
    await bookingSuccess.waitFor();
    await expect(bookingSuccess.getByRole("heading").first()).toHaveText("Booking Confirmed! 🎉");
    await page.getByText("View My Bookings").click();
    await page.getByRole("button", { name: "Clear all bookings" }).first().waitFor();
    const bookingCard = page.getByTestId("booking-card").filter({ hasText: eventTitle }).first();
    await bookingCard.getByRole("button", { name: "View Details" }).click();
    const myBookingDetails = page.locator("[class*='mx-auto px-']").nth(1);
    await myBookingDetails.waitFor();

    await myBookingDetails.getByTestId("check-refund-btn").click();
     const   refundResult= myBookingDetails.getByTestId("refund-result");
     await refundResult.waitFor();
    if (reqSeats === 1) {
        console.log("eligibe fir refund");
        await expect(refundResult.filter({hasText:"Eligible for refund."})).toBeTruthy();
    }
    else{
        console.log("Not eligibe fir refund");
        await expect(refundResult.filter({hasText:"Not eligible for refund."})).toBeTruthy();
    }


    });