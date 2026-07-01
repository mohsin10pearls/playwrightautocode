import { test, expect } from '@playwright/test';
import LoginPage from './Pages1/loginpositivetest';


test.describe('Login', () => {

    test('should allow users to log in with valid credentials', async ({ page }) => {

        await page.goto('https://practicetestautomation.com/practice-test-login/');
      
        const loginPage = new LoginPage(page);

        await loginPage.enterUsername(process.env.USERNAME || 'student');
        await loginPage.enterPassword(process.env.PASSWORD || 'Password123');

        await loginPage.clickSubmit();

        await expect(page).toHaveURL('https://practicetestautomation.com/practice-test-login/', { timeout: 60000 });
        await expect(page.locator('text=Congratulations')).toBeVisible();
    });

})

