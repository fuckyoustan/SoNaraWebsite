import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { trackHydration, waitForIsland } from './helpers';

const siteUrl = process.env.PUBLIC_SITE_URL || 'https://appsonara.vercel.app/';
const siteBase = new URL(siteUrl).pathname;

for (const width of [320, 390, 600, 840, 1200, 1600]) {
  test(`page works at ${width}px without overflow or broken images`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));
    await page.goto('./');
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await expect(page.locator('.hero-stage .hero-screen')).toHaveCount(2);
    await expect(page.getByRole('link', { name: 'Download SoNara' }).last()).toBeVisible();
    await page.locator('#screenshots').scrollIntoViewIfNeeded();
    const imageSources = await page.locator('img').evaluateAll((images) => [...new Set(images.map((image) => image.getAttribute('src')!))]);
    for (const src of imageSources) {
      expect(src.startsWith(siteBase)).toBe(true);
      const response = await page.request.get(src);
      expect(response.ok(), `Image must load: ${src}`).toBe(true);
      expect(response.headers()['content-type']).toContain('image/');
    }
    expect(await page.evaluate(() => [...document.images].filter((image) => image.complete && image.naturalWidth === 0 && !image.hidden).length)).toBe(0);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
    const missing = await page.locator('a[href^="#"]').evaluateAll((links) => links.filter((link) => !document.getElementById(link.getAttribute('href')!.slice(1))).map((link) => link.getAttribute('href')));
    expect(missing).toEqual([]);
    expect(errors).toEqual([]);
  });
}

test('mobile navigation closes after selection', async ({ page }) => {
  await trackHydration(page);
  await page.goto('./');
  await page.setViewportSize({ width: 390, height: 844 });
  await waitForIsland(page, '.menu-trigger');
  await page.getByRole('button', { name: 'Menu' }).click();
  await page.locator('#sonara-navigation-links').getByRole('link', { name: 'Features' }).click();
  await expect(page.locator('#sonara-navigation-links')).toBeHidden();
});

for (const width of [320, 1280]) {
  test(`section links navigate with motion at ${width}px`, async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.setViewportSize({ width, height: 844 });
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await page.goto('./');
    for (const [container, id] of [['header', 'features'], ['.faq', 'download'], ['footer nav', 'overview'], ['header', 'download']]) {
      if (container === 'header' && width === 320) await page.getByRole('button', { name: 'Menu' }).click();
      await page.locator(`${container} a[href="#${id}"]`).click();
      expect(errors).toEqual([]);
      await expect(page).toHaveURL(new RegExp(`#${id}$`));
      await expect(page.locator(`#${id}`)).toBeInViewport();
      await expect(page.locator(`#${id}`)).toBeFocused();
    }
    expect(errors).toEqual([]);
  });
}

test('keyboard navigation continues in the selected section with reduced motion', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 844 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('./');
  await page.addStyleTag({ content: 'html { font-size: 200%; }' });
  await page.getByRole('button', { name: 'Menu' }).press('Enter');
  await page.locator('header a[href="#screenshots"]').press('Enter');
  await expect(page).toHaveURL(/#screenshots$/);
  await expect(page.locator('#screenshots')).toBeInViewport();
  await expect(page.getByRole('button', { name: 'Previous screenshots' })).toBeDisabled();
  await page.keyboard.press('Tab');
  await expect(page.getByRole('button', { name: 'Next screenshots' })).toBeFocused();
});

test('content and download remain visible without JavaScript', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto(baseURL!);
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Stay for the music.');
  await expect(page.getByRole('link', { name: 'Download SoNara' }).last()).toBeVisible();
  await expect(page.locator('.screen-gallery-controls')).toBeHidden();
  await expect(page.locator('#screenshots a[href$=".webp"]')).toHaveCount(6);
  await expect(page.locator('#privacy')).toContainText('Google account');
  await page.locator('summary').first().click();
  await expect(page.locator('details[open] p')).toContainText('Android 8.0');
  await context.close();
});

test('reduced motion leaves reveals readable and removes animation', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('./');
  expect(await page.locator('main > [data-motion-reveal]').count()).toBe(18);
  expect(await page.locator('[data-motion-reveal]').evaluateAll((nodes) => nodes.every((node) => getComputedStyle(node).opacity === '1'))).toBe(true);
  await expect(page.locator('#screenshots')).toBeVisible();
});

test('metadata and local assets use the configured project URL', async ({ page }) => {
  await page.goto('./');
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', siteUrl);
  await expect(page.locator('.brand')).toHaveAttribute('href', '#overview');
  const ogImage = await page.locator('meta[property="og:image"]').getAttribute('content');
  expect(ogImage).toBe(new URL('og-image.png', siteUrl).href);
  for (const asset of ['og-image.png', 'sonara-logo.png', 'sonara-s-mark.png', 'robots.txt', 'sitemap-index.xml']) {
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

test('accessible page in dark mode', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark', reducedMotion: 'reduce' });
  await page.goto('./');
  await page.locator('#download').scrollIntoViewIfNeeded();
  const result = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
  expect(result.violations.map(({ id, nodes }) => ({ id, nodes: nodes.map((node) => ({ target: node.target, summary: node.failureSummary })) }))).toEqual([]);
});
