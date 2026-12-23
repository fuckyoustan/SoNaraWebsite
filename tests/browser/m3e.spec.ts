import { test, expect } from '@playwright/test';

// M3 Expressive / motion checks: expressive surfaces (carousel, motion
// reveals, scroll progress) that still honour reduced motion and keep the
// hero screens readable at narrow widths.

test('hero screens render all three stages with eager main screen', async ({ page }) => {
  await page.goto('./');
  const screens = page.locator('.hero-stage .hero-screen');
  await expect(screens).toHaveCount(3);
  const alts = await screens.locator('img').evaluateAll((images) =>
    images.map((image) => (image as HTMLImageElement).alt));
  expect(alts).toEqual([
    'The music player with album artwork and playback controls',
    'SoNara home feed showing video recommendations',
    'SoNara video player with playback controls',
  ]);
  await expect(screens.nth(1).locator('img')).toHaveAttribute('loading', 'eager');
  await expect(page.locator('.stage-rule')).toContainText('Video');
  await expect(page.locator('.stage-rule')).toContainText('Music');
  await expect(page.locator('.stage-rule')).toContainText('On-device recommendations');
});

test('motion reveal wrappers are readable before scrolling and settle visible', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('./');
  const reveals = page.locator('[data-motion-reveal]');
  expect(await reveals.count()).toBeGreaterThanOrEqual(12);
  await expect.poll(async () =>
    parseFloat(await reveals.first().evaluate((node) => getComputedStyle(node).opacity))).toBeGreaterThan(0);
  await page.locator('#download').scrollIntoViewIfNeeded();
  const wrapper = page.locator('[data-motion-reveal]').filter({ has: page.locator('#download') }).last();
  await expect(wrapper).toHaveCSS('opacity', '1');
});

test('hero screens stay legible at a narrow width', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 720 });
  await page.goto('./');
  const screens = page.locator('.hero-stage .hero-screen');
  await expect(screens).toHaveCount(3);
  for (const screen of await screens.all()) {
    const box = await screen.boundingBox();
    expect(box, 'screen must have layout').not.toBeNull();
    expect(box!.width).toBeGreaterThan(100);
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
});

test('motion prefers no pointer tilt and reduced motion removes running animations', async ({ page }) => {
  await page.goto('./');
  await expect(page.locator('[data-tilt]')).toHaveCount(0);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.locator('#screenshots').scrollIntoViewIfNeeded();
  const running = await page.locator('#screenshots').evaluate((node) =>
    node.getAnimations({ subtree: true }).filter((animation) => animation.playState === 'running').length);
  expect(running).toBe(0);
});