import { test, expect } from '@playwright/test';
import { trackHydration, waitForIsland } from './helpers';

type Rgb = [number, number, number];

function parseHex(value: string): Rgb | null {
  const hex = value.trim().replace('#', '');
  if (!/^[0-9a-f]{6}$/i.test(hex)) return null;
  return [parseInt(hex.slice(0, 2), 16), parseInt(hex.slice(2, 4), 16), parseInt(hex.slice(4, 6), 16)];
}

function channel(value: number): number {
  const c = value / 255;
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
}

function luminance([r, g, b]: Rgb): number {
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

function contrast(a: Rgb, b: Rgb): number {
  const [high, low] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (high + 0.05) / (low + 0.05);
}

test('stage foundation uses dark ink, Sora and accessible contrast', async ({ page }) => {
  await page.goto('./');
  const background = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  expect(background).toBe('rgb(16, 17, 20)');

  const family = await page.evaluate(() => getComputedStyle(document.body).fontFamily);
  expect(family).toContain('Sora');

  const tokens = await page.evaluate(() => {
    const styles = getComputedStyle(document.documentElement);
    const read = (name: string) => styles.getPropertyValue(name).trim();
    return {
      ink: read('--sonara-ink-0'),
      text: read('--sonara-text'),
      muted: read('--sonara-text-muted'),
      accent: read('--sonara-accent'),
      accentInk: read('--sonara-accent-ink'),
      accentStrong: read('--sonara-accent-strong'),
    };
  });
  const ink = parseHex(tokens.ink);
  const text = parseHex(tokens.text);
  const muted = parseHex(tokens.muted);
  const accent = parseHex(tokens.accent);
  const accentInk = parseHex(tokens.accentInk);
  const accentStrong = parseHex(tokens.accentStrong);
  expect(ink, tokens.ink).not.toBeNull();
  expect(text, tokens.text).not.toBeNull();
  expect(muted, tokens.muted).not.toBeNull();
  expect(accent, tokens.accent).not.toBeNull();
  expect(accentInk, tokens.accentInk).not.toBeNull();
  expect(accentStrong, tokens.accentStrong).not.toBeNull();
  expect(contrast(text!, ink!)).toBeGreaterThanOrEqual(12);
  expect(contrast(muted!, ink!)).toBeGreaterThanOrEqual(6);
  expect(contrast(accent!, ink!)).toBeGreaterThanOrEqual(8);
  // Primary buttons use crimson background with accent-ink label text.
  expect(contrast(accentInk!, accentStrong!)).toBeGreaterThanOrEqual(4.5);
});

test('header shows the SoNara brand, real destinations and no appearance toggle', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('./');
  const brand = page.locator('.sonara-header .brand');
  await expect(brand).toHaveAccessibleName('SoNara overview');
  await expect(brand.locator('.brand__mark')).toHaveAttribute('src', /sonara-s-mark\.png$/);
  await expect(brand.locator('.brand__word')).toHaveText('oNara');
  await expect(brand.locator('.brand__full-name')).toHaveText('SoNara');

  const nav = page.locator('#sonara-navigation-links a');
  await expect(nav).toHaveCount(5);
  const labels = (await nav.allInnerTexts()).map(label => label.trim());
  expect(labels).toEqual(['Overview', 'Features', 'Screenshots', 'Download', 'Get SoNara']);

  await expect(page.locator('[data-appearance-open]')).toHaveCount(0);
  await expect(page.locator('footer.sonara-footer')).toHaveCount(1);
});

test('hero names SoNara, keeps the fixed tagline once and uses the resolved download', async ({ page }) => {
  await page.goto('./');

  await expect(page.locator('h1')).toHaveCount(1);
  await expect(page.locator('#overview h1')).toContainText('Stay for the music.');

  const tagline = 'Stay for the music. Watch what you love.';
  const text = (await page.locator('body').innerText()).replace(/\s+/g, ' ');
  expect(text.split(tagline).length - 1).toBe(1);

  const screens = page.locator('.hero-stage .hero-screen');
  await expect(screens).toHaveCount(3);
  await expect(screens.nth(1).locator('img')).toHaveAttribute('loading', 'eager');

  const downloadUrl = await page.evaluate(() => {
    const script = document.querySelector('script[type="application/ld+json"]');
    return script ? (JSON.parse(script.textContent ?? '{}').downloadUrl as string) : '';
  });
  expect(downloadUrl).not.toBe('');
  const primaryHref = await page.locator('.hero-actions a').first().getAttribute('href');
  expect(primaryHref).toBe(downloadUrl);
  const actions = (await page.locator('.hero-actions a').allInnerTexts()).map(label => label.trim());
  expect(actions).toEqual(['Download SoNara', 'View the source']);

  await expect(page.locator('video, audio')).toHaveCount(0);
});

test('hero keeps the document inside a 320px viewport at 200% text', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 720 });
  await page.goto('./');
  const overflow = () => page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(await overflow()).toBeLessThanOrEqual(1);

  await page.addStyleTag({ content: 'html { font-size: 200%; }' });
  expect(await overflow()).toBeLessThanOrEqual(1);
});

test('feature carousel explains SoNara with real feature slides', async ({ page }) => {
  await trackHydration(page);
  await page.goto('./');
  await page.locator('#features').scrollIntoViewIfNeeded();
  await waitForIsland(page, '.carousel-frame');
  const features = page.locator('#features');
  await expect(features).toHaveCount(1);
  await expect(features.locator('#feature-carousel-title')).toContainText('Made for the way you watch and listen.');

  const slides = features.locator('.feature-slide');
  await expect(slides).toHaveCount(6);
  await expect(slides.nth(0)).toContainText('01');
  await expect(slides.nth(5)).toContainText('06');

  const visibleSlide = features.locator('.feature-slide[aria-hidden="false"]');
  await expect(visibleSlide).toHaveCount(1);

  await features.getByRole('button', { name: 'Show Recommendations that stay local.' }).click();
  await expect(features.getByRole('button', { name: 'Show Recommendations that stay local.' })).toHaveAttribute('aria-current', 'true');
  await expect(features.locator('.feature-slide[aria-hidden="false"]')).toContainText('Recommendations that stay local.');

  await features.getByRole('button', { name: 'Show Your music, in motion.' }).click();
  await expect(features.locator('.feature-slide[aria-hidden="false"]')).toContainText('Your music, in motion.');

  await expect(page.locator('[data-theme-select], [data-appearance-open]')).toHaveCount(0);
});

test('screen gallery keeps genuine screenshots with dark chrome', async ({ page }) => {
  await trackHydration(page);
  await page.goto('./');
  const cards = page.locator('.screen-card');
  await expect(cards).toHaveCount(6);
  const labels = ['Home feed', 'Video player', 'Music player', 'Your taste', 'Your library', 'Shorts'];
  for (let i = 0; i < labels.length; i++) await expect(cards.nth(i)).toContainText(labels[i]);

  const firstImage = cards.nth(0).locator('img');
  await firstImage.scrollIntoViewIfNeeded();
  await waitForIsland(page, '.screen-gallery-controls');
  await expect.poll(() => firstImage.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);

  const indicator = page.locator('.screen-gallery-controls span[aria-live]');
  const previous = page.getByRole('button', { name: 'Previous screenshots', exact: true });
  const next = page.getByRole('button', { name: 'Next screenshots', exact: true });
  await expect(indicator).toHaveText('1 / 6');
  await expect(previous).toBeDisabled();
  await expect(next).toBeEnabled();

  await next.click();
  await expect(indicator).toHaveText('2 / 6');
  await previous.click();
  await expect(indicator).toHaveText('1 / 6');

  await expect(cards.nth(0).locator('.screen-card-image')).toHaveAttribute('aria-label', 'Open Home feed screenshot');
});

test('privacy and download sections stay honest and resolved', async ({ page }) => {
  await page.goto('./');
  const downloadUrl = await page.evaluate(() => {
    const script = document.querySelector('script[type="application/ld+json"]');
    return JSON.parse(script?.textContent || '{}').downloadUrl as string;
  });
  const primary = page.locator('#download .download-primary');
  await expect(primary).toHaveCount(1);
  await expect(primary).toHaveAttribute('href', downloadUrl);
  await expect(primary).toContainText('Browse releases');
  const source = page.locator('#download .download-source');
  await expect(source).toHaveCount(1);
  await expect(source).toHaveAttribute('href', 'https://github.com/fuckyoustan/SoNara');
  await expect(source).toContainText('Read the source');

  const bodyText = await page.locator('body').innerText();
  expect(bodyText).not.toMatch(/\.apk\b/i);
  expect(bodyText).not.toMatch(/\bv\d+\.\d+/i);

  const privacy = await page.locator('#privacy').innerText();
  expect(privacy.length).toBeGreaterThan(80);
  expect(privacy).not.toMatch(/certified|military-grade|bank-level|unhackable|end-to-end encrypted/i);
});

test('copy stays concrete and free of hype or leftover appearance wording', async ({ page }) => {
  await page.goto('./');
  const bodyText = await page.locator('body').innerText();
  for (const phrase of ['seamless', 'revolutionary', 'AI-powered', 'next-generation']) {
    expect(bodyText.toLowerCase()).not.toContain(phrase.toLowerCase());
  }
  await expect(page.locator('#features .feature-slide')).toHaveCount(6);
  expect(bodyText).not.toMatch(/appearance/i);
  const alts = await page.locator('img').evaluateAll((images) => images.map((image) => (image as HTMLImageElement).alt));
  for (const alt of alts) expect(alt).not.toMatch(/appearance/i);
});

test('header is a compact top navigation within the shell', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('./');
  const position = await page.locator('.sonara-header').evaluate((node) => getComputedStyle(node).position);
  expect(['static', 'relative']).toContain(position);
  const header = (await page.locator('.sonara-header').boundingBox())!;
  const viewport = page.viewportSize()!;
  expect(header.width).toBeLessThanOrEqual(viewport.width);
  expect(Math.abs((header.x + header.width / 2) - viewport.width / 2)).toBeLessThanOrEqual(24);
  const nav = page.locator('#sonara-navigation-links a');
  await expect(nav).toHaveCount(5);
  await expect(page.locator('.navigation-rail')).toHaveCount(0);

  const mark = page.locator('.sonara-header .brand__mark');
  await expect(mark).toHaveCount(1);
  await expect(mark).toHaveAttribute('src', /sonara-s-mark\.png$/);
  await expect(mark).toHaveAttribute('alt', '');
  await expect(page.locator('footer.sonara-footer img')).toHaveCount(1);
});

test('scroll progress hairline tracks page position', async ({ page }) => {
  await page.goto('./');
  await expect(page.locator('.page-progress')).toHaveCount(1);
  await expect(page.locator('.page-progress')).toHaveCSS('position', 'fixed');
  await expect(page.locator('.page-progress')).toHaveCSS('height', '2px');
  await expect(page.locator('.page-progress [data-page-progress]')).toHaveCSS('background-color', 'rgb(255, 138, 128)');
  const initial = await page.locator('.page-progress [data-page-progress]').evaluate((node) => getComputedStyle(node).transform);
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await expect.poll(() => page.locator('.page-progress [data-page-progress]').evaluate((node) => getComputedStyle(node).transform)).not.toBe(initial);
});

test('mobile header still opens the navigation menu', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('./');
  const trigger = page.locator('.menu-trigger');
  await expect(trigger).toBeVisible();
  await expect(page.locator('#sonara-navigation-links')).toBeHidden();
  await trigger.click();
  await expect(page.locator('#sonara-navigation-links')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.locator('#sonara-navigation-links')).toBeHidden();
  await expect(trigger).toBeFocused();
});

test('footer keeps every real destination', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('./');
  const footer = page.locator('footer.sonara-footer');
  await expect(footer.locator('.footer-brand')).toContainText('oNara');
  const links = footer.locator('.footer-nav a, .footer-project-links a');
  await expect(links).toHaveCount(9);
  const hrefs = await links.evaluateAll((nodes) => nodes.map((node) => (node as HTMLAnchorElement).getAttribute('href') ?? ''));
  for (const href of hrefs) expect(href).toMatch(/^(https:\/\/|#)/);
  await page.setViewportSize({ width: 390, height: 844 });
  expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(1);
  await expect(links).toHaveCount(9);
});