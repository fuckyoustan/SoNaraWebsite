import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const siteUrl = process.env.PUBLIC_SITE_URL || 'https://appsonara.vercel.app/';
const siteBase = new URL(siteUrl).pathname;

for (const width of [320, 390, 600, 840, 1200, 1600]) {
  test(`page works at ${width}px without overflow or broken images`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));
    await page.goto('./');
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await expect(page.locator('.hero__stage')).toBeVisible();
    expect(await page.locator('.download-panel').evaluate((element) => getComputedStyle(element).display)).toBe('grid');
    await expect(page.getByRole('link', { name: 'Download SoNara' }).last()).toBeVisible();
    await page.locator('#screenshots').scrollIntoViewIfNeeded();
    const imageSources = await page.locator('img').evaluateAll((images) => [...new Set(images.map((image) => image.getAttribute('src')!))]);
    for (const src of imageSources) {
      const response = await page.request.get(src);
      expect(response.ok(), `Screenshot must load: ${src}`).toBe(true);
      expect(response.headers()['content-type']).toContain('image/');
    }
    await expect.poll(() => page.evaluate(() => [...document.images].filter((image) => image.complete && image.naturalWidth === 0 && !image.hidden).length)).toBe(0);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
    const missing = await page.locator('a[href^="#"]').evaluateAll((links) => links.filter((link) => !document.getElementById(link.getAttribute('href')!.slice(1))).map((link) => link.getAttribute('href')));
    expect(missing).toEqual([]);
    expect(errors).toEqual([]);
  });
}

test('features support arrow keys and mobile navigation closes after selection', async ({ page }) => {
  await page.goto('./');
  const first = page.getByRole('tab').first();
  await first.focus();
  await page.keyboard.press('ArrowRight');
  await expect(page.getByRole('tab').nth(1)).toBeFocused();
  await expect(page.getByRole('tab').nth(1)).toHaveAttribute('aria-selected', 'true');
  await expect(page.getByRole('tabpanel')).toHaveCount(1);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.getByRole('button', { name: 'Menu: open navigation' }).click();
  await page.getByRole('navigation', { name: 'Mobile navigation' }).getByRole('link', { name: 'Features' }).click();
  await expect(page.getByRole('dialog', { name: 'Site navigation' })).toBeHidden();
});

test('content and download remain visible without JavaScript', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto(baseURL!);
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Download SoNara' }).last()).toBeVisible();
  await expect(page.getByRole('heading', { name: 'A private Android client for YouTube and YouTube Music.' })).toBeVisible();
  await expect(page.getByRole('heading', { name: /place to press play/ })).toBeVisible();
  await expect(page.locator('[data-motion-toggle]')).toBeHidden();
  await context.close();
});

test('reduced motion leaves reveals readable and removes animation', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('./');
  expect(await page.locator('[data-reveal]').evaluateAll((nodes) => nodes.every((node) => getComputedStyle(node).opacity === '1'))).toBe(true);
  expect(await page.locator('[data-product-stage]').evaluate(node => node.getAnimations({ subtree: true }).length)).toBe(0);
  await expect(page.locator('[data-motion-toggle]')).toBeHidden();
});

test('metadata and local assets use the configured project URL', async ({ page }) => {
  await page.goto('./');
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', siteUrl);
  await expect(page.locator('.brand')).toHaveAttribute('href', siteBase);
  const ogImage = await page.locator('meta[property="og:image"]').getAttribute('content');
  expect(ogImage).toBe(new URL('og-image.png', siteUrl).href);
  for (const asset of ['og-image.png', 'favicon.svg', 'robots.txt', 'sitemap-index.xml']) {
    expect((await page.request.get(asset)).ok()).toBe(true);
  }
  const robots = await (await page.request.get('robots.txt')).text();
  expect(robots).toContain(new URL('sitemap-index.xml', siteUrl).href);
  const stylesheetSources = await page.locator('link[rel="stylesheet"]').evaluateAll((links) => links.map((link) => link.getAttribute('href')!));
  expect(stylesheetSources.length).toBeGreaterThan(0);
  for (const src of stylesheetSources) {
    expect(src.startsWith(siteBase)).toBe(true);
    const response = await page.request.get(src);
    expect(response.ok(), `Stylesheet must load: ${src}`).toBe(true);
    expect(response.headers()['content-type']).toContain('text/css');
  }
  const schema = JSON.parse(await page.locator('script[type="application/ld+json"]').textContent() ?? '{}');
  expect(schema.name).toBe('SoNara');
  expect(schema.downloadUrl).toMatch(/^https:\/\/github.com\/fuckyoustan\/SoNara\/releases/);
  await expect(page.locator('.download-primary')).toHaveAttribute('href', schema.downloadUrl);
});

test('missing screenshots get a readable fallback', async ({ page }) => {
  await page.route('**/screenshots/music-player.webp', (route) => route.abort());
  await page.goto('./');
  await expect(page.locator('.hero .hero-screen--music .screenshot-fallback')).toBeVisible();
  await expect(page.locator('.hero .hero-screen--music img')).toBeHidden();
});

test('accessible page in dark mode', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark', reducedMotion: 'reduce' });
  await page.goto('./');
  await page.locator('#changelog').scrollIntoViewIfNeeded();
  const result = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
  expect(result.violations.map(({ id, nodes }) => ({ id, nodes: nodes.map((node) => ({ target: node.target, summary: node.failureSummary })) }))).toEqual([]);
});
