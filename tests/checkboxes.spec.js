const { test, expect } = require('@playwright/test');
const { CheckboxesPage } = require('../pages/CheckboxesPage');

test.describe('Checkboxes Page', () => {
    test('One checkbox is ticked already', async ({ page }) => {
        const checkboxesPage = new CheckboxesPage(page);
        await checkboxesPage.open();

        await expect(checkboxesPage.checkbox2).toBeChecked();
    });

    test('Both boxes are checked', async ({ page }) => {
        const checkboxesPage = new CheckboxesPage(page);
        await checkboxesPage.open();

        await checkboxesPage.checkCheckbox1();

        await expect(checkboxesPage.checkbox1).toBeChecked();
        await expect(checkboxesPage.checkbox2).toBeChecked();
    });

    test('No boxes checked', async ({ page }) => {
        const checkboxesPage = new CheckboxesPage(page);
        await checkboxesPage.open();

        await checkboxesPage.uncheckCheckbox2();

        await expect(checkboxesPage.checkbox1).not.toBeChecked();
        await expect(checkboxesPage.checkbox2).not.toBeChecked();
    });
});