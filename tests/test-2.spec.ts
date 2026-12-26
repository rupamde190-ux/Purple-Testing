import { test, expect, Page } from '@playwright/test';

const PublishDate = '11 november 2026'  ;
const bidSubmissionStartDate = '12 november 2026, 2:00 PM';
const lastDateOfSubmission = '13 november 2026, 5:20 PM';
const technicalBidOpenDate = '14 november 2026, 11:30 AM';
const financialBidOpenDate = '15 november 2026, 3:45 PM';

async function selectDateTime(
    page: Page,
    placeholder: string,
    dateTime: string
) {
    const target = new Date(dateTime);
    
    if (Number.isNaN(target.getTime())) {
        throw new Error(`Invalid date/time: ${dateTime}`);
    }

    const targetDay = target.getDate();
    const targetHour = target.getHours();
    const targetMinute = target.getMinutes();

    const MONTHS = [
        'january', 'february', 'march', 'april', 'may', 'june',
        'july', 'august', 'september', 'october', 'november', 'december',
    ];
    
    const input = page.locator(
        `p-calendar input[placeholder="${placeholder}"]`
    );

    // 1. Open calendar
    await input.click();

    const calendar = page.locator('.p-datepicker:visible').last();
    await expect(calendar).toBeVisible();

    // 2. Read displayed month and year
    const readDisplayed = async () => {
        const header = (
            await calendar.locator('.p-datepicker-title').innerText()
        ).toLowerCase();

        const year = Number(header.match(/\d{4}/)?.[0]);
        const month = MONTHS.findIndex(m => header.includes(m));

        if (!year || month === -1) {
            throw new Error(`Cannot parse calendar header: ${header}`);
        }

        return { year, month };
    };

    // 3. Navigate to target month
    for (let i = 0; i < 48; i++) {
        const { year, month } = await readDisplayed();

        const difference =
            (target.getFullYear() - year) * 12 +
            (target.getMonth() - month);

        if (difference === 0) break;

        const previousHeader = `${year}-${month}`;

        await calendar.locator(
            difference > 0
                ? 'button.p-datepicker-next'
                : 'button.p-datepicker-prev'
        ).click();

        await expect.poll(async () => {
            const current = await readDisplayed();
            return `${current.year}-${current.month}`;
        }).not.toBe(previousHeader);

        if (i === 47) {
            throw new Error('Could not navigate to the target month.');
        }
    }
    // Some calendars are date-only (no time picker)
    const hasTimePicker = (await calendar.locator('.p-timepicker').count()) > 0;
    
    // 4. Set hour
    
    const hourPicker = calendar.locator('.p-hour-picker');
    const hourDisplay = hourPicker.locator(':scope > span');

    await expect(hourDisplay).toBeVisible();

    const ampmPicker = calendar.locator('.p-ampm-picker');
    const is12HourFormat = await ampmPicker.count() > 0;

    const wantedHour = is12HourFormat
        ? (targetHour % 12 || 12)
        : targetHour;

    const readHour = async () =>
        Number((await hourDisplay.innerText()).trim());

    for (let i = 0; i < 24; i++) {
        const currentHour = await readHour();

        if (currentHour === wantedHour) break;

        const nextDistance = is12HourFormat
            ? (wantedHour - currentHour + 12) % 12
            : (wantedHour - currentHour + 24) % 24;

        const previousDistance = is12HourFormat
            ? (currentHour - wantedHour + 12) % 12
            : (currentHour - wantedHour + 24) % 24;

        const useNext = nextDistance <= previousDistance;

        await hourPicker.getByRole('button', {
            name: useNext ? 'Next Hour' : 'Previous Hour',
        }).click();

        await expect.poll(readHour).not.toBe(currentHour);
    }

    await expect.poll(readHour).toBe(wantedHour);

    // 5. Set minutes
    const minutePicker = calendar.locator('.p-minute-picker');
    const minuteDisplay = minutePicker.locator(':scope > span');

    await expect(minuteDisplay).toBeVisible();

    const readMinute = async () =>
        Number((await minuteDisplay.innerText()).trim());

    for (let i = 0; i < 60; i++) {
        const currentMinute = await readMinute();

        if (currentMinute === targetMinute) break;

        const nextDistance =
            (targetMinute - currentMinute + 60) % 60;

        const previousDistance =
            (currentMinute - targetMinute + 60) % 60;

        const useNext = nextDistance <= previousDistance;

        await minutePicker.getByRole('button', {
            name: useNext ? 'Next Minute' : 'Previous Minute',
        }).click();

        await expect.poll(readMinute).not.toBe(currentMinute);
    }

    await expect.poll(readMinute).toBe(targetMinute);

    // 6. Set AM/PM if the calendar uses 12-hour format
    if (is12HourFormat) {
        const targetPeriod = targetHour >= 12 ? 'PM' : 'AM';
        const periodDisplay = ampmPicker.locator(':scope > span');

        const currentPeriod = (
            await periodDisplay.innerText()
        ).trim().toUpperCase();

        if (currentPeriod !== targetPeriod) {
            await ampmPicker.locator('button').first().click();
        }

        await expect(periodDisplay).toHaveText(
            new RegExp(targetPeriod, 'i')
        );
    }

    // 7. Select the day LAST.
    // This prevents the calendar closing before the time is configured.
    await calendar
        .locator('td:not(.p-datepicker-other-month) span:not(.p-disabled)')
        .getByText(String(targetDay), { exact: true })
        .click();

    // 8. Wait for calendar to close
    await expect(calendar).toBeHidden();

    // 9. Verify selected value
    await expect(input).not.toHaveValue('');

    console.log(
        `Selected ${placeholder}: ${await input.inputValue()}`
    );
}

test('Set Date Time', async ({page}) => {
    test.setTimeout(120000);
    await page.goto('https://dev.purplrp.com/#/login');
    await page.getByRole('textbox', { name: 'Enter Email ID' }).first().fill('rupamde190+TR@gmail.com');
    await page.getByRole('textbox', { name: 'Enter Password' }).first().fill('0295B6F0D');
    await page.getByRole('button', { name: 'Sign In' }).click();
    await page.waitForURL('**/main/**', {timeout: 60000,});
    await page.waitForLoadState('networkidle');
    await page.goto('https://dev.purplrp.com/#/main/tender-management/transaction/tender/list');
    await page.getByText('Create RFQ', { exact: true }).click();
    await page.waitForLoadState('networkidle');

    await page.getByRole('textbox', { name: 'RFQ Title' }).fill('Test RFQ for Date Time Picker');
    await selectDateTime(page, 'Publish Date', PublishDate);
    await selectDateTime(page, 'Bid Submission Start Date', bidSubmissionStartDate);
    await selectDateTime(page, 'Last Date of Submission', lastDateOfSubmission);
    await selectDateTime(page, 'Technical Bid Open Date', technicalBidOpenDate);
    await selectDateTime(page, 'Financial Bid Open Date', financialBidOpenDate);
    

    // const saveButton = page.getByRole('button', {  name: 'Save',});
    // await expect(saveButton).toBeVisible({ timeout: 10000,});
    // await saveButton.click();
    // await page.waitForLoadState('networkidle');
    


    // await page.waitForLoadState('networkidle');
    // await page.locator('.TopbarChip img').click();
    // await page.locator('.profile-menu-item.sign-out').click();
    // await expect(page.locator('#email')).toBeVisible({  timeout: 10000,});

})