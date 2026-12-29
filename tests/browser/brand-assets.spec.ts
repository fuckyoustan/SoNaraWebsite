import { test, expect } from '@playwright/test';

const siteUrl = process.env.PUBLIC_SITE_URL || 'https://appsonara.vercel.app/';
const siteBase = new URL(siteUrl).pathname;

test('gallery displays all six full-resolution SoNara screens at their native ratio', async ({ page }) => {
  await page.goto('./');
  const images = page.locator('#screenshots .screen-card-image img');
  await expect(images).toHaveCount(6);
  for (const image of await images.all()) {
    await image.scrollIntoViewIfNeeded();
    const size = await image.evaluate(async (img: HTMLImageElement) => {
      await img.decode();
      return [img.naturalWidth, img.naturalHeight, img.clientWidth, img.clientHeight];
    });
    expect(size.slice(0, 2)).toEqual([1080, 2384]);
    expect(Math.abs(size[3] - size[2] * 2384 / 1080)).toBeLessThan(2);
  }
});

for (const width of [320, 390]) {
  test(`composed header and footer wordmark stays usable at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('./');

    const header = page.locator('.sonara-header .brand');
    const footer = page.locator('.footer-brand');

    for (const brand of [header, footer]) {
      await expect(brand).toHaveAccessibleName(/SoNara/);
      await expect(brand).toContainText('oNara');
    }

    for (const mark of ['.sonara-header .brand .brand__mark', '.footer-brand .footer-brand__mark']) {
      const markSrc = await page.locator(mark).getAttribute('src');
      expect(markSrc).toContain('sonara-s-mark.png');
      const response = await page.request.get(markSrc!);
      expect(response.ok(), `Wordmark mark must load: ${markSrc}`).toBe(true);
      expect(response.headers()['content-type']).toContain('image/');
    }

    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  });
}

test('standalone logo and favicon use the owner-supplied artwork', async ({ page }) => {
  await page.goto('./');

  await expect(page.locator('link[rel="icon"]')).toHaveAttribute('href', `${siteBase}sonara-logo.png`);
  await expect(page.locator('link[rel="icon"]')).toHaveAttribute('type', 'image/png');

  const featureMark = page.locator('#privacy img');
  await expect(featureMark).toHaveAttribute('src', `${siteBase}sonara-logo.png`);

  for (const asset of ['sonara-logo.png', 'sonara-s-mark.png']) {
    const response = await page.request.get(asset);
    expect(response.ok(), `Asset must load: ${asset}`).toBe(true);
    expect(response.headers()['content-type']).toContain('image/');
  }
});
