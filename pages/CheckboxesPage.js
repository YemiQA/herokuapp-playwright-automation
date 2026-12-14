class CheckboxesPage{
    constructor(page){
        this.page = page;
        this.checkboxes = page.locator('#checkboxes input[type=checkbox]');
        this.checkbox1 = this.checkboxes.first()
        this.checkbox2 = this.checkboxes.last()

        
    }
    
    async open(){
        await this.page.goto('/checkboxes')
    }

    async checkCheckbox1(){
        await this.checkbox1.check();
    }

    async uncheckCheckbox2(){
        await this.checkbox2.uncheck();
    }
}
module.exports = { CheckboxesPage };