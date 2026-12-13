class BasicAuthPage{
    constructor(page){
        this.page = page;
        this.error = page.getByText('Not authorized');
        this.validMessage = page.getByText('Congratulations! You must');
    }

    async open(){
        await this.page.goto('/basic_auth');
    }
}
module.exports = { BasicAuthPage };