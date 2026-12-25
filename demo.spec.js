import { test, expect } from '@playwright/test';

test('keyboard navigation, focus recovery and translated errors', async ({ page }) => {
  await page.goto('/');
  const email = page.getByRole('textbox').first();
  await page.getByRole('button', {name:'تحقق'}).click();
  await expect(email).toBeFocused();
  await expect(page.getByRole('alert')).toHaveCount(2);
  await expect(page.getByRole('alert').first()).toContainText('أكمل');
  await page.keyboard.press('Shift+Tab');
  await expect(page.getByRole('button', {name:'English'})).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('html')).toHaveAttribute('dir', 'ltr');
  await expect(page.getByRole('alert')).toHaveCount(0);
  await email.fill('invalid');
  await page.getByRole('button', {name:'Validate'}).click();
  await expect(page.getByRole('alert').first()).toContainText('valid email');
  await email.fill('example@example.org');
  await page.getByRole('spinbutton').fill('25');
  await page.keyboard.press('Enter');
  await expect(page.getByRole('alert')).toHaveCount(0);
  await expect(page.locator('#status')).toHaveText('Values are valid');
});

test('phone layout and live digit conversion', async ({page}) => {
  await page.setViewportSize({width:360, height:740});
  await page.goto('/');
  await page.locator('#digits').fill('ID 123');
  await expect(page.locator('#converted')).toHaveText('ID ١٢٣');
  await page.getByRole('button', {name:'English'}).click();
  await expect(page.locator('#converted')).toHaveText('ID 123');
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
});
