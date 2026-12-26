

import { test, expect } from '@playwright/test';


test('Make PR', async ({page}) => {
    test.setTimeout(120000);
    await page.goto('https://dev.purplrp.com/#/login');
    await page.getByRole('textbox', { name: 'Enter Email ID' }).first().fill('rupamde190+sonu@gmail.com');
    await page.getByRole('textbox', { name: 'Enter Password' }).first().fill('32AE49BD1');
    await page.getByRole('button', { name: 'Sign In' }).click();
    await page.waitForURL('**/main/**', {timeout: 60000,});
    await page.waitForLoadState('networkidle');
  //pr page
  await page.goto('https://dev.purplrp.com/#/main/procure/transaction/purchases-requisition/list');
  await page.getByText('Create New', { exact: true }).click();

  await page.locator('#PickerPrDate input').click(); 
  await page.locator('.p-datepicker-calendar').getByText('7', { exact: true }).click();

  
    await page.getByRole('combobox', { name: 'Biogas HO_OU' }).click();
    await page.locator('#prBusinessUnit_1').click();
  
  await page.getByPlaceholder('Please Select a Department').click();
  await page.getByRole('option', { name: 'Head Office' }).click();

  await page.getByPlaceholder('Please Select a Location').click();
  await page.getByRole('option', { name: 'Delhi' }).click();
  
  await page.getByPlaceholder('Please Select PR Type').click();
  await page.getByRole('option', { name: 'Internal' }).click();

  // await page.getByPlaceholder('Please Select Project Name').click();
  // await page.getByRole('option', { name: 'IBS Project' }).click();

  await page.getByPlaceholder('Please Select Priority').click();
  await page.getByRole('option', { name: 'Medium' }).click();

  // child part
  await page.getByRole('button', { name: /\+?\s*Add/i }).click();
    await page.getByRole('combobox', { name: 'Please Select Item Code' }).click();
    await page.getByRole('spinbutton', { name: 'Quantity' }).fill('500');
    await page.getByRole('spinbutton', { name: 'Estimated Rate' }).fill('1000');
      await row.locator('p-calendar input').click();
  await page.locator('.p-datepicker-calendar').getByText('29').nth(1).click();
  await page.getByRole('button', { name: /\+?\s*Add/i }).click();
   await page.getByRole('option', { name: 'CON-SNT-N9KC96-Cisco Nexus' }).click();


    await page.getByRole('button', { name: 'Save' }).click();
    await page.waitForLoadState('networkidle');
    await page.locator('p-table tbody tr').first().click();
    await page.getByRole('button', { name: 'Self Approval' }).click();







    
 

})