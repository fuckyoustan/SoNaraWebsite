import { test, expect } from '@playwright/test';

test('enlarged desktop rail keeps every action reachable by keyboard', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 800 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('./');
  await page.addStyleTag({ content: 'html { font-size: 200%; }' });
  await page.locator('.brand').focus();
  for (const name of ['Overview', 'Features', 'Screenshots', 'Download']) {
    await page.keyboard.press('Tab');
    const action = page.locator(':focus');
    await expect(action).toHaveAccessibleName(name);
    const box = await action.boundingBox();
    expect(box!.y, name).toBeGreaterThanOrEqual(0);
    expect(box!.y + box!.height, name).toBeLessThanOrEqual(800);
  }
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/#download$/);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
});

test('failed gallery media stays inside its reserved area at enlarged compact sizes', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.route('**/screenshots/home.webp', route => route.abort());
  await page.goto('./');
  await page.addStyleTag({ content: 'html { font-size: 200%; }' });
  const card = page.locator('.gallery-card').first();
  await card.scrollIntoViewIfNeeded();
  const fallback = card.locator('.screenshot-fallback');
  await expect(fallback).toBeVisible();
  const errorBox = await fallback.boundingBox();
  const mediaBox = await card.locator('[data-gallery-item]').boundingBox();
  const captionBox = await card.locator('figcaption').boundingBox();
  expect(errorBox!.y + errorBox!.height).toBeLessThanOrEqual(mediaBox!.y + mediaBox!.height + 1);
  expect(errorBox!.y + errorBox!.height).toBeLessThanOrEqual(captionBox!.y + 1);
  expect(await fallback.evaluate(node => node.scrollHeight - node.clientHeight)).toBeLessThanOrEqual(1);
});

test('resolved destinations agree and keyboard focus stays visible', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('./');
  const schema = JSON.parse(await page.locator('script[type="application/ld+json"]').textContent() || '{}');
  await expect(page.locator('.hero__actions a').first()).toHaveAttribute('href', schema.downloadUrl);
  await expect(page.locator('.download-primary')).toHaveAttribute('href', schema.downloadUrl);
  await page.locator('.brand').focus();
  await page.keyboard.press('Tab');
  const focused = page.locator(':focus-visible');
  await expect(focused).toHaveAccessibleName('Overview');
  await expect(focused).toHaveCSS('outline-style', 'solid');
  expect(await focused.evaluate(node => parseFloat(getComputedStyle(node).outlineWidth))).toBeGreaterThanOrEqual(2);
});

test('screenshot dialog stays scrollable with reachable actions on a short enlarged screen', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 480 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('./');
  await page.addStyleTag({ content: 'html { font-size: 200%; }' });
  await page.getByRole('link', { name: 'Enlarge Home feed' }).click();
  const dialog = page.getByRole('dialog', { name: 'App screenshots' });
  expect(await dialog.evaluate(node => node.scrollWidth - node.clientWidth)).toBeLessThanOrEqual(1);
  await dialog.getByRole('button', { name: 'Next screenshot', exact: true }).focus();
  await page.keyboard.press('Enter');
  await expect(dialog.locator('[data-viewer-count]')).toHaveText('2 / 6');
  await dialog.getByRole('button', { name: 'Close', exact: true }).focus();
  await page.keyboard.press('Enter');
  await expect(dialog).toBeHidden();
  await expect(page.getByRole('link', { name: 'Enlarge Home feed' })).toBeFocused();
});

test('hero stage stays centered with Home in the middle and adapts compact navigation', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto('./');
  const hero = await page.locator('#overview').boundingBox();
  const intro = await page.locator('.hero__intro').boundingBox();
  const stage = await page.locator('[data-product-stage]').boundingBox();
  const music = await page.locator('.hero-screen--music').boundingBox();
  const home = await page.locator('.hero-screen--home').boundingBox();
  const video = await page.locator('.hero-screen--video').boundingBox();
  const heroCenter = hero!.x + hero!.width / 2;
  expect(Math.abs(intro!.x + intro!.width / 2 - heroCenter)).toBeLessThanOrEqual(2);
  expect(Math.abs(stage!.x + stage!.width / 2 - heroCenter)).toBeLessThanOrEqual(2);
  expect(Math.abs(home!.x + home!.width / 2 - (stage!.x + stage!.width / 2))).toBeLessThanOrEqual(2);
  expect(home!.width).toBeGreaterThan(music!.width);
  expect(home!.width).toBeGreaterThan(video!.width);
  await expect(page.locator('[data-nav-rail]')).toBeVisible();
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(page.locator('[data-nav-rail]')).toBeHidden();
  await expect(page.locator('[data-mobile-menu-open]')).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
});

test('navigation sheet follows real anchors, closes and restores focus', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('./');
  const trigger = page.locator('[data-mobile-menu-open]');
  await trigger.click();
  const dialog = page.getByRole('dialog', { name: 'Site navigation' });
  await expect(dialog).toBeVisible();
  for (const label of ['Overview', 'Features', 'Screenshots', 'Download']) {
    const link = dialog.getByRole('link', { name: label, exact: true });
    const href = await link.getAttribute('href');
    expect(await page.locator(href!).count()).toBe(1);
  }
  await dialog.getByRole('link', { name: 'Features', exact: true }).click();
  await expect(page).toHaveURL(/#features$/);
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();
  await trigger.click();
  await page.keyboard.press('Escape');
  await expect(trigger).toBeFocused();
  await trigger.click();
  await page.mouse.click(2, 2);
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();
});

test('rapid selections keep the final real panel and a stable hero footprint', async ({ page }) => {
  await page.goto('./');
  const stage = page.locator('[data-product-stage]');
  const before = await stage.boundingBox();
  await page.evaluate(() => {
    for (const value of ['music', 'privacy', 'library', 'video', 'library']) document.querySelector<HTMLButtonElement>(`[data-feature-tab="${value}"]`)!.click();
  });
  await page.evaluate(async () => { await Promise.allSettled(document.getAnimations().map(animation => animation.finished)); });
  await expect(page.getByRole('tabpanel')).toHaveCount(1);
  await expect(page.locator('[data-feature-panel="library"]')).toBeVisible();
  await expect(page.locator('[data-feature-tab="library"]')).toHaveAttribute('aria-selected', 'true');
  expect(await page.locator('[data-feature-panel]:not([hidden])').evaluateAll(nodes => nodes.every(node => !(node as HTMLElement).inert))).toBe(true);
  const after = await stage.boundingBox();
  expect(Math.abs(after!.height - before!.height)).toBeLessThanOrEqual(1);
  await expect(page.locator('[data-tilt]')).toHaveCount(0);
});

test('rail follows native scrolling without moving focus', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('./');
  const link = page.locator('[data-nav-rail]').getByRole('link', { name: 'Overview', exact: true });
  await link.focus();
  await page.locator('#screenshots').scrollIntoViewIfNeeded();
  await expect(page.locator('[data-nav-rail]').getByRole('link', { name: 'Screenshots', exact: true })).toHaveAttribute('aria-current', 'location');
  await expect(link).toBeFocused();
  expect(new URL(page.url()).hash).toBe('');
});

test('compact enlarged and short screens keep navigation reachable', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 480 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('./');
  await page.addStyleTag({ content: 'html { font-size: 200%; }' });
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  await page.locator('[data-mobile-menu-open]').click();
  const nav = page.getByRole('dialog', { name: 'Site navigation' });
  expect(await nav.evaluate(node => node.scrollWidth - node.clientWidth)).toBeLessThanOrEqual(1);
  await nav.getByRole('link', { name: 'Download', exact: true }).focus();
  await page.keyboard.press('Enter');
  await expect(nav).toBeHidden();
  expect(await page.locator('[data-product-stage]').evaluate(node => node.getAnimations({ subtree: true }).length)).toBe(0);
});
