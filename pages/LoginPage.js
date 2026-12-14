class LoginPage{
    constructor(page){
        this.page = page;
        this.username = page.getByRole('textbox', { name: 'Username' });
        this.password = page.getByRole('textbox', { name: 'Password' });
        this.loginBtn = page.getByRole('button', { name: ' Login' });
        this.logoutBtn = page.getByRole('link', { name: 'Logout' });
        this.errorMessage = page.getByText('Your username is invalid! ×');
        this.successMessage = page.getByText('You logged into a secure area');
        this.logoutMessage = page.getByText('You logged out of the secure');
    }

    async open(){
        await this.page.goto('/login');
    }

    async enterCredentials(username, password){
        await this.username.fill(username);
        await this.password.fill(password);
        await this.loginBtn.click();
    }

    async logout(){
        await this.logoutBtn.click();
    }
}
module.exports = { LoginPage };