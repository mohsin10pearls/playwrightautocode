import { Page, Locator, expect } from "@playwright/test";

export default class LoginPage {
    readonly page: Page;

    readonly usernameField: Locator;
    readonly passwordField: Locator;
    readonly submitButton: Locator;
    readonly errorMessage: Locator;

    constructor(page: Page) {
        this.page = page;

        this.usernameField = page.getByRole("textbox", { name: "Username" });
        this.passwordField = page.getByRole("textbox", { name: "Password" });
        this.submitButton = page.getByRole("button", { name: "Submit" });

        this.errorMessage = page.locator("#error"); // adjust if needed
    }

    async openLoginPage() {
        await this.page.goto("https://practicetestautomation.com/practice-test-login/");
    }

    async login(username: string, password: string) {
        await this.usernameField.fill(username);
        await this.passwordField.fill(password);
        await this.submitButton.click();
    }

    async verifyErrorMessageVisible() {
        await expect(this.errorMessage).toBeVisible();
    }

    async verifyErrorMessageText() {
        await expect(this.errorMessage)
            .toHaveText("Your password is invalid!");
    }
}