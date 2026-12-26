
import { Page, Locator, expect } from '@playwright/test';


export async function selectLov(page: Page, dropdown: Locator, optionId: string) {
  await expect(page.locator('.progress-spinner')).toHaveCount(0, { timeout: 15000 });
  await expect(dropdown).toBeEnabled({ timeout: 15000 });
  await dropdown.click();

  const option = page.locator(`${optionId}:visible`);
  await option.waitFor({ state: 'visible' });
  await option.click();
}

export function parseDateTime(value: string) {
  const m = value.match(/^(\d{2})\/(\d{2})\/(\d{4})\s*:\s*(\d{1,2}):(\d{2})$/);
  if (!m) throw new Error(`Invalid date format "${value}". Use dd/MM/yyyy : HH:mm`);
  return {
    day: Number(m[1]),
    month: Number(m[2]) - 1,
    year: Number(m[3]),
    hour: Number(m[4]),
    minute: Number(m[5]),
  };
}

async function goToMonth(calendar: Locator, year: number, month: number) {
  const monthText = (await calendar.locator('.p-datepicker-month').first().innerText()).trim();
  const yearText = (await calendar.locator('.p-datepicker-year').first().innerText()).trim();

  const currentMonth = new Date(`${monthText} 1, ${yearText}`).getMonth();
  const diff = year * 12 + month - (Number(yearText) * 12 + currentMonth);

  const btn =
    diff > 0
      ? calendar.locator('button.p-datepicker-next, button.p-datepicker-next-button').first()
      : calendar.locator('button.p-datepicker-prev, button.p-datepicker-prev-button').first();

  for (let i = 0; i < Math.abs(diff); i++) await btn.click();
}

async function setTimeUnit(picker: Locator, target: number, modulo: number) {
  const valueLoc = picker.getByText(/^\d{1,2}$/).first();
  const current = parseInt((await valueLoc.innerText()).trim(), 10);

  const upClicks = (target - current + modulo) % modulo;
  const downClicks = (modulo - upClicks) % modulo;

  const upBtn = picker.locator('button').first();
  const downBtn = picker.locator('button').last();

  if (upClicks <= downClicks) {
    for (let i = 0; i < upClicks; i++) await upBtn.click();
  } else {
    for (let i = 0; i < downClicks; i++) await downBtn.click();
  }
}

export async function selectDateTime(page: Page, input: Locator, value: string) {
  const { day, month, year, hour, minute } = parseDateTime(value);

  await input.click();
  const calendar = page.locator('.p-datepicker:visible').last();

  await goToMonth(calendar, year, month);
  await calendar
    .locator('td:not(.p-datepicker-other-month)')
    .getByText(String(day), { exact: true })
    .click();

  await setTimeUnit(calendar.locator('.p-hour-picker, .p-datepicker-hour-picker'), hour, 24);
  await setTimeUnit(calendar.locator('.p-minute-picker, .p-datepicker-minute-picker'), minute, 60);

  await page.keyboard.press('Escape');
}
