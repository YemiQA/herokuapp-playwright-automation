const { test, expect } = require('@playwright/test');
const { BasicAuthPage } = require('../pages/BasicAuthPage');

test.describe('Basic Auth Page - Invalid Login', () => {
    test.use({
        httpCredentials: {
            username: 'admin',
            password: 'wrong',
        }
    });
    test('Error message is displayed', async ({ page }) => {
        const basicAuthPage = new BasicAuthPage(page);
        await basicAuthPage.open();

        await expect(basicAuthPage.error).toBeVisible();
    });
});

test.describe('Basic Auth Page - Valid Login', () => {
    test.use({
        httpCredentials: {
            username: 'admin',
            password: 'admin',
        }
    });
    test('Error message is displayed', async ({ page }) => {
        const basicAuthPage = new BasicAuthPage(page);
        await basicAuthPage.open();

        await expect(basicAuthPage.validMessage).toBeVisible();
    });
});