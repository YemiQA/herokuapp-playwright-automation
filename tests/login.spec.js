const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');

test.describe('Login Test', () => {
    test('Invalid credential', async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.open();

        await loginPage.enterCredentials('admin', 'wrong');
        await expect(loginPage.errorMessage).toBeVisible();
    });
    test('Valid credential', async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.open();

        await loginPage.enterCredentials('tomsmith', 'SuperSecretPassword!');
        await expect(loginPage.successMessage).toBeVisible();
        await expect(loginPage.logoutBtn).toBeVisible();
    });
    test('Logout of account', async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.open();

        await loginPage.enterCredentials('tomsmith', 'SuperSecretPassword!');
        await expect(loginPage.successMessage).toBeVisible();
        await expect(loginPage.logoutBtn).toBeVisible();

        await loginPage.logoutBtn.click();
        await expect(loginPage.logoutMessage).toBeVisible();
    });
});