import { test, expect } from '@playwright/test';

const siteUrl = process.env.PUBLIC_SITE_URL || 'https://appsonara.vercel.app/';
const siteBase = new URL(siteUrl).pathname;

test('music spotlight keeps the animated lyrics and progress bar in view', async ({ page }) => {
  await page.goto('./');
  const clip = page.locator('#music video');
  await expect(clip).toHaveAttribute('src', /\/videos\/music-player\.mp4$/);
  for (const width of [320, 390, 1200]) {
    await page.setViewportSize({ width, height: 900 });
    await clip.scrollIntoViewIfNeeded();
    await expect(clip).toBeInViewport({ ratio: 0.99 });
  }
  await expect.poll(() => clip.evaluate((v: HTMLVideoElement) => !v.paused && v.currentTime > 0)).toBe(true);
});

test('the music link lands with the lyric line visible on short screens', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const [width, height] of [[390, 632], [1200, 800]]) {
    await page.setViewportSize({ width, height });
    await page.goto('./#music');
    const clip = page.locator('#music video');
    await expect(clip).toBeInViewport({ ratio: 0.85 });
    await expect(clip).toHaveJSProperty('paused', true);
  }
});

test('three framed phones overlap within the Android download section', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('./');
  const stack = page.locator('#download .screens');
  for (const width of [320, 390, 600, 840, 1200, 1600]) {
    await page.setViewportSize({ width, height: 900 });
    await stack.scrollIntoViewIfNeeded();
    const phones = await stack.evaluate(el => {
      const bounds = el.getBoundingClientRect();
      return Array.from(el.children, frame => {
        const rect = frame.getBoundingClientRect();
        return {
          bezel: frame.clientWidth - (frame.querySelector('img, video')?.clientWidth ?? frame.clientWidth),
          left: rect.left, right: rect.right,
          space: Math.min(rect.left - bounds.left, bounds.right - rect.right,
            rect.top - bounds.top, bounds.bottom - rect.bottom),
        };
      });
    });
    expect(phones).toHaveLength(3);
    for (const phone of phones) {
      expect(phone.bezel).toBeGreaterThan(0);
      expect(phone.space, `clipping at ${width}px`).toBeGreaterThan(0);
    }
    expect(phones[0].right).toBeGreaterThan(phones[1].left);
    expect(phones[2].left).toBeLessThan(phones[1].right);
  }
});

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
