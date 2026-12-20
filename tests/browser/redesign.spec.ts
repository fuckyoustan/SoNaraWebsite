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
