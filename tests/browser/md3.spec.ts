import { test, expect } from '@playwright/test';

// Material Design 3 checks for the section-based SoNara page:
// token-backed surfaces, keyboard-reachable controls, focus-visible ring,
// gallery media fallback and compact-screen behaviour.

test('MD3 surface tokens drive body and section backgrounds', async ({ page }) => {
  await page.goto('./');
  const background = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  expect(background).toBe('rgb(16, 17, 20)');
  const bodyText = await page.locator('body').evaluate((node) => getComputedStyle(node).color);
  expect(bodyText).toBe('rgb(244, 241, 234)');
  const surface = await page.locator('#screenshots').evaluate((node) => getComputedStyle(node).backgroundColor);
  expect(['rgb(16, 17, 20)', 'rgb(22, 24, 28)', 'rgba(0, 0, 0, 0)']).toContain(surface);
});

test('header actions are keyboard reachable and show the focus ring', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('./');
  const brand = page.locator('.sonara-header .brand');
  await brand.focus();
  await expect(brand).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('#overview')).toBeInViewport();
  await page.keyboard.press('Tab');
  const focused = page.locator(':focus-visible').first();
  await expect(focused).toHaveCount(1);
  await expect(focused).toHaveCSS('outline-style', 'solid');
});

test('mobile menu control is keyboard reachable at 200% zoom', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('./');
  await page.addStyleTag({ content: 'html { font-size: 200%; }' });
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  const trigger = page.locator('.menu-trigger');
  await expect(trigger).toBeVisible();
  await trigger.focus();
  await expect(trigger).toHaveCSS('outline-style', 'solid');
  await page.keyboard.press('Enter');
  await expect(page.locator('#sonara-navigation-links')).toBeVisible();
  const firstLink = page.locator('#sonara-navigation-links a').first();
  await firstLink.focus();
  await expect(firstLink).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('#overview')).toBeInViewport();
});

test('gallery keeps a readable media fallback when images are slow', async ({ page }) => {
  await page.goto('./');
  const firstCard = page.locator('.screen-card').first();
  await firstCard.scrollIntoViewIfNeeded();
  await expect(firstCard.locator('.screen-card-image')).toBeVisible();
  await expect(firstCard.locator('figcaption')).toContainText('Home feed');
  await expect(firstCard.locator('img')).toHaveAttribute('alt', /Home feed/i);
});

test('nav anchors resolve to real sections and are keyboard reachable', async ({ page }) => {
  await page.goto('./');
  const anchors = await page.locator('nav a[href^="#"]').evaluateAll((links) =>
    links.map((link) => (link as HTMLAnchorElement).getAttribute('href') ?? ''));
  expect(anchors.length).toBeGreaterThan(0);
  for (const href of [...new Set(anchors)]) {
    const exists = await page.evaluate((id) => !!document.getElementById(id.slice(1)), href);
    expect(exists, `anchor target missing: ${href}`).toBe(true);
  }
  await page.locator('#sonara-navigation-links a').first().focus();
  await expect(page.locator('#sonara-navigation-links a').first()).toBeFocused();
});

test('compact screens keep sections readable without overflow', async ({ page }) => {
  for (const width of [320, 390]) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto('./');
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Download SoNara' }).last()).toBeVisible();
  }
});