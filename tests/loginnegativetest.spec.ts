import { test, expect } from './fixtures/fixtures';

test('Negative Username Test', async ({ page, testData }) => {

    await page.goto(testData.url);

    await page.getByRole('textbox', { name: 'Username' })
        .fill(testData.username);

    await page.getByRole('textbox', { name: 'Password' })
        .fill(testData.password);

    await page.getByRole('button', { name: 'Submit' })
        .click();

    await expect(page.locator('#error'))
        .toHaveText(testData.errorMessage);
});