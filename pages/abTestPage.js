class ABTestPage {
    constructor(page){
        this.page = page;
        this.heading = page.locator('//*[@id="content"]/div/h3');
        this.description = page.locator('//*[@id="content"]/div/p');
    }

    async open(){
        await this.page.goto('/abtest');
    }
}
module.exports = { ABTestPage };