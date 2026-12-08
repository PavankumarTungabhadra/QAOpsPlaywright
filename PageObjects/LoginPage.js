const{ReusableMethods}= require('./ReusableMethods');
class LoginPage {

    // Author : Pavankumar T
    constructor(page,testDataContext,testData) {
       /** @type {import('@playwright/test').Page} */
        this.page = page;
        this.testDataContext= testDataContext;
        this.testData=testData;
        this.userName = this.page.getByPlaceholder("email@example.com");
        this.password = this.page.getByPlaceholder("enter your passsword")
        this.signIn = this.page.getByRole("button", { name: "login" });
    }


    // Author : Pavankumar T
    async launchUrl() {
        await this.page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    }

    // Author : Pavankumar T
    async loginToClieantApplication() {
        await this.launchUrl();
       await this.userName.fill(this.testData.userName);
       await this.password.fill(this.testData.password);
       await this.signIn.click();
       await this.page.waitForLoadState('networkidle');

    }
}
module.exports = { LoginPage };