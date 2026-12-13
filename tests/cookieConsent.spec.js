const { test, expect } = require('@playwright/test');
const { CookieConsentPage } = require('../pages/CookieConsentPage');

test.describe('Cookie Consent Page', () => {
    test('Stores approval and banner is hidden', async ({ page }) => {
        const cookieConsentPage = new CookieConsentPage(page);
        await cookieConsentPage.open();

        await cookieConsentPage.acceptCookies();
        await expect(cookieConsentPage.bannerText).toBeHidden();
        await expect(cookieConsentPage.analyticsAllowed).toBeVisible();
    });

    test('Stores only necessary cookies and banner is hidden', async ({ page }) => {
        const cookieConsentPage = new CookieConsentPage(page);
        await cookieConsentPage.open();

        await cookieConsentPage.onlyNecessaryCookies();
        await expect(cookieConsentPage.bannerText).toBeHidden();
        await expect(cookieConsentPage.analyticsBlocked).toBeVisible();
    });

    test('Stores customisation with analytics and banner is hidden', async ({ page }) => {
        const cookieConsentPage = new CookieConsentPage(page);
        await cookieConsentPage.open();

        await cookieConsentPage.customisedWithAnalytics();
        await expect(cookieConsentPage.bannerText).toBeHidden();
        await expect(cookieConsentPage.analyticsAllowed).toBeVisible();
    });

    test('Stores customisation without analytics and banner is hidden', async ({ page }) => {
        const cookieConsentPage = new CookieConsentPage(page);
        await cookieConsentPage.open();

        await cookieConsentPage.customisedWithoutAnalytics();
        await expect(cookieConsentPage.bannerText).toBeHidden();
        await expect(cookieConsentPage.analyticsBlocked).toBeVisible();
    });

    test('Make a choice and then change it', async ({ page }) => {
        const cookieConsentPage = new CookieConsentPage(page);
        await cookieConsentPage.open();

        await cookieConsentPage.acceptCookies();
        await expect(cookieConsentPage.bannerText).toBeHidden();
        await expect(cookieConsentPage.analyticsAllowed).toBeVisible();

        await cookieConsentPage.forgetChoice();

        await cookieConsentPage.onlyNecessaryCookies();
        await expect(cookieConsentPage.bannerText).toBeHidden();
        await expect(cookieConsentPage.analyticsBlocked).toBeVisible();

    });
});