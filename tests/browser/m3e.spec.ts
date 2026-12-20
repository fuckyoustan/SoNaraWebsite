import { test, expect } from '@playwright/test';

test('centered product opening gives genuine screens the main stage', async ({ page }) => {
  await page.goto('./');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('SoNara');
  await expect(page.locator('.hero__intro')).toHaveCSS('text-align', 'center');
  await expect(page.locator('[data-product-stage] .device')).toHaveCount(3);
  await expect(page.locator('[data-preview-panel="music"] img')).toHaveAttribute('fetchpriority', 'high');
  await page.getByRole('button', { name: 'Preview video' }).click();
  await expect(page.locator('[data-preview-panel="video"]')).toBeVisible();
  const roles = await page.locator('html').evaluate((node) => {
    const css = getComputedStyle(node);
    return ['--md-sys-color-primary', '--md-sys-color-surface', '--md-sys-shape-corner-extra-large'].map((name) => css.getPropertyValue(name).trim());
  });
  expect(roles.every(Boolean)).toBe(true);
});
