import { test, expect } from '@playwright/test';

test('Launch application', async ({ page }) => {
await page.goto('http://13.207.145.7:7070/#/login', {waitUntil: 'domcontentloaded',timeout: 60000,});
  await page.getByRole('textbox', { name: 'Enter Email ID' }).fill('rupamde190+DDF@gmail.com');
  await page.getByRole('textbox', { name: 'Enter Password' }).fill('5160574E9');
  await page.getByRole('button', { name: 'Sign In' }).click();
  await page.waitForURL('*/main/*', { timeout: 60000 });

  await page.locator('i').first().click();
await page.getByRole('button', { name: 'General Ledger' }).locator('a').click();
await page.getByRole('link', { name: 'Setup' }).click();
await page.locator('div').filter({ hasText: 'Account Code' }).nth(5).click();
await page.getByText('Create New', { exact: true }).click();
await page.getByRole('combobox', { name: 'Please Select Company' }).click()


})