import { test, expect } from '@playwright/test';

  test('Test case 3: Negative password test', async ({ page }) => {
  // STR: 1 - Open page https://practicetestautomation.com/practice-test-login
  await page.goto('https://practicetestautomation.com/practice-test-login/', {  waitUntil: 'domcontentloaded'})


  //STR: 2- Type username student into Username field
  await page.getByRole('textbox', { name: 'username' }).fill('student');
  await expect(page.getByRole('textbox', { name: 'username' })).toBeVisible();


  //STR: 3- Type password Password123 into Password field  
  await page.getByRole('textbox', { name: 'password' }).fill('Password1321');
  await expect(page.getByRole('textbox', { name: 'password' })).toBeVisible();

  
  //STR: 4- Push Submit button
  await page.getByRole('button', { name: 'submit' }).click();
  await expect(page.getByRole('button', { name: 'submit' })).toBeEnabled();


  //STR: 5 - Verify error message is displayed
  await expect(page.locator('#error')).toBeVisible();


  //STR: 6 - Verify error message text
  await expect(page.locator('#error')).toHaveText('Your password is invalid!');

});