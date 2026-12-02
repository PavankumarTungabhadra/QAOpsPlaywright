class EventUtils
{
    constructor(apiContext,loginPayload)
    {
        this.apiContext=apiContext;
        this.loginPayload=loginPayload;

    }

    async getToken()
    {
      const loginResponse=  await this.apiContext.post("/api/auth/login",
            {
                data: this.loginPayload
            });
            const loginResponseJson=await loginResponse.json();
            const token= loginResponseJson.token;
            return token;
    }

   
async createEvent(createEventPayload) {

    const token = await this.getToken();

    const createEventResponse = await this.apiContext.post("/api/events", {
        data: createEventPayload,
        headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json"
        }
    });

    console.log("HTTP STATUS:", createEventResponse.status());

    const responseText = await createEventResponse.text();

    console.log("RAW API RESPONSE:", responseText);

    const createEventJson = JSON.parse(responseText);

    console.log("PARSED API RESPONSE:",
        JSON.stringify(createEventJson, null, 2));

    return {
        token: token,
        successMessage: createEventJson.message,
        dataId: createEventJson.data?.id
    };
}


}
module.exports={EventUtils};