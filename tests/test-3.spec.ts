const testData = {
  rfqTitle: 'Auto Test',
  lastDateOfSubmission: '09/11/2026 : 14:30',
  technicalBidOpenDate: '10/11/2026 : 10:00',
  financialBidOpenDate: '07/11/2026 : 16:45',
  bidDecrementValue: '5000',
};

import { test, expect } from '@playwright/test';

test('Launch application', async ({ page }) => {

// //------------------------Application--------------------------------------  
  await page.goto('https://dev.purplrp.com/#/login');
  await page.getByRole('textbox', { name: 'Enter Email ID' }).fill('rupamde190+TR@gmail.com')
  await page.getByRole('textbox', { name: 'Enter Password' }).fill('0295B6F0D')
  await page.getByRole('button', { name: 'Sign In' }).click();
  await page.waitForURL('**/main/**', { timeout: 60000 });


    await page.goto('https://dev.purplrp.com/#/main/tender-management/transaction/tender/list');

    // Reusable helper for every PrimeNG dropdown (LOV)
// async function selectLov(page: Page, dropdown: Locator, optionId: string) {
//   await expect(page.locator('.progress-spinner')).toHaveCount(0, { timeout: 15000 });
//   await expect(dropdown).toBeEnabled({ timeout: 15000 });
//   await dropdown.click();

//   const option = page.locator(`${optionId}:visible`);
//   await option.waitFor({ state: 'visible' });
//   await option.click();
// }
  await page.getByText('Create RFQ', { exact: true }).click();
// await page.getByRole('cell', { name: '2', exact: true }).click();
// await page.getByRole('button', { name: 'Edit' }).click();

// // RFQ Title
// await page.locator('input[placeholder="RFQ Title"]').fill('Auto Test');

// // RFQ No. of Parts
// await selectLov(page,page.getByRole('combobox', { name: 'Please Select Qualifier Type' }),
//   '#technicalQualifier_0'
// );

// // Bid To RA
// await page.locator('p-inputswitch, p-toggleswitch').click();

// // RA Qualification Rule
// await selectLov(
//   page,
//   page.getByRole('combobox', { name: 'Please Select', exact: true }).first(),
//   '#technicalQualifier_0'
// );

// // Bid Decrement Type
// await selectLov(
//   page,
//   page.getByRole('combobox', { name: 'Please Select', exact: true }).first(),
//   '#bidDecrementRulesType_0'
// );
// await page.getByRole('spinbutton', { name: 'Please Enter' }).fill('5000');

// // Ranking Visibility
// await selectLov(
//   page,
//   page.getByRole('combobox', { name: 'Please Select Supplier' }),
//   '#raRankingVisibility_0')})
    // await page.getByRole('option', {  name: 'IBS Project',}).click();
    // await page.getByPlaceholder('Please Select PR Number').click();
    // await page.getByRole('option', {  name: 'PR/10236/25-26',}).click();
    // await page.getByPlaceholder('Please Select Qualifier Type').click();
    // await page.getByRole('option', {  name: 'Single Packet Bid',}).click();
    
    // await page.getByText('Please Select', { exact: true }).nth(0).click();
    // await page.getByRole('option', { name: 'All Technically Qualified Bidders', exact: true }).click();
    // await page.getByText('Please Select', { exact: true }).nth(0).click();
    // await page.getByRole('option', { name: 'Amount', exact: true }).click();
    // await page.locator('#bidDecrementRulesValue').fill('5000');
    // await page.getByText('Please Select Supplier Ranking Visibility', { exact: true }).click();
    // await page.getByRole('option', { name: 'Rank & Bid Price', exact: true }).click();
    // await page.getByText('Please Select Bid Type', { exact: true }).click();
    // await page.getByRole('option', { name: 'Open', exact: true }).click();
    // Bid Submission Start Date: 5th at 14:30

    // Bid Submission Start Date: 5th at 14:30
// 1. DEFINE the data (top level, above test)

// 2. HELPERS (selectLov, setTimeUnit, parseDateTime, goToMonth, selectDateTime)
// ... paste them here, outside the test ...
  // ... login / navigation ...

  await page.getByRole('cell', { name: '2', exact: true }).click();
  await page.getByRole('button', { name: 'Edit' }).click();

  // 3. USE the data with testData.<key>
  await page.locator('input[placeholder="RFQ Title"]').fill(testData.rfqTitle);

  await page.getByRole('spinbutton', { name: 'Please Enter' }).fill(testData.bidDecrementValue);

  await selectDateTime(
    page,
    page.locator('input[placeholder="Last Date of Submission"]'),
    testData.lastDateOfSubmission
  );

  await selectDateTime(
    page,
    page.locator('input[placeholder="Technical Bid Open Date"]'),
    testData.technicalBidOpenDate
  );

  await selectDateTime(
    page,
    page.locator('input[placeholder="Financial Bid Open Date"]'),
    testData.financialBidOpenDate);
  })
    // // General Info Tab
    // await page.getByText('General Info', { exact: true }).click();
    // await page.getByRole('button', { name: /Add/i }).click();
    // await page.locator('input[id="txtsupplieremail"]').fill('Test');

    // // RFQ Documents Tab
    // await page.getByText('RFQ Documents', { exact: true }).click();
    // await page.getByRole('button', { name: /Add/i }).click();
    // const fileInput = page.locator('input[type="file"]').last();
    // await expect(fileInput).toHaveCount(1, { timeout: 10000 });

    // await fileInput.setInputFiles('"C:/Users/ASUS/Downloads/Purpl  Enhancement.pdf"');

    // await page.locator('input[placeholder="Remarks"]').last().fill('Test');


//     const saveButton = page.getByRole('button', {  name: 'Save',});
//     await expect(saveButton).toBeVisible({ timeout: 10000,});
//     await saveButton.click();
//     await page.waitForLoadState('networkidle');

//     await page.waitForLoadState('networkidle');
//     await page.locator('.TopbarChip img').click();
//     await page.locator('.profile-menu-item.sign-out').click();
//     await expect(page.locator('#email')).toBeVisible({  timeout: 10000,});