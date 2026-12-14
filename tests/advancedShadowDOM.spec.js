const { test, expect } = require('@playwright/test');
const { AdvancedShadowDOMPage } = require('../pages/AdvancedShadowDOMPage');

test.describe('Advanced Shodow DOM Test', () => {
    test('Click inner button and text result', async ({ page }) => {
        const advancedShadowDOMPage = new AdvancedShadowDOMPage(page);
        await advancedShadowDOMPage.open();
        await advancedShadowDOMPage.clickInnerButton();

        await expect(advancedShadowDOMPage.resultText).toContainText('You clicked the button in the inner shadow root');
    });
});