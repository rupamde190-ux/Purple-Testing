import { test, expect } from '@playwright/test';
import { fileURLToPath } from 'node:url';

test('Launch application', async ({ page }) => {

  test.setTimeout(1200000);

    await page.goto('https://dev.purplrp.com/#/login', {waitUntil: 'domcontentloaded',timeout: 60000,});
  await page.getByRole('textbox', { name: 'Enter Email ID' }).fill('rupamde190+sonu@gmail.com');
  await page.getByRole('textbox', { name: 'Enter Password' }).fill('32AE49BD1');
  await page.getByRole('button', { name: 'Sign In' }).click();
  await page.waitForURL('**/main/**', { timeout: 60000 });

  await page.goto('https://dev.purplrp.com/#/main/general/master/employee/list');
  await page.getByRole('button', { name: ' Create New' }).click();
    await page.waitForLoadState('networkidle');
// await page.getByRole('combobox', { name: 'Please Select Company' }).click();
// await page.getByRole('option', { name: 'Torrent Power Ltd.' }).click();
await page.getByRole('combobox', { name: 'Please Select Salutation' }).click();
    await page.getByRole('option', { name: 'Mr.' }).click();
//---------employee master----------------
// //Employee Photo
// await page.locator('#imageUploadField').setInputFiles('C://Report//Photo.jpg'); await page.waitForTimeout(2000);
// // Employee Signature
// await page.locator('#txtLogo').setInputFiles('C://Report//Signature.png'); await page.waitForTimeout(2000);
  // --------------------------------------------------
  // 2. Employee Basic Information
  // --------------------------------------------------

  // Unique Identification Number
  await page.locator('#txtTaxIdentNumber').fill('G/00455525');

  // First Name
  await page.locator('#textFirstName').fill('Rupam');

  // Last Name
  await page.locator('#textLastName').fill('Chatterjee');


  // --------------------------------------------------
  // 3. Designation
  // --------------------------------------------------

  // Open Designation dropdown
  await page.getByRole('combobox', { name: 'Please Select Designation' }).click();
    await page.locator('#drpDesignation_2').click();
 
  await page.getByRole('combobox', { name: 'Please Select Grade' }).click();
    await page.locator('#drpGrade_1').click();

  // ---Department

  await page.getByRole('combobox', { name: 'Please Select Department' }).click();
    await page.locator('#txtDepartment_0').click();
  // ----- Location
  await page.getByRole('combobox', { name: 'Please Select Location' }).click();
  await page.locator('#txtinputlocation_0').click();

  // ----Payment Term---------------------------------------------
  await page.getByRole('combobox', { name: 'Please Select Payment Term' }).click();
  await page.getByRole('option', { name: '30 Days' }).click();


    // --------------------------------------------------
    // 8. Email
    // --------------------------------------------------
      await page.locator('#txtemail').fill('rupamde190+RC4@gmail.com');
    // --------------------------------------------------
    // // 9. Verify Email
    // // --------------------------------------------------
    await page
      .locator('p-tabpanel:nth-of-type(1) button')
      .getByText('Verify', { exact: true })
      .click();

    // --------------------------------------------------
    // 10. Close Verify Email Dialog
    // --------------------------------------------------

    // Find the dialog by its title; ng-tns-* classes change on every run
    const verifyDialog = page.getByRole('dialog', { name: 'Verify Your Email' });
    await expect(verifyDialog.getByText('Email verified successfully')).toBeVisible({ timeout: 30000 });
    await verifyDialog.getByRole('button').first().click(); // the X close button
    await expect(verifyDialog).toBeHidden();



  // --------------------------------------------------
  // 12. Open Address Tab
  // --------------------------------------------------
  await page.getByRole('tab', { name: ' Address' }).click();
  await page.getByRole('button', { name: ' Add' }).click();
  await page.waitForTimeout(3000);
  // --------------------------------------------------
  // 13. Open Address Form
  // --------------------------------------------------
  // Opens a searchable dropdown, types in ITS OWN filter box, and picks an option.
  // Earlier dropdowns leave their filter boxes in the page, so a plain
  // getByRole('searchbox') matches more than one.
  const searchAndSelect = async (placeholder: string, search: string, option: string) => {
    const combo = page.getByRole('combobox', { name: placeholder });
    await combo.click();
    const listId = await combo.getAttribute('aria-controls');
    const searchbox = listId
      ? page.locator(`input[role="searchbox"][aria-owns="${listId}"]`)
      : page.getByRole('searchbox').last(); // newest panel if the id is missing
    await searchbox.fill(search);
    await page.getByRole('option', { name: option, exact: true }).click();
  };

  await searchAndSelect('Please select a country', 'India', 'India');
  await searchAndSelect('Please select a state', 'West Bengal', 'West Bengal');
  await searchAndSelect('Please select a city', 'kolk', 'Kolkata');


  
  await page.locator('#address1').fill('96/ ROAD viyal');
  await page.locator('#pinzip').fill('1001');
  // Save button of the dialog that contains the address form
  const addressDialog = page.getByRole('dialog').filter({ has: page.locator('#address1') });
  await addressDialog.locator('button.buttonStyleSave').click();
  await expect(addressDialog).toBeHidden(); // let the dialog finish closing

  
  await page.locator('#saveButton').click();



  await page.goto('https://dev.purplrp.com/#/main/general/setup/role/list');
  await page.getByRole('cell', { name: '5', exact: true }).click();
  await page.getByRole('button', { name: 'User Creation' }).click();
  await page.getByRole('button', { name: ' Add' }).click();
  

  await page.getByRole('button', { name: 'Save' }).click();
    

  // ------end--------------
  await page.waitForTimeout(3000);

});
