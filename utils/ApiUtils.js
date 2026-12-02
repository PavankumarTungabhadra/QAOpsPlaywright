class ApiUtils {

    constructor(apiContext, loginPayload) {
        this.apiContext = apiContext;
        this.loginPayload = loginPayload;
    }

    async getToken() {

        const loginResponse = await this.apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
            {
                data: this.loginPayload
            });
        const loginResponseJson = await loginResponse.json();
        let token = loginResponseJson.token;
        console.log(token);
        return token;
    }

    async createOrder(createOrderPayload) {
        let response = {};
        response.token = await this.getToken();

        const createOrderResponse = await this.apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
            {
                headers:
                {
                    "content-type": "application/json",
                    "Authorization": response.token

                },
                data: createOrderPayload
            });

        const createOrderJson = await createOrderResponse.json();
        const orderId = createOrderJson.orders[0];
        response.orderId = orderId;
        return response;
    }

}
module.exports = { ApiUtils };