import { test, expect } from '@playwright/test';

test('hero stage presents all three genuine screens with Home centered and prioritized', async ({ page }) => {
  await page.goto('./');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('SoNara');
  await expect(page.locator('.hero .hero-screen')).toHaveCount(3);
  await expect(page.locator('.hero .hero-screen--home img')).toHaveAttribute('fetchpriority', 'high');
  await expect(page.locator('.hero .hero-screen--music img')).toHaveAttribute('src', /music-player\.webp$/);
  await expect(page.locator('.hero .hero-screen--home img')).toHaveAttribute('src', /home\.webp$/);
  await expect(page.locator('.hero .hero-screen--video img')).toHaveAttribute('src', /video-player\.webp$/);
  const roles = await page.locator('html').evaluate(node => {
    const css = getComputedStyle(node);
    return ['--sonara-ink-0', '--sonara-text', '--sonara-accent', '--md-sys-shape-corner-extra-large'].map(name => css.getPropertyValue(name).trim());
  });
  expect(roles.every(Boolean)).toBe(true);
});

test('narrow screens keep enlarged text and hero actions within the viewport', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('./');
  await page.locator('html').evaluate(node => { node.style.fontSize = '200%'; });
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(321);
  const action = page.locator('.hero__actions a').first();
  const box = await action.boundingBox();
  expect(box!.x).toBeGreaterThanOrEqual(0);
  expect(box!.x + box!.width).toBeLessThanOrEqual(321);
  await expect(page.locator('[data-appearance-open], [data-theme-select]')).toHaveCount(0);
});
