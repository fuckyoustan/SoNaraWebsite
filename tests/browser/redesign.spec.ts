import { test, expect } from '@playwright/test';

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
    };
  });
  const ink = parseHex(tokens.ink);
  const text = parseHex(tokens.text);
  const muted = parseHex(tokens.muted);
  const accent = parseHex(tokens.accent);
  const accentInk = parseHex(tokens.accentInk);
  expect(ink, tokens.ink).not.toBeNull();
  expect(text, tokens.text).not.toBeNull();
  expect(muted, tokens.muted).not.toBeNull();
  expect(accent, tokens.accent).not.toBeNull();
  expect(accentInk, tokens.accentInk).not.toBeNull();
  expect(contrast(text!, ink!)).toBeGreaterThanOrEqual(12);
  expect(contrast(muted!, ink!)).toBeGreaterThanOrEqual(6);
  expect(contrast(accent!, ink!)).toBeGreaterThanOrEqual(9);
  expect(contrast(accentInk!, accent!)).toBeGreaterThanOrEqual(8);
});

test('header shows SoNara, four real destinations and no appearance toggle', async ({ page }) => {
  await page.goto('./');
  const brand = (await page.locator('.site-header .brand').innerText()).trim();
  expect(brand).toBe('SoNara');

  const nav = page.locator('.navigation-rail a');
  await expect(nav).toHaveCount(4);
  const labels = (await nav.allInnerTexts()).map(label => label.trim());
  expect(labels).toEqual(['Overview', 'Features', 'Screenshots', 'Download']);

  await expect(page.locator('[data-appearance-open]')).toHaveCount(0);
  await expect(page.locator('footer.site-footer')).toHaveCount(1);
});

test('hero stage is static, names SoNara, keeps the fixed tagline once and uses the resolved download', async ({ page }) => {
  await page.goto('./');

  await expect(page.locator('h1')).toHaveCount(1);
  await expect(page.locator('.hero__logotype')).toHaveText('SoNara');

  const tagline = 'Stay for the music. Watch what you love.';
  const text = await page.locator('body').innerText();
  expect(text.split(tagline).length - 1).toBe(1);

  const equalizer = page.locator('.hero .equalizer');
  await expect(equalizer).toHaveAttribute('aria-hidden', 'true');
  await expect(equalizer.locator('span')).toHaveCount(5);

  const screens = page.locator('.hero__stage .hero-screen');
  await expect(screens).toHaveCount(3);
  await expect(screens.nth(0)).toHaveClass(/hero-screen--music/);
  await expect(screens.nth(1)).toHaveClass(/hero-screen--home/);
  await expect(screens.nth(2)).toHaveClass(/hero-screen--video/);
  await expect(page.locator('.hero-screen--home img')).toHaveAttribute('loading', 'eager');
  await expect(page.locator('.hero-screen--home img')).toHaveAttribute('fetchpriority', 'high');

  const downloadUrl = await page.evaluate(() => {
    const script = document.querySelector('script[type="application/ld+json"]');
    return script ? (JSON.parse(script.textContent ?? '{}').downloadUrl as string) : '';
  });
  expect(downloadUrl).not.toBe('');
  const primaryHref = await page.locator('.hero__actions a').first().getAttribute('href');
  expect(primaryHref).toBe(downloadUrl);
  const actions = (await page.locator('.hero__actions a').allInnerTexts()).map(label => label.trim());
  expect(actions).toEqual(['Download SoNara', 'View source']);

  await expect(page.locator('video, audio')).toHaveCount(0);
});

test('hero stage keeps the document inside a 320px viewport at 200% text', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 720 });
  await page.goto('./');
  const overflow = () => page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(await overflow()).toBeLessThanOrEqual(1);

  await page.addStyleTag({ content: 'html { font-size: 200%; }' });
  expect(await overflow()).toBeLessThanOrEqual(1);
});
