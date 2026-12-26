import { test, expect } from '@playwright/test';

test('Launch application', async ({ page }) => {
  test.setTimeout(120000);

  //------------------------Application--------------------------------------
  await page.goto('https://dev.purplrp.com/#/login', {waitUntil: 'domcontentloaded',timeout: 60000,});
  await page.getByRole('textbox', { name: 'Enter Email ID' }).fill('rupamde190+OPEN@gmail.com');
  await page.getByRole('textbox', { name: 'Enter Password' }).fill('A0F909F07');
  await page.getByRole('button', { name: 'Sign In' }).click();
  await page.waitForURL('**/main/**', { timeout: 60000 });
await page.goto('https://dev.purplrp.com/#/main/procure/transaction/create-rfq-po/list');

  // fill the rate field (id="rate0")
  const rate = page.locator('#rate0');
  await expect(rate).toBeVisible({ timeout: 15000 });
  await rate.fill('100');


  




});