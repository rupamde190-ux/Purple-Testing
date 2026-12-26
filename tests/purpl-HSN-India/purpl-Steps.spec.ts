import { test, expect } from '@playwright/test';

const PAUSE = 10000; // ms between fields, adjust as needed

test('Launch application', async ({ page }) => {
  test.setTimeout(1200000);

  //------------------------Application--------------------------------------
  await page.goto('https://dev.purplrp.com/#/login', {
    waitUntil: 'domcontentloaded',
    timeout: 60000,
  });
  await page.getByRole('textbox', { name: 'Enter Email ID' }).fill('rupamde190+TPL@gmail.com');
  await page.getByRole('textbox', { name: 'Enter Password' }).fill('4DF892524');
  await page.getByRole('button', { name: 'Sign In' }).click();
  await page.waitForURL('**/main/**', { timeout: 60000 });

  //----STEP1----------------
  const startYear = page.getByRole('combobox', { name: 'Start Year' });
  await startYear.waitFor({ state: 'visible' });
  await startYear.click();
  await page.waitForTimeout(PAUSE);

  const year3 = page.locator('#year_3');
  await year3.waitFor({ state: 'visible' });
  await year3.click();
  await page.waitForTimeout(PAUSE);

  const next1 = page.getByRole('button', { name: 'Next', exact: true });
  await next1.waitFor({ state: 'visible' });
  await next1.click();
  await page.waitForTimeout(PAUSE);

  //----STEP2----------------
  const next2 = page.getByRole('button', { name: 'Next', exact: true });
  await next2.waitFor({ state: 'visible' });
  await next2.click();
  await page.waitForTimeout(PAUSE);

  //----STEP3----------------
  const nameField = page.getByRole('textbox', { name: 'Name' });
  await nameField.waitFor({ state: 'visible' });
  await nameField.fill('Anurupa Dag Gupta');
  await page.waitForTimeout(PAUSE);

  const emailField = page.getByRole('textbox', { name: 'Email' });
  await emailField.waitFor({ state: 'visible' });
  await emailField.fill('rupamde190+ADG@gmail.com');
  await page.waitForTimeout(PAUSE);

  const bUnit = page.getByRole('combobox', { name: 'Bussiness Unit' });
  await bUnit.waitFor({ state: 'visible' });
  await bUnit.click();
  await page.waitForTimeout(PAUSE);

  const bUnitOption = page.locator('#bUnit_0');
  await bUnitOption.waitFor({ state: 'visible' });
  await bUnitOption.click();
  await page.waitForTimeout(PAUSE);

  const department = page.getByRole('combobox', { name: 'Department' });
  await department.waitFor({ state: 'visible' });
  await department.click();
  await page.waitForTimeout(PAUSE);

  const deptOption = page.locator('#department_0');
  await deptOption.waitFor({ state: 'visible' });
  await deptOption.click();
  await page.waitForTimeout(PAUSE);

  const role = page.getByRole('combobox', { name: 'Role' });
  await role.waitFor({ state: 'visible' });
  await role.click();
  await page.waitForTimeout(PAUSE);

  const grade = page.getByRole('combobox', { name: 'Select Grade' });
  await grade.waitFor({ state: 'visible' });
  await grade.click();
  await page.waitForTimeout(PAUSE);

  const gradeA = page.getByRole('option', { name: 'Grade A' });
  await gradeA.waitFor({ state: 'visible' });
  await gradeA.click();
  await page.waitForTimeout(PAUSE);

  const designation = page.locator('div').filter({ hasText: /^Select Designation$/ }).first();
  await designation.waitFor({ state: 'visible' });
  await designation.click();
  await page.waitForTimeout(PAUSE);

  const superAdmin = page.getByRole('option', { name: 'Super Admin' });
  await superAdmin.waitFor({ state: 'visible' });
  await superAdmin.click();
  await page.waitForTimeout(PAUSE);

  const sendInvite = page.getByRole('button', { name: 'Send Invite' });
  await sendInvite.waitFor({ state: 'visible' });
  await sendInvite.click();
  await page.waitForTimeout(PAUSE);

  const saveProceed = page.getByRole('button', { name: 'Save & Proceed' });
  await saveProceed.waitFor({ state: 'visible' });
  await saveProceed.click();
  
});