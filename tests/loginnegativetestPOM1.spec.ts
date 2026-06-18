import { test, expect } from './fixtures/Testdata';
import login from './Pages1/loginpositivetest';

test('Negative Username Test', async ({ page, testData }) => {

    await page.goto(testData.baseurl + '/practice-test-login/');

    await page.getByRole('textbox', { name: 'Username' })
        .fill(testData.username);

    await page.getByRole('textbox', { name: 'Password' })
        .fill(testData.password);

    await page.getByRole('button', { name: 'Submit' })
        .click();

    await expect(page.locator('#error')).toHaveText(testData.errorMessage);
});