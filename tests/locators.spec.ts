import { test, expect } from '@playwright/test';

test('Verify user can open Playwright website', async ({ page }) => {

  // Navigate to website
  await page.goto('https://practicetestautomation.com/practice-test-login/');

  await page.getByRole('textbox', {name: 'username'}).fill('student');
 
  await page.getByRole('button', {name: 'submit'}).click(); // prefered for buttons, inputable field, links
 
});