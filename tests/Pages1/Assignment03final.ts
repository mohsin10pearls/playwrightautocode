import { Page, Locator, expect } from "@playwright/test";

export default class LoginPage {
    readonly page: Page;

    readonly loginField: Locator;
    readonly passwordField: Locator;
    readonly submitButton: Locator;
    readonly logoutButton: Locator;
    readonly successMessage: Locator;
  //locator defined in constructor
    constructor(page: Page) {
        this.page = page;

        this.loginField = page.getByRole("textbox", { name: "Username" });
        this.passwordField = page.getByRole("textbox", { name: "Password" });
        this.submitButton = page.getByRole("button", { name: "Submit" });

        // Success page locators
        this.logoutButton = page.getByRole("link", { name: "Log out" });
        this.successMessage = page.locator("body");
    }

    async enterUsername(username: string) {
        await this.loginField.fill(username);
    }

    async enterPassword(password: string) {
        await this.passwordField.fill(password);
    }

    async clickSubmit() {
        await this.submitButton.click();
    }

    // Verify URL
    async verifyUrl() {
        await expect(this.page).toHaveURL(/logged-in-successfully/);
    }

    // Verify success text
    async verifySuccessMessage() {
        await expect(this.successMessage)
            .toContainText(/Congratulations/);
    }

    // Verify Log out button
    async verifyLogoutButton() {
        await expect(this.logoutButton).toBeVisible();
    }
}