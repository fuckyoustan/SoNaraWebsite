import { test, expect } from '@playwright/test';

const siteUrl = process.env.PUBLIC_SITE_URL || 'https://appsonara.vercel.app/';
const siteBase = new URL(siteUrl).pathname;

test('music spotlight uses the static screenshot in the original panel', async ({ page }) => {
  await page.goto('./');
  const still = page.locator('#music img');
  await expect(still).toHaveAttribute('src', /\/screenshots\/music-player\.webp$/);
  await expect(page.locator('#music video')).toHaveCount(0);
  const panelStyle = await page.locator('#music .panel').evaluate(el => getComputedStyle(el).aspectRatio);
  expect(panelStyle.replace(/\s+/g, ' ')).toContain('466 / 530');
  await still.scrollIntoViewIfNeeded();
  const widthRatio = await still.evaluate((v: HTMLImageElement) => {
    const panel = v.closest('.panel')!.getBoundingClientRect();
    return v.getBoundingClientRect().width / panel.width;
  });
  expect(widthRatio, 'music spotlight keeps the original 70% framing').toBeLessThan(0.8);
});

test('Inside SoNara Music panel shows the static screenshot', async ({ page }) => {
  await page.goto('./');
  const card = page.locator('.explore figure').filter({ hasText: 'Follow the lyrics as the track plays.' });
  await expect(card).toHaveCount(1);
  const still = card.locator('img');
  await expect(still).toHaveAttribute('src', /\/screenshots\/music-player\.webp$/);
  await expect(card.locator('video')).toHaveCount(0);
  await card.scrollIntoViewIfNeeded();
  const framing = await still.evaluate((v: HTMLImageElement) => {
    const style = getComputedStyle(v);
    return { objectFit: style.objectFit, objectPosition: style.objectPosition };
  });
  expect(framing.objectFit).toBe('cover');
  expect(Number(framing.objectPosition.split(' ')[1]?.replace('%', '')), 'lyric focus position').toBeLessThanOrEqual(45);
});

test('preview videos appear only in the hero and the Android download section', async ({ page }) => {
  await page.goto('./');
  await expect(page.locator('.hero-stage video')).toHaveCount(2);
  await expect(page.locator('#download video')).toHaveCount(3);
  await expect(page.locator('video[data-preview-video]')).toHaveCount(5);
});

test('Home plays in the center Android phone and stays a screenshot in the gallery', async ({ page }) => {
  await page.goto('./');
  await expect(page.locator('#screenshots img').first()).toHaveAttribute('src', `${siteBase}screenshots/home.webp`);
  const home = page.locator('#download .phone').nth(1).locator('video');
  await expect(home).toHaveAttribute('src', `${siteBase}videos/home.mp4`);
  await expect(home).toHaveAttribute('poster', `${siteBase}videos/home-poster.webp`);
  await home.scrollIntoViewIfNeeded();
  await expect.poll(() => home.evaluate((v: HTMLVideoElement) =>
    v.muted && v.loop && !v.paused && v.currentTime > 0)).toBe(true);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(home).toHaveJSProperty('paused', true);
});

test('music spotlight stays a static screenshot with reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('./');
  await expect(page.locator('#music img')).toBeVisible();
  await expect(page.locator('#music video')).toHaveCount(0);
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
