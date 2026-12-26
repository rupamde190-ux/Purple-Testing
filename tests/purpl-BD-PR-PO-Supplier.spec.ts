
import { test, expect } from '@playwright/test';
import { createPublicKey } from 'node:crypto';

test('pr + auto-create + po + grn + AP + MP', async ({ page }) => {
  test.setTimeout(180000);
await page.goto('https://dev.purplrp.com/#/login');
    await page.getByRole('textbox', { name: 'Enter Email ID' }).first().fill('rupamde190+OPEN@gmail.com');
    await page.getByRole('textbox', { name: 'Enter Password' }).first().fill('A0F909F07');
    await page.getByRole('button', { name: 'Sign In' }).click();
    await page.waitForURL('**/main/**', {timeout: 60000,});
    await page.waitForLoadState('networkidle');
  //pr page
  await page.goto('https://dev.purplrp.com/#/main/procure/transaction/purchases-requisition/list');
  await page.getByText('Create New', { exact: true }).click();

  await page.locator('#PickerPrDate input').click(); 
  await page.locator('.p-datepicker-calendar').getByRole('gridcell', { name: '25' }).click();
    await page.getByRole('combobox', { name: 'Please Select Business Unit' }).click();
      await page.getByRole('option', { name: 'IAVL BioGas OU' }).click();

  await page.getByPlaceholder('Please Select a Department').click();
  await page.getByRole('option', { name: 'Head Office' }).click();

  await page.getByPlaceholder('Please Select a Location').click();
  await page.getByRole('option', { name: 'Mumbai' }).click();

  await page.getByPlaceholder('Please Select PR Type').click();
  await page.getByRole('option', { name: 'Internal' }).click();

  // await page.getByPlaceholder('Please Select Project Name').click();
  // await page.getByRole('option', { name: 'IBS Project' }).click();

  await page.getByPlaceholder('Please Select Priority').click();
  await page.getByRole('option', { name: 'Medium' }).click();

  // child part
  // To add more rows, just add another line to this list
  // quantity, rate, day = PR page | subInventory, receiveQty = GRN page
  const items = [
    { name: 'CON-SNT-N9KC96-Cisco Nexus', quantity: '500', rate: '5', day: '29', subInventory: 'Raw Materials', receiveQty: '500' },
    { name: 'CON-SNT-N9KC931-Nexus 9300', quantity: '500', rate: '5', day: '29', subInventory: 'Raw Materials', receiveQty: '500' },
  ];

  // Only item rows contain a dropdown (this skips calendar rows)
  const itemRows = page.locator('p-table tbody tr:has(p-dropdown)');

  for (const [i, item] of items.entries()) {
    await page.getByRole('button', { name: /\+?\s*Add/i }).click();

    // nth(i) = the row just added: 0 is the first row, 1 the second...
    const row = itemRows.nth(i);
    await expect(row).toBeVisible({ timeout: 15000 });

    await row.locator('p-dropdown').first().click();
    await page.getByRole('option', { name: item.name }).click();

    await row.locator('input[placeholder="Quantity"]').fill(item.quantity);
    await row.locator('input[placeholder="Estimated Rate"]').fill(item.rate);

    // Required By Date
    await row.locator('p-calendar input').click();
    await page.locator('.p-datepicker-calendar td:not(.p-datepicker-other-month)').getByText(item.day, { exact: true }).click();
    // Wait for the calendar to close before adding the next row
    await expect(page.locator('.p-datepicker-calendar')).toBeHidden();
  }


  await page.getByRole('button', { name: 'Save' }).click();
  await page.waitForLoadState('networkidle');
  await page.locator('p-table tbody tr').first().click();
  await page.getByRole('button', { name: 'Self Approval' }).click();

  await page.waitForLoadState('networkidle');
  // auto create rfq-po
  await page.goto('https://dev.purplrp.com/#/main/procure/transaction/create-rfq-po/list');
  
  // ✅ wait for table to load before interacting
  await page.locator('#checkactivepo0 > .p-inputswitch > .p-inputswitch-slider').click();
  await page.locator('input#transactionalDate0, #transactionalDate0 input').first().click();
  await page.locator('.p-datepicker-calendar td:not(.p-datepicker-other-month)').getByText('26', { exact: true }).click();
  await page.locator('#supplier0').click();
  await page.getByRole('option', { name: 'Hindustan Copper LTD' }).click();

 
    await page.getByRole('button', { name: 'Create PO' }).click();
  // po page
  await page.goto('https://dev.purplrp.com/#/main/procure/transaction/purchase-order/list');

  // PO list
      await page.getByRole('cell', { name: '1', exact: true }).click();
     await page.getByRole('button', { name: 'Self Approval' }).click();
        

 
  // Click Goods Received Notes button
  const grnBtn = page.getByRole('button', { name: 'Goods Received Notes' });
  await expect(grnBtn).toBeVisible({ timeout: 15000 });
  await grnBtn.click();

  // ✅ wait for the date picker dialog to appear
  await expect(page.locator('.p-datepicker-calendar')).toBeVisible({ timeout: 10000 });

  // ✅ select date
  await page.locator('.p-datepicker-calendar').getByRole('gridcell', { name: '27' }).click();

  // ✅ click Ok button in the dialog
  const okBtn = page.getByRole('button', { name: 'Ok' });
  await expect(okBtn).toBeVisible({ timeout: 10000 });
  await okBtn.click();

  await page.waitForLoadState('networkidle');

  await page.getByPlaceholder('Vehicle Number').fill('WB 1234');
  await page.getByPlaceholder('E-way Bill Number').fill('5678');
  await page.getByPlaceholder('Please Select Mode Of Transport').click();
  await page.getByRole('option', { name: 'Road' }).click();

  // GRN lines: one row for each entry in the items list above
  const grnRows = page.locator('p-table tbody tr').filter({ has: page.getByPlaceholder('Receive QTY') });
  await expect(grnRows).toHaveCount(items.length, { timeout: 15000 });

  // Step 1: select all lines (turn on the switch in every row)
  for (let i = 0; i < items.length; i++) {
    await grnRows.nth(i).locator('.p-inputswitch-slider').first().click();
  }

  // Step 2: fill each line with its own sub-inventory and quantity
  for (const [i, item] of items.entries()) {
    const lineRow = grnRows.nth(i);

    await lineRow.getByPlaceholder('Select Sub-Inventory').click();
    const subInventory = page.getByRole('option', { name: item.subInventory });
    await expect(subInventory).toBeVisible({ timeout: 10000 });
    await subInventory.click();
    // Wait for the dropdown to close before moving to the next row
    await expect(subInventory).toBeHidden();

    await lineRow.locator('input[placeholder="Receive QTY"]').fill(item.receiveQty);
  }
      await page.getByRole('button', { name: 'Submit' }).click();



    await page.goto('https://dev.purplrp.com/#/main/finance/payable/ap-invoice/list');
  await page.getByText('Create New', { exact: true }).click();

  // Open Invoice Upload dialog
  await page.getByRole('button', { name: 'Upload' }).first().click();

  const uploadDialog = page.getByRole('dialog').filter({ hasText: 'Invoice Upload' });
  await expect(uploadDialog).toBeVisible();

  // Business Unit
  await uploadDialog.getByRole('combobox').click();
  await page.getByRole('option', { name: 'IAVL BioGas OU' }).click();
  
  // Upload file
  const fileChooserPromise = page.waitForEvent('filechooser');
  await uploadDialog.getByRole('button', { name: 'Upload' }).click();
  
  const fileChooser = await fileChooserPromise;
  await fileChooser.setFiles('C:/Work/error ss/Work/Supplier attactment/DTG Ltd.pdf');
  
  // Wait until dialog closes
  await expect(uploadDialog).toBeHidden({ timeout: 30000 });
  
  // Select first row from In Process table
    const secondRow = page.locator('p-table tbody tr').nth(0); //kon file tha select korbi sei no row ta nth er bhetore dibi, 0 theke row no ta start hoe
  await expect(secondRow).toBeVisible({ timeout: 15000 });
  await secondRow.locator('p-inputSwitch .p-inputswitch').click();

  await page.getByPlaceholder('Please Select PO Number').click();
  await page.getByRole('option', { name: 'PO/10150/26-' }).click();
    await page.getByRole('textbox', { name: 'Invoice Number' }).fill('125333')

  // Select the GRN on every invoice line
  // A line leaves this list once its GRN is selected, so .first() is always the next empty line
  const emptyGrn = page.getByRole('combobox', { name: 'Please Select GRN Number' });
  const grnOptions = page.getByRole('option', { name: /GRN\// });
  await expect(emptyGrn.first()).toBeVisible({ timeout: 15000 });

  for (let left = await emptyGrn.count(); left > 0; left--) {
    await emptyGrn.first().click();
    await grnOptions.first().click();
    // Wait until the line is filled and the list has closed
    await expect(emptyGrn).toHaveCount(left - 1);
    await expect(grnOptions).toHaveCount(0);
  }

  await page.getByRole('button', { name: 'Match' }).click();
  const dialog = page.getByRole('dialog').filter({ hasText: 'Match' });
  await expect(dialog).toBeVisible();
  await dialog.getByRole('button', { name: 'Confirm' }).click();
  await expect(dialog).toBeHidden();

  await page.getByRole('button', { name: 'Save' }).click();
  await page.getByRole('button', { name: 'Self Approval' }).click();
  

  // ---------------------------------------------------
// MAKE PAYMENT
// ---------------------------------------------------
await page.getByRole('button', { name: 'Make Payment' }).click();
await page.getByRole('combobox', { name: 'Please select Payment Mode' }).click();
      await page.getByRole('option', { name: 'Net Banking' }).click();
await page.getByRole('combobox', { name: 'Please select Bank Account' }).click();
  await page.getByRole('option', { name: 'SBOI-CUR6475' }).click();
  await page.getByRole('textbox', { name: 'Bank Reference Number' }).fill('523665236');
  await page.locator('#txtamount').nth(2).fill('5900')
  await page.getByRole('button', { name: 'Save' }).click();
  await page.getByRole('button', { name: '✖' }).click();
  await page.getByRole('button', { name: 'Self Approval' }).click();






});

// import { test, expect } from '@playwright/test';

// test('Create PR', async ({ page }) => {
//   await page.goto('https://dev.purplrp.com/#/login');
//   await page.locator('#email').fill('rupamde190+CMF-new@gmail.com');
//   await page.locator('#password').fill('45301adb');
//   await page.getByRole('button', { name: 'Sign In' }).click();
//   await page.waitForURL('**/main/**', { timeout: 60000 });
//   // await page.goto('https://dev.purplrp.com/#/main/procure/transaction/purchases-requisition/list');
//   // await page.getByText('Create New', { exact: true }).click();

//   // await page.locator('#PickerPrDate input').click(); 
//   // await page.locator('.p-datepicker-calendar').getByRole('gridcell', { name: '18' }).click();

//   // await page.getByPlaceholder('Please Select a Department').click();
//   // await page.getByRole('option', { name: 'Head Office' }).click();

//   // await page.getByPlaceholder('Please Select a Location').click();
//   // await page.getByRole('option', { name: 'Kolkata' }).click();

//   // await page.getByPlaceholder('Please Select PR Type').click();
//   // await page.getByRole('option', { name: 'External' }).click();

//   // await page.getByPlaceholder('Please Select Project Name').click();
//   // await page.getByRole('option', { name: 'IBS Project' }).click();

//   // await page.getByPlaceholder('Please Select Priority').click();
//   // await page.getByRole('option', { name: 'Medium' }).click();

//   // // child part
//   // await page.getByRole('button', { name: /\+?\s*Add/i }).click();
  
//   // const row = page.locator('#pn_id_116-table tbody tr').first();

//   // await row.locator('p-dropdown').click();
//   // await page.getByRole('option', { name: 'GT-002-Rice'}).click();

//   // await row.locator('input[placeholder="Quantity"]').fill('500');

//   // await row.locator('input[placeholder="Estimated Rate"]').fill('5');

//   // await row.getByRole('combobox', { name: /Required By Date/i }).click();
//   // await page.locator('[data-date="2026-9-30"]').click();

//   // await page.getByRole('button', { name: 'Save' }).click();

//   // // Sign Out
//   // await page.waitForLoadState('networkidle');

//   // const avatar = page.locator('.TopbarChip img');
//   // await expect(avatar).toBeVisible({ timeout: 60000 });
//   // await avatar.click();

//   // await expect(page.locator('.profile-menu-container')).toBeVisible();
//   // await page.locator('.profile-menu-item.sign-out').click();

//   // // Login page should appear
//   // await expect(page.locator('#email')).toBeVisible({ timeout: 60000 });