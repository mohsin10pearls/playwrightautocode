import { test, expect, Page } from '@playwright/test';

test('Test case 2: Negative username test', async ({ page }) => {
  // 1 - Open page
  
  //await page.goto('https://practicetestautomation.com/practice-test-login/', {  waitUntil: 'domcontentloaded'})
  await navigatetologinpage(page);

  //2- Type username incorrectUser into Username field
  // await logincredentials(page, USERNAME, PASSWORD);

  //4- Push Submit button
  await page.getByRole('button', { name: 'submit' }).click();
  await page.getByRole('button', { name: 'submit' }).click();

  //5- Verify error message is displayed
  await page.getByText('Your username is invalid!');

  
  async function navigatetologinpage (page: Page)
  {
    await page.goto('https://practicetestautomation.com/practice-test-login/')

  }

  async function logincredentials (page: Page, Username : string, Password: string ) 
  {
    await page.getByRole('textbox', { name: 'username' }).fill('student01');
    await page.getByRole('textbox', { name: 'password' }).fill('Password123');
    await page.getByRole('button', { name: 'submit' }).click();
  }

});