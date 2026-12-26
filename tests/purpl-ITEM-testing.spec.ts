
import { test, expect } from '@playwright/test';

test('Launch application', async ({ page }) => {
test.setTimeout(120000);
// //------------------------Application--------------------------------------  
  await page.goto('http://13.207.145.7:7070/#/login', {waitUntil: 'domcontentloaded',timeout: 60000,});
  await page.getByRole('textbox', { name: 'Enter Email ID' }).fill('rupamde190+OPEN@gmail.com');
  await page.getByRole('textbox', { name: 'Enter Password' }).fill('A0F909F07');
  await page.getByRole('button', { name: 'Sign In' }).click();
  await page.waitForURL('**/main/**', { timeout: 60000 });

  
    await page.getByRole('button', { name: ' Create New' }).click();
     await page.getByRole('textbox', { name: 'Role Name' }).fill('SUPPLIER_1');
     await page.getByText('Please Select Business Unit').click();
    await page.getByRole('option', { name: 'Default Business Unit' }).click();
    await page.locator('div').filter({ hasText: /^Please Select Department$/ }).nth(1).click();
    await page.getByRole('option', { name: 'All' }).click();
    await page.locator('.p-inputswitch-slider').first().click();
    await page.locator('#accessRolePermission4').getByText('Procure').click();
    await page.locator('#selfSwitch > .p-inputswitch > .p-inputswitch-slider').click();
    await page.locator('#accessRolePermission4').getByText('Procure').click();
    await page.getByRole('strong').filter({ hasText: 'Transaction' }).click();
    await page.locator('#createSwitch2 > .p-inputswitch > .p-inputswitch-slider').click();
    await page.locator('#viewSwitch5 > .p-inputswitch > .p-inputswitch-slider').click();
    await page.locator('#accessRolePermission5').getByText('Finance').click();
    await page.locator('#createSwitch0 > .p-inputswitch > .p-inputswitch-slider').click();
    await page.locator('#viewSwitch3 > .p-inputswitch > .p-inputswitch-slider').click();
    await page.getByRole('button', { name: 'Save' }).click();









    // await page.goto('http://13.207.145.7:7070/#/main/inventory/master/item-category/list');

  //   await page.getByRole('button', { name: ' Add' }).click();
  //   await page.getByRole('combobox', { name: 'Please Select Item Type' }).click();
  //     await page.getByRole('option', { name: 'Product' }).click();
  //   await page.getByRole('textbox', { name: 'Category Name' }).fill('MECH');
  //   await page.getByRole('row', { name: 'dropdown trigger MECH  Filter' }).click();
  //     await page.getByRole('dialog').getByRole('button', { name: ' Add' }).click();
  //   await page.getByRole('textbox', { name: 'Sub Category' }).fill('NORM');
  //     await page.getByRole('dialog').getByRole('button').filter({ hasText: /^$/ }).click();
  //     await page.locator('.p-inputswitch-slider').first().click();
  //   await page.locator('td:nth-child(6) > .p-element.tax-inclusive-checkbox > .p-inputswitch > .p-inputswitch-slider').click();
  //   await page.getByRole('button', { name: ' Add' }).click();
  //    await page.getByRole('button', { name: ' Add' }).click();
  //   await page.getByRole('combobox', { name: 'Please Select Item Type' }).click();
  //     await page.getByRole('option', { name: 'Product' }).click();
  //   await page.getByRole('textbox', { name: 'Category Name' }).fill('MECH');
  //   await page.getByRole('row', { name: 'dropdown trigger MECH  Filter' }).click();
  //     await page.getByRole('dialog').getByRole('button', { name: ' Add' }).click();
  //   await page.getByRole('textbox', { name: 'Sub Category' }).fill('CIVL');
  //     await page.getByRole('dialog').getByRole('button').filter({ hasText: /^$/ }).click();
  //     await page.locator('.p-inputswitch-slider').first().click();
  //   await page.locator('td:nth-child(6) > .p-element.tax-inclusive-checkbox > .p-inputswitch > .p-inputswitch-slider').click();
   
// await page.getByRole('button', { name: 'Save' }).click();
    await page.goto('http://13.207.145.7:7070/#/main/inventory/master/item-master/list');

    await page.getByRole('button', { name: ' Create New' }).click();
    await page.getByRole('textbox', { name: 'Item Code*' }).fill('120520');
    await page.getByRole('combobox', { name: 'Please Select Item Category' }).first().click();
    await page.getByRole('option', { name: 'Hardware' }).click();
    await page.getByRole('combobox', { name: 'Please Select User Item Type' }).click();
    await page.getByRole('option', { name: 'Purchased Item' }).click()
    await page.getByRole('textbox', { name: 'Description' }).fill('Acer 023')

    await page.getByRole('option', { name: 'Laptop' }).click();
    await page.getByRole('combobox', { name: 'Please Select Primary UOM' }).click();
    await page.getByRole('option', { name: 'Each' }).click();
    await page.getByRole('combobox', { name: 'Select RFQ Required' }).click();
    await page.getByRole('option', { name: 'No' }).click();
    await page.getByRole('combobox', { name: 'Select Receipt Required' }).click();
    await page.locator('div').filter({ hasText: /^YesNo$/ }).nth(3).click();
    await page.getByRole('combobox', { name: 'Select Receipt Routing' }).click();
    await page.locator('div').filter({ hasText: /^YesNo$/ }).nth(3).click();
    await page.locator('#pn_id_500-titlebar div').filter({ hasText: /^Inventory$/ }).click();
    await page.getByRole('combobox', { name: 'Select Inventory' }).click();
    await page.getByRole('option', { name: 'No' }).click();
    await page.getByRole('combobox', { name: 'Select Stockable' }).click();
    await page.getByRole('option', { name: 'No' }).click();
    await page.locator('#pn_id_531').getByRole('combobox', { name: 'Select Lot Control' }).click();
    await page.getByRole('option', { name: 'No' }).click();
    await page.locator('#pn_id_533').getByRole('combobox', { name: 'Select Lot Control' }).click();
    await page.getByRole('tab', { name: ' Accounting & Costing' }).click();
    await page.getByRole('combobox', { name: 'Please Select COGS Account' }).click();
    await page.getByText('-Default Employee Expense').click();
    await page.getByRole('combobox', { name: 'Please Select Sales Account' }).click();
    await page.getByRole('combobox', { name: 'Please Select Sales Account' }).click();
    await page.locator('div').filter({ hasText: /^Sales-Sales Account30001-Income Account$/ }).nth(3).click();
    await page.getByRole('combobox', { name: 'Please Select Expenses Account' }).click();
    await page.locator('div').filter({ hasText: /^40001-Default Employee Expense$/ }).nth(4).click();
    await page.getByRole('tab', { name: ' Organization Associations' }).click();
    await page.locator('.field-checkbox > .p-element.ng-untouched > .p-checkbox > .p-checkbox-box').first().click();
    await page.getByRole('button', { name: 'Save' }).click();


})