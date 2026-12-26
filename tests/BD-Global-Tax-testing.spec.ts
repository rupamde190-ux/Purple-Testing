
import { test, expect } from '@playwright/test';

test('Launch application', async ({ page }) => {
test.setTimeout(120000);
// //------------------------Application--------------------------------------  
  await page.goto('http://13.207.145.7:7070/#/login', {waitUntil: 'domcontentloaded',timeout: 60000,});
  await page.getByRole('textbox', { name: 'Enter Email ID' }).fill('rupamde190+DDF@gmail.com');
  await page.getByRole('textbox', { name: 'Enter Password' }).fill('5160574E9');
  await page.getByRole('button', { name: 'Sign In' }).click();
  await page.waitForURL('**/main/**', { timeout: 60000 });

  await page.goto('http://13.207.145.7:7070/#/main/tax/setup/global-tax-settings');
  await page.getByRole('button', { name: ' Add' }).click();
  await page.getByRole('combobox', { name: 'Please Select Country' }).click();
  await page.getByRole('searchbox').fill('bang');
  await page.locator('div').filter({ hasText: /^Bangladesh$/ }).nth(4).click();
  
    await page.getByRole('textbox', { name: 'Tax Identifier 1' }).fill('Supplementary Duty');
  
  
})