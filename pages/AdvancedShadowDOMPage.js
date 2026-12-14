class AdvancedShadowDOMPage{
    constructor(page){
        this.page = page;
        this.innerBtn = page.locator('#inner-button');
        this.resultText = page.locator('#nested-result');

    }

    async open(){
        await this.page.goto('/shadowdom_advanced');
    }

    async clickInnerButton(){
        await this.innerBtn.click();
    }
}
module.exports = { AdvancedShadowDOMPage };