import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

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

test('website accents change real colors, expose selection and survive reload', async ({ page }) => {
  await page.goto('./');
  const primary = () => page.locator('html').evaluate(node => getComputedStyle(node).getPropertyValue('--color-primary').trim());
  const initial = await primary();
  await page.getByRole('button', { name: 'Sage website accent' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-accent', 'sage');
  expect(await primary()).not.toBe(initial);
  await expect(page.getByRole('button', { name: 'Sage website accent' })).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('[data-accent-status]')).toHaveText('Sage selected');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-accent', 'sage');
  await page.getByRole('button', { name: 'Clay website accent' }).focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('html')).toHaveAttribute('data-accent', 'clay');
  await expect(page.getByText('Website colors only. App screenshots stay unchanged.')).toBeVisible();
});

test('invalid and blocked preferences leave appearance controls usable', async ({ page }) => {
  await page.addInitScript(() => { localStorage.setItem('sonara-accent', 'invalid'); localStorage.setItem('sonara-theme', 'invalid'); });
  await page.goto('./');
  await expect(page.getByRole('button', { name: 'Lavender website accent' })).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('html')).not.toHaveAttribute('data-accent', 'invalid');
  await page.addInitScript(() => Object.defineProperty(Storage.prototype, 'setItem', { value() { throw new Error('blocked'); } }));
  await page.reload();
  await page.getByRole('button', { name: 'Clay website accent' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-accent', 'clay');
});

test('browser chrome follows explicit and changing system themes', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('./');
  const meta = page.locator('meta[name="theme-color"]');
  await expect(meta).toHaveAttribute('content', '#faf8f3');
  await page.emulateMedia({ colorScheme: 'dark' });
  await expect(meta).toHaveAttribute('content', '#151516');
  await page.getByRole('combobox', { name: 'Theme', exact: true }).selectOption('light');
  await expect(meta).toHaveAttribute('content', '#faf8f3');
  await page.getByRole('combobox', { name: 'Theme', exact: true }).selectOption('system');
  await expect(meta).toHaveAttribute('content', '#151516');
});

test('every website accent passes tested contrast and accessibility states in both themes', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('./');
  for (const theme of ['light', 'dark']) {
    await page.getByRole('combobox', { name: 'Theme', exact: true }).selectOption(theme);
    for (const accent of ['Lavender', 'Sage', 'Clay']) {
      await page.getByRole('button', { name: `${accent} website accent` }).click();
      const scan = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
      expect(scan.violations, `${theme}/${accent}`).toEqual([]);
    }
  }
});

test('narrow screens keep enlarged text and essential controls within the viewport', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('./');
  await page.locator('html').evaluate(node => { node.style.fontSize = '200%'; });
  const widths = await page.evaluate(() => ({ content: document.documentElement.scrollWidth, viewport: innerWidth,
    overflowing: [...document.querySelectorAll('body *')].filter(node => {
      const box = node.getBoundingClientRect(); return box.width > 0 && (box.right > innerWidth + 1 || box.left < -1);
    }).map(node => `${node.tagName}.${node.className}`).slice(0, 30) }));
  expect(widths.content, JSON.stringify(widths.overflowing)).toBeLessThanOrEqual(widths.viewport + 1);
  for (const control of [page.locator('.hero__actions a').first(), page.getByRole('button', { name: 'Sage website accent' })]) {
    const box = await control.boundingBox();
    expect(box).not.toBeNull();
    expect(box!.x).toBeGreaterThanOrEqual(0);
    expect(box!.x + box!.width).toBeLessThanOrEqual(321);
  }
});
