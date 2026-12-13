const { test, expect } = require('@playwright/test');
const { AddRemovePage } = require('../pages/AddRemovePage');

test.describe('Add/Remove Elements', () => {
    test('Add elements and remove delete button', async ({ page }) => {
        const addRemovePage = new AddRemovePage(page);
        await addRemovePage.open();
        await addRemovePage.addElements(5);
        await expect(addRemovePage.deleteBtn).toHaveCount(5);
    });

    test('No visible delete button', async ({ page }) => {
        const addRemovePage = new AddRemovePage(page);
        await addRemovePage.open();
        await expect(addRemovePage.deleteBtn).toHaveCount(0);
    });

    test('Remove a button and count should drop', async ({ page }) => {
        const addRemovePage = new AddRemovePage(page);
        await addRemovePage.open();
        await addRemovePage.addElements(5);
        await addRemovePage.deleteFirstElement();
        await expect(addRemovePage.deleteBtn).toHaveCount(4);
    });
});