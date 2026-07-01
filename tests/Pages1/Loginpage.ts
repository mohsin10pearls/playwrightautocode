import { Page, Locator } from '@playwright/test';

export default class LoginPage {

    readonly usernameField: Locator;
    readonly passwordField: Locator;
    readonly submitButton: Locator;
    readonly errorMessage: Locator;

    constructor(page: Page) {

        this.usernameField =
            page.getByRole('textbox', { name: 'Username' });

        this.passwordField =
            page.getByRole('textbox', { name: 'Password' });

        this.submitButton =
            page.getByRole('button', { name: 'Submit' });

        this.errorMessage =
            page.locator('#error');
    }

    async enterUsername(username: string) {
        await this.usernameField.fill(username);
    }

    async enterPassword(password: string) {
        await this.passwordField.fill(password);
    }

    async clickSubmit() {
        await this.submitButton.click();
    }

    async login(username: string, password: string) {
        await this.enterUsername(username);
        await this.enterPassword(password);
        await this.clickSubmit();
    }
}