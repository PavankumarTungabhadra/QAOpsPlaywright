class TestDataContext
{
    constructor()
    {
        this.testDataContext= new Map();

    }

    set(key,value)
    {
        this.testDataContext.set(key,value);
    }
    get(key)
    {
       return this.testDataContext.get(key);
    }

    clear()
    {
        this.set.clear();
    }
}
module.exports={TestDataContext};