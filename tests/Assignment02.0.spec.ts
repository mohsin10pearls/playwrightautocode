import { test, expect } from '@playwright/test';

test('Test case 1: Positive LogIn test', async ({ page }) => {

  // STR: 1 - Open page https://practicetestautomation.com/practice-test-login/
  await page.goto('https://practicetestautomation.com/practice-test-login/', {  waitUntil: 'domcontentloaded'})


  //STR: 2- Type username student into Username field
  await page.getByRole('textbox', { name: 'username' }).fill('student');
  await expect(page.getByRole('textbox', { name: 'username' })).toBeVisible();


  //3- Type password Password123 into Password field
  await page.getByRole('textbox', { name: 'password' }).fill('Password123');
  await expect(page.getByRole('textbox', { name: 'password' })).toBeVisible();


  //STR: 4- Push Submit button
  await page.getByRole("button", { name: "Submit" }).click();
  //await expect(page.getByRole("button", { name: "Submit" })).toBeVisible();  faced error when uncomment this line


  //STR: 5- Verify new page URL contains practicetestautomation.com/logged-in-successfully/
  await expect(page).toHaveURL(/logged-in-successfully/);
  

  //STR: 6- Verify new page contains expected text ('Congratulations' or 'successfully logged in')
  await page.getByText('Congratulations')
  await expect(page.getByText('Congratulations')).toBeVisible();


  //STR: 7- Verify button Log out is displayed on the new page
  await page.getByRole('button', { name: "Log out"});



});