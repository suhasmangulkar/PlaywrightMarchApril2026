export class GitHubLoginPage{
    constructor(page){
        this.page = page;

        // Locators
        this.usernameField = page.locator('#login_field');
        this.passwordField = page.locator('#password');
        this.signInButton = page.locator(`input[name='commit']`);
        this.incorrectLoginAlert = page.getByRole('alert');
    }

    async navigate(url){
        await this.page.goto(url, { waitUntil: 'domcontentloaded' });
        await this.page.setViewportSize({ width: 1280, height: 800 });
    }

    async login(username, password)
    {
        await this.usernameField.evaluate((e, val) => { 
            e.value = val; 
            e.dispatchEvent(new Event('input', { bubbles: true })); 
        }, username);
        await this.passwordField.evaluate((e, val) => { 
            e.value = val; 
            e.dispatchEvent(new Event('input', { bubbles: true })); 
        }, password);
        await this.signInButton.click();
    }

    async getCurrentUrl(){
        return this.page.url();
    }
}