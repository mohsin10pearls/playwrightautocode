import { test, expect } from '@playwright/test';

test.describe('Login Tests', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('https://jpetstore.aspectran.com/account/signonForm');
  });

   // ✅ Test 1: Successful login
   test('should login with valid credentials', async ({ page }) => {
      await page.goto('https://jpetstore.aspectran.com/');
  await page.getByRole('link', { name: 'Sign In' }).click();
  await page.getByLabel('j2ee');
  await page.locator('input[name="password"]').click();
  await page.getByRole('button', { name: 'Login' }).click();

  
  //  await page.getByLabel('Username').fill('j2ee');
   // await page.getByLabel('Password').fill('j2ee');
    //await page.getByRole('button', { name: 'Login' }).click();

    // Assert redirect to JPetStore Demo
     
    });

  });