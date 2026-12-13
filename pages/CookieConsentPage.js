class CookieConsentPage{
    constructor(page){
        this.page = page;
        this.acceptBtn = page.getByRole('button', { name: 'Accept all' });
        this.necessaryBtn = page.getByRole('button', { name: 'Only necessary' });
        this.customiseBtn = page.getByRole('button', { name: 'Customize' });
        this.saveChoiceBtn = page.getByRole('button', { name: 'Save my choice' });
        this.analyticsCheckbox = page.getByRole('checkbox', { name: 'Analytics' });
        this.bannerText = page.getByText('We use cookies.');
        this.forgetChoiceLink = page.getByRole('link', { name: 'Forget my choice' });
        this.analyticsAllowed = page.getByText('Analytics cookies: allowed');
        this.analyticsBlocked = page.getByText('Analytics cookies: blocked');
    }

    async open(){
        await this.page.goto('/cookie_consent');
    }

    async acceptCookies(){
        await this.acceptBtn.click();
    }

    async onlyNecessaryCookies(){
        await this.necessaryBtn.click();
    }

    async customisedWithAnalytics(){
        await this.customiseBtn.click();
        await this.analyticsCheckbox.check();
        await this.saveChoiceBtn.click();
    }

    async customisedWithoutAnalytics(){
        await this.customiseBtn.click();
        await this.saveChoiceBtn.click();
    }

    async forgetChoice(){
        await this.forgetChoiceLink.click();
    }
}
module.exports = { CookieConsentPage };