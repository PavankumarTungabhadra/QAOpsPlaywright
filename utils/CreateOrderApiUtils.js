class CreateOrderApiUtils {
    constructor(apiContext, loginPayload) {
        this.apiContext = apiContext;
        this.loginPayload = loginPayload;
    }

    async getToken() {
        console.log("API Context:", typeof this.apiContext);
        console.log("POST method:", typeof this.apiContext.post);
        const loginResponse = await this.apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
            {
                data: this.loginPayload
            });
        const jsonResponse = await loginResponse.json();
        const token = jsonResponse.token;
        console.log(token)
        return token;

    }
    async CreateOrder(createOrderPayload) {

        let response = {};
        response.token = await this.getToken();
        const createOrderResponse = await this.apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
            {
                data: createOrderPayload,
                headers: {
                    'Authorization': response.token,
                    'Content-Type': "application/json",
                }
            });

        const createOrderResponseJson = await createOrderResponse.json();
        let orderID = createOrderResponseJson.orders[0];
        console.log("created Order is "+orderID);
        response.orderID = orderID;
        return response;
    }
}
module.exports = { CreateOrderApiUtils };