class ApiTestUtils
{

    constructor(apiContext,loginPayload)
    {

        this.apiContext=apiContext;
        this.loginPayload=loginPayload;
        
    }

    async getToken()
    {
        const loginResponse = await this.apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
        {
            data: this.loginPayload
        }
    );
     

    const loginResponseJson = await loginResponse.json();
    let token = loginResponseJson.token;
    console.log(token);
    return token;

    }

    async createdOrder(createOrderPayload)
    {
        let response={};
        response.token=await this.getToken();

         const createOrderResponse = await this.apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
                {
                    data: createOrderPayload,
                    headers: {
                        'Authorization': response.token,
                        'Content-Type': "application/json",
                    }
                });
        
            const createOrderResponseJson = await createOrderResponse.json();
          let  orderID = createOrderResponseJson.orders[0];
            console.log(orderID);
            response.orderID=orderID;
            return response;
    }
}
module.exports={ApiTestUtils};