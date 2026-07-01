import { test, expect } from '@playwright/test';

test('Verify user can open Playwright website', async ({ page }) => {

  // Navigate to website
  await page.goto('https://practicetestautomation.com/practice-test-login/');
  
  await page.getByRole('textbox', {name: 'username'}).fill('student');
  
  await expect(page.getByRole('textbox', {name: 'username'})).toBeVisible();
  await page.getByRole('textbox', {name: 'password'}).fill('Password123');
  
  await expect(page.getByRole('textbox', {name: 'password'})).toBeVisible();
  
  await expect(page.getByRole('button', {name: 'submit'})).toBeEnabled(); 
 
});