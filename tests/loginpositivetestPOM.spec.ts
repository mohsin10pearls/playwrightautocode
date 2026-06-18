import { test, expect } from '@playwright/test';
import LoginPage from './Pages1/loginpositivetest';


test.describe('Login', () => {

    test('should allow users to log in with valid credentials', async ({ page }) => {

        await page.goto('https://practicetestautomation.com/practice-test-login/');
      
        const loginPage = new LoginPage(page);

        await loginPage.enterUsername('student');
        await loginPage.enterPassword('Password123');
        await loginPage.clickSubmit();

        await page.waitForURL(/logged-in-successfully/, { timeout: 10000 });
    });

});