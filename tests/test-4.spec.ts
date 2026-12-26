import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  
await page.goto('https://dev.purplrp.com/#/login');
    await page.getByRole('textbox', { name: 'Enter Email ID' }).first().fill('rupamde190+TPL@gmail.com');
    await page.getByRole('textbox', { name: 'Enter Password' }).first().fill('4DF892524');
    await page.getByRole('button', { name: 'Sign In' }).click();
    await page.waitForURL('**/main/**', {timeout: 60000,});
    await page.waitForLoadState('networkidle');
    
    await page.goto('https://dev.purplrp.com/#/main/finance/approval/AP_Invoice_Approval');

    
    



});