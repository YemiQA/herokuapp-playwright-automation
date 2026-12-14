class DropdownPage{
    constructor(page){
        this.page = page;
        this.dropdownMenu = page.locator('#dropdown');
    }
    async open(){
        await this.page.goto('/dropdown');
    }

    async SelectOptionOne(){
        await this.dropdownMenu.click();
        await this.dropdownMenu.selectOption('Option 1');
    }

    async SelectOptionTwo(){
        await this.dropdownMenu.click();
        await this.dropdownMenu.selectOption('2');
    }
}
module.exports = { DropdownPage };