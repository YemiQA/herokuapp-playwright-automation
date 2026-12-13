class AddRemovePage {
    constructor(page) {
        this.page = page;
        this.addBtn = page.getByRole('button', { name: 'Add Element' });
        this.deleteBtn = page.getByRole('button', { name: 'Delete' });
    }

    async open(){
        await this.page.goto('/add_remove_elements/')
    }

    async addElements(count){
        for(let i = 0; i < count; i++) {
            await this.addBtn.click();
        }
    }

    async deleteFirstElement(){
        await this.deleteBtn.first().click();
    }
}
module.exports = { AddRemovePage };