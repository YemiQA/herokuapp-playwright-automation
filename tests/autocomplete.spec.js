const { test, expect } = require('@playwright/test');
const { AutoCompletePage } = require('../pages/AutoCompletePage');

test.describe('Autocomplete Page', () => {
    test('Click on a suggestion', async ({ page }) => {
        const autocompletePage = new AutoCompletePage(page);
        await autocompletePage.open();

        await autocompletePage.typeFruit('Pe');
        await autocompletePage.selectSuggestion('Pear');
        await expect(autocompletePage.selected).toContainText('You selected: Pear');
    });

    test('Use keyboard to select suggestion', async ({ page }) => {
        const autocompletePage = new AutoCompletePage(page);
        await autocompletePage.open();

        await autocompletePage.typeFruit('Gr');
        await expect(page.getByText('Grapefruit')).toBeVisible();

        await autocompletePage.search.press('ArrowDown');
        await autocompletePage.search.press('ArrowDown');
        await autocompletePage.search.press('Enter');
        await expect(autocompletePage.selected).toContainText('You selected: Grapefruit');

    });
});