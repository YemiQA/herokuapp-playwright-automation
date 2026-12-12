const { test, expect } = require('@playwright/test');
const { abTestPage } = require('../pages/abTestPage');

test.describe('A/B Test Page', () => {
    test('displays either Control or Variation 1 heading', async ({ page }) => {
        const AbTestPage = new abTestPage(page);
        await AbTestPage.open()

        await expect(AbTestPage.heading).toHaveText(/A\/B Test (Control|Variation 1)/);
        await expect(AbTestPage.description).toContainText('Also known as split testing.')
    });
});
