import { test, expect } from "@playwright/test";
import LoginPage from './Pages1/login1';

test("Login Test", async ({ page }) => {

    await page.goto(
        "https://practicetestautomation.com/practice-test-login/"
    );
    // create obj of class Loginpage
    const loginPage = new LoginPage(page);

    await loginPage.enterUsername("student");

    await loginPage.enterPassword("Password123");

    await loginPage.clickSubmit();

    await loginPage.verifyUrl();

    await loginPage.verifySuccessMessage();

    await loginPage.verifyLogoutButton;
    
});