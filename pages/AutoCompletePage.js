class AutoCompletePage{
    constructor(page){
        this.page = page;
        this.search = page.getByRole('combobox', { name: 'Fruit' });
        this.selected = page.locator("//p[@id='selected']");

    }

    async open(){
        await this.page.goto('/autocomplete');
    }

    async typeFruit(text){
        await this.search.pressSequentially(text)
    }

    async selectSuggestion(fruit){
        await this.page.getByRole('option', { name: fruit }).click();
    }
}
module.exports = { AutoCompletePage };