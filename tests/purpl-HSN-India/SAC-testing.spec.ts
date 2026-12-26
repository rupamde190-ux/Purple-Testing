
import { test, expect } from '@playwright/test';

test('Launch application', async ({ page }) => {
test.setTimeout(120000);
// //------------------------Application--------------------------------------  
  await page.goto('http://13.207.145.7:7070/#/login', {waitUntil: 'domcontentloaded',timeout: 60000,});
  await page.getByRole('textbox', { name: 'Enter Email ID' }).fill('rupamde190+DDF@gmail.com');
  await page.getByRole('textbox', { name: 'Enter Password' }).fill('5160574E9');
  await page.getByRole('button', { name: 'Sign In' }).click();
  await page.waitForURL('**/main/**', { timeout: 60000 });

  await page.goto('http://13.207.145.7:7070/#/main/tax/setup/hsn-sac-master/list');

  await page.getByText('Create New', { exact: true }).click();

  await page.getByRole('textbox', { name: 'HSN/SAC Code*' }).fill('99543152');
  await page.getByRole('combobox', { name: 'Please Select Country' }).click();
  await page.locator('div').filter({ hasText: /^Bangladesh$/ }).nth(3).click();
  await page.getByRole('textbox', { name: 'Description *' }).fill('Computer Accessories');
  await page.getByRole('combobox', { name: 'Please Select Classification' }).click();
  await page.locator('div').filter({ hasText: /^HSNSAC$/ }).nth(3).click();
  await page.getByRole('combobox', { name: 'Please select active date' }).click();
  await page.getByRole('button', { name: 'Choose Month' }).click();
  await page.getByText('Apr').click();
  await page.getByText('1').nth(1).click();
  await page.getByRole('button', { name: 'Save' }).click();

  
  await page.getByText('Create New', { exact: true }).click();
  await page.getByRole('textbox', { name: 'HSN/SAC Code*' }).fill('84713014');
  await page.getByRole('combobox', { name: 'Please Select Country' }).click();
  await page.locator('div').filter({ hasText: /^Bangladesh$/ }).nth(3).click();
  await page.getByRole('textbox', { name: 'Description *' }).fill('Hardware Items');
  await page.getByRole('combobox', { name: 'Please Select Classification' }).click();
  await page.locator('div').filter({ hasText: /^HSNSAC$/ }).nth(3).click();
  await page.getByRole('combobox', { name: 'Please select active date' }).click();
  await page.getByRole('button', { name: 'Choose Month' }).click();
  await page.getByText('Apr').click();
  await page.getByText('1').nth(1).click();
  await page.getByRole('button', { name: 'Save' }).click();
  

})