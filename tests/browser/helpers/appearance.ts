import { expect, type Page } from '@playwright/test';

export async function openAppearance(page: Page) {
  const dialog = page.getByRole('dialog', { name: 'Website appearance' });
  if (!(await dialog.isVisible())) await page.locator('[data-appearance-open]:visible').first().click();
  await expect(dialog).toBeVisible();
  return dialog;
}

export async function closeAppearance(page: Page) {
  await page.getByRole('dialog', { name: 'Website appearance' }).getByRole('button', { name: 'Close appearance' }).click();
}
