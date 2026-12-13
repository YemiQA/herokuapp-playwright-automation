const { test, expect } = require('@playwright/test');
const { ABTestPage } = require('../pages/ABTestPage');

test.describe('A/B Test Page', () => {
    test('displays either Control or Variation 1 heading', async ({ page }) => {
        const abTestPage = new ABTestPage(page);
        await abTestPage.open();

        await expect(abTestPage.heading).toHaveText(/A\/B Test (Control|Variation 1)/);
        await expect(abTestPage.description).toContainText('Also known as split testing.')
    });
});
