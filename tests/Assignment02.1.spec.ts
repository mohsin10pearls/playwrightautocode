import { test, expect } from '@playwright/test';

test('Test case 2: Negative username test', async ({ page }) => {
  // 1 - Open page
  //await page.goto('https://practicetestautomation.com/practice-test-login/');
  await page.goto('https://practicetestautomation.com/practice-test-login/', {  waitUntil: 'domcontentloaded'})

  //2- Type username incorrectUser into Username field
  await page.getByRole('textbox', { name: 'username' }).fill('student01');
  await expect(page.getByRole('textbox', { name: 'username' })).toBeVisible();

  //3- Type password Password123 into Password field
  await page.getByRole('textbox', { name: 'password' }).fill('Password123');
  await expect(page.getByRole('textbox', { name: 'password' })).toBeVisible();

  //4- Push Submit button
  await page.getByRole('button', { name: 'submit' }).click();
  await page.getByRole('button', { name: 'submit' }).click();

  //5- Verify error message is displayed
  await page.getByText('Your username is invalid!');



});