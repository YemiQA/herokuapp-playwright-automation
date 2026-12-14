const { test, expect } = require('@playwright/test');
const { DropdownPage } = require('../pages/DropdownPage');

test.describe('Dropdown Test', () => {
    test('Select Option 1', async ({ page }) => {
        const dropdownPage = new DropdownPage(page);
        await dropdownPage.open();

        await dropdownPage.SelectOptionOne();
        await expect(dropdownPage.dropdownMenu).toHaveValue('1');
    });

    test('Select Option 2', async ({ page }) => {
        const dropdownPage = new DropdownPage(page);
        await dropdownPage.open();

        await dropdownPage.SelectOptionTwo();
        await expect(dropdownPage.dropdownMenu).toHaveValue('2');
    });
});