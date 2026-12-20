import { test, expect } from '@playwright/test';
import { openAppearance } from './helpers/appearance';

test('product opening gives genuine screens the main stage', async ({ page }) => {
  await page.goto('./');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('SoNara');
  await expect(page.locator('[data-preview-panel="music"] img')).toHaveAttribute('fetchpriority', 'high');
  await page.getByRole('button', { name: 'Preview video' }).click();
  await expect(page.locator('[data-preview-panel="video"]')).toBeVisible();
  const roles = await page.locator('html').evaluate(node => {
    const css = getComputedStyle(node);
    return ['--md-sys-color-primary', '--md-sys-color-surface', '--md-sys-shape-corner-extra-large'].map(name => css.getPropertyValue(name).trim());
  });
  expect(roles.every(Boolean)).toBe(true);
});

test('website accents change real colors, expose selection and survive reload', async ({ page }) => {
  await page.goto('./');
  await openAppearance(page);
  const primary = () => page.locator('html').evaluate(node => getComputedStyle(node).getPropertyValue('--md-sys-color-primary').trim());
  const initial = await primary();
  await page.getByRole('button', { name: 'Lavender website accent' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-accent', 'lavender');
  expect(await primary()).not.toBe(initial);
  await expect(page.getByRole('button', { name: 'Lavender website accent' })).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('[data-accent-status]')).toHaveText('Lavender selected');
  await page.reload();
  await openAppearance(page);
  await expect(page.locator('html')).toHaveAttribute('data-accent', 'lavender');
  await page.getByRole('button', { name: 'Clay website accent' }).focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('html')).toHaveAttribute('data-accent', 'clay');
  await expect(page.getByText('Website colors only. App screenshots stay unchanged.')).toBeVisible();
});

test('narrow screens keep enlarged text and appearance controls within the viewport', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('./');
  await page.locator('html').evaluate(node => { node.style.fontSize = '200%'; });
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(321);
  const action = page.locator('.hero__actions a').first();
  const box = await action.boundingBox();
  expect(box!.x).toBeGreaterThanOrEqual(0);
  expect(box!.x + box!.width).toBeLessThanOrEqual(321);
  const dialog = await openAppearance(page);
  expect(await dialog.evaluate(node => node.scrollWidth - node.clientWidth)).toBeLessThanOrEqual(1);
  await dialog.getByRole('button', { name: 'Jade website accent' }).click();
  await expect(dialog.getByRole('button', { name: 'Jade website accent' })).toHaveAttribute('aria-pressed', 'true');
});
