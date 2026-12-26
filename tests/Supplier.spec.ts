
import { test, expect } from '@playwright/test';

test('Launch application', async ({ page }) => {
test.setTimeout(1200000);
        await page.goto('https://dev.purplrp.com/#/login');
        await page.getByRole('textbox', { name: 'Enter Email ID' }).first().fill('rupamde190+OPEN@gmail.com');
        await page.getByRole('textbox', { name: 'Enter Password' }).first().fill('A0F909F07');
        await page.getByRole('button', { name: 'Sign In' }).click();
        await page.waitForURL('**/main/**', { timeout: 60000 });
        // Wait for the app's side menu instead of 'networkidle': this app keeps
        // making background requests, so 'networkidle' may never happen.
        await expect(page.getByRole('button', { name: 'Dashboard' })).toBeVisible({ timeout: 60000 });

  await page.goto('https://dev.purplrp.com/#/main/isupplier/master/oracle-supplier/list')

    // Wait until the list page has drawn its Create New button, then click it
    const createNew = page.getByRole('button', { name: /Create New/ });
    await expect(createNew).toBeVisible({ timeout: 60000 });
    await createNew.click();

    // Wait for the create form before filling it
    await expect(page.getByRole('textbox', { name: 'Supplier Name *' })).toBeVisible({ timeout: 60000 });
      await page.getByRole('combobox', { name: 'Please Select Registration' }).click();
      await page.getByRole('option', { name: 'Registered', exact: true }).click();
        await page.getByRole('textbox', { name: 'GSTIN' }).fill('19AJYPB3810E1Z8');
        await page.getByRole('columnheader', { name: 'GSTIN' }).click();
    //   await page.getByRole('combobox', { name: 'Please Select Project' }).click();
    // await page.locator('div').filter({ hasText: 'ABC-PROJ-001' }).click();
        await page.getByRole('combobox', { name: 'Please Select Payment Method' }).click();
    await page.getByRole('option', { name: 'UPI' }).click();

    await page.locator('#editsupplierAddress0').click();
    await page.getByRole('combobox', { name: 'Please select a state' }).click();
    await page.getByRole('searchbox').fill('sha');
    await page.getByRole('option', { name: 'Shariatpur' }).click();
    await page.getByRole('combobox', { name: 'Please select a city' }).click();
    await page.getByRole('option', { name: 'Palang' }).click();
    await page.getByRole('textbox', { name: 'Address 1', exact: true }).fill('32/12 Vodal road');
    await page.getByRole('textbox', { name: 'Pin / Zip' }).fill('12012');
    await page.getByRole('dialog').getByRole('button', { name: 'Save' }).click();
    
    await page.getByRole('combobox', { name: 'Please Select Registration' }).click();
    await page.locator('div').filter({ hasText: 'RegisteredUnregisteredOverseas' }).nth(3).click();
    await page.getByRole('tab', { name: ' Contact Details' }).click();
    await page.getByRole('button', { name: ' Add' }).click();
    await page.getByRole('combobox', { name: 'Please Select Contact Title' }).click();
    await page.getByRole('option', { name: 'Mr.' }).click() ;
    await page.getByRole('textbox', { name: 'First Name' }).fill('Anirban');
    await page.getByRole('textbox', { name: 'Last Name' }).fill('Chatterjee');
      await page.getByRole('textbox', { name: 'Contact Number' }).fill('698565625');
    await page.getByRole('textbox', { name: 'Email' }).fill('rupamde190+te@gmail.com');

  await page.getByRole('tab', { name: ' Manage Operating Units' }).click();
  await page.locator('#operatingUnitId0').click();
  // await page.getByRole('combobox', { name: 'Kolkata' }).first().click();
  // await page.getByRole('option', { name: 'Head Office' }).click();
  
  await page.getByRole('tab', { name: ' Bank Details' }).click();
      await page.getByRole('button', { name: ' Add' }).click();

      await page.getByRole('combobox', { name: 'Please Select Bank' }).click();
      await page.getByRole('option', { name: 'State Bank of India' }).click();
      await page.getByRole('textbox', { name: 'Branch Code' }).fill('021336')
      await page.getByRole('combobox', { name: 'Please Select Account Type' }).click();
      await page.getByRole('option', { name: 'Savings' }).click();
      await page.getByRole('spinbutton', { name: 'Account Number' }).click();
      await page.getByRole('spinbutton', { name: 'Account Number' }).fill('0021358556789');
  await page.getByRole('textbox', { name: 'IFSC' }).fill('SBIN0015280');
  await page.getByRole('cell').nth(1).dblclick();
  await page.getByRole('textbox', { name: 'BIC/SWIFT' }).fill('532156');

    await page.getByRole('tab', { name: ' Localization' }).click();
  await page.getByRole('textbox', { name: 'Certificate No' }).first().fill('TDS-2023-24');
  
  await page.getByRole('tab', { name: ' Item Variant' }).click();
  await page.getByRole('button', { name: ' Add' }).click();
  await page.getByRole('combobox', { name: 'Please Select Item Category' }).click();
  await page.getByRole('option', { name: 'MECH' }).click();
      await page.locator('.pi.pi-eye').first().click();
      await page.locator('#addproductspecification').getByRole('button', { name: ' Add' }).click();
      await page.getByRole('textbox', { name: 'Specification Name' }).click();
      await page.getByRole('textbox', { name: 'Specification Name' }).fill('TMT');
      await page.locator('#saveProductSpecification').click();
  await page.getByRole('button', { name: 'Save' }).click();


  
  
})