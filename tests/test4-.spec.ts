
import { test, expect } from '@playwright/test';

test('Launch application', async ({ page }) => {

// //------------------------Application--------------------------------------  
  await page.goto('https://dev.purplrp.com/#/login');
  await page.getByRole('textbox', { name: 'Enter Email ID' }).fill('anurupadasgupta2904+JK-BD@gmail.com')
  await page.getByRole('textbox', { name: 'Enter Password' }).fill('DFA9F75D7')
  await page.getByRole('button', { name: 'Sign In' }).click();
  await page.waitForURL('**/main/**', { timeout: 60000 });

  page.goto('https://dev.purplrp.com/#/main/expense/transaction/trip-management/list');

  await page.getByRole('button', { name: ' Create New' }).click();


await page.getByText('5').first().click();await page.getByText('Currency').click();

await page.getByRole('combobox', { name: 'Return Date' }).click();
await page.getByText('7', { exact: true }).click(); await page.getByText('Currency').click();

await page.getByText('Business Unit Default').click();

  await page.getByRole('combobox', { name: 'Select Allowance Rule' }).click();
  await page.getByRole('option', { name: 'Rule Name: Policy for Sales' }).click();

;
await page.getByRole('textbox', { name: 'Purpose' }).click();
await page.getByRole('textbox', { name: 'Purpose' }).fill('Going for a office trip');

await page.locator('div').filter({ hasText: /^Add$/ }).nth(2).click();
await page.getByRole('combobox', { name: 'Please Select City' }).click();
await page.getByRole('option', { name: 'Dhaka,Bangladesh' }).click();
await page.locator('#hotel0').getByRole('button', { name: 'dropdown trigger' }).click();
await page.getByRole('option', { name: 'Hotel' }).click();

await page.getByRole('textbox', { name: 'Name' }).fill('Hotel Dhaka');
await page.getByRole('combobox', { name: 'Check In Date & Time' }).click();

await page.getByText('5').first().click();
await page.locator('.drag-up-down-icon').click();

await page.getByRole('combobox', { name: 'Check Out Date & Time' }).click();
await page.getByText('6', { exact: true }).click();
await page.getByRole('img', { name: 'Filter' }).nth(2).click();

await page.getByRole('spinbutton', { name: 'Total Amount' }).fill('10000');

await page.getByRole('tab', { name: 'Filter Transports' }).click();
await page.locator('div').filter({ hasText: /^Add$/ }).nth(5).click();

await page.getByRole('combobox', { name: 'Please Select Mode of' }).click();
await page.getByRole('option', { name: 'Flight' }).click();

await page.getByRole('option', { name: 'Flight' }).click();
await page.getByRole('combobox', { name: 'Please Select To City' }).click();
await page.getByText('Barisal,Bangladesh').click();
await page.getByRole('combobox', { name: 'Dhaka,Bangladesh' }).click();
await page.locator('body').click();
await page.getByText('5').first().click();await page.locator('div').filter({ hasText: /^OverviewSaveCancel$/ }).nth(4).click();

await page.getByRole('combobox', { name: 'Arrival Date & Time' }).click();
await page.getByText('5').first().click();await page.locator('div').filter({ hasText: /^OverviewSaveCancel$/ }).nth(4).click();

await page.getByRole('textbox', { name: 'Description' }).click();
await page.getByRole('spinbutton', { name: 'Total Amount' }).fill('7500');
await page.getByRole('button', { name: 'Save' }).click();
}); 
    



