
class EventUtils
{
    constructor(apiContext,loginPayLoad)
    {
        this.apiContext= apiContext;
        this.loginPayLoad=loginPayLoad;
    }
    async getToken()
    {
        const loginResponse= await this.apiContext.post("",
            {
                data:this.loginPayLoad
            }
        );
        console.log(loginResponse.text());
        const loginResponseJson= await loginResponse.json();
        const token= loginResponseJson.token;
        return token;
    }

    async createEvent(createEventPayload)
    {
        let response={};
        const token= await this.getToken();
        const createEventResponse= await this.apiContext.post("",
            {
                data: createEventPayload,
                headers:
                {
                   Authorization: `Bearer ${token}`
                }
            }
        );

        console.log("Response "+ createEventResponse.text());
        const createEventResponseJson= await createEventResponse.json();
        response.token= token;
        response.orderId= createEventResponseJson.data?.Id;
        response.successMessage= createEventResponseJson.message;
        return response;
    }

}
module.exports={EventUtils};