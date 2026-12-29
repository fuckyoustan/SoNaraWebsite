import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { trackHydration, waitForIsland } from './helpers';

test('homepage sections appear in order with real previews', async ({ page }) => {
  await page.goto('./');
  const sections = page.locator('main [data-motion-reveal]');
  expect(await sections.evaluateAll(nodes => nodes.map(node => node.className))).toEqual([
    'navigation-and-wallet-hero', 'explore-ethereum', 'send-receive-and-swap', 'wallet-capabilities',
    'nft-experience', 'watch-wallets', 'understand-wallet-activity', 'wallet-security',
    'onboarding-and-wallet', 'details-and-real-time', 'protect-your-assets',
    'organise-your-wallet', 'see-everything-clearly', 'friends-of-family', 'frequently-asked-questions',
    'explore-family-download-call', 'footer',
  ].map(folder => `${folder}-root`));
  await expect(sections.nth(1).locator('figure')).toHaveCount(5);
  await expect(sections.nth(2).locator('figcaption')).toHaveText(['Video player', 'Music player', 'Shorts']);
  await expect(sections.nth(8).locator('figcaption')).toHaveText(['Home feed', 'Your library', 'Your taste']);
  await expect(page.locator('main')).not.toContainText(/wallet|Ethereum|NFT|Family/i);
});

for (const [width, height] of [[390, 844], [408, 632], [1200, 844]]) {
  test(`playback heading follows the four features and stops before the gallery at ${width}x${height}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('./');
    await page.evaluate(() => document.fonts.ready.then(() => undefined));
    const title = page.getByRole('heading', { name: 'Playback and personalization' });
    const features = page.locator('.details article');
    await expect(features).toHaveCount(4);
    for (const feature of await features.all()) {
      await feature.evaluate(el => el.scrollIntoView({ block: 'center' }));
      const heading = (await title.boundingBox())!;
      expect(heading.y).toBeGreaterThanOrEqual(-1);
      expect(heading.y + heading.height).toBeLessThanOrEqual(height + 1);
      const item = (await feature.boundingBox())!;
      expect(heading.x + heading.width <= item.x + 1 || heading.y + heading.height <= item.y + 1).toBe(true);
    }
    await page.locator('#screenshots').evaluate(el => window.scrollBy(0, el.getBoundingClientRect().top));
    await expect(title).not.toBeInViewport();
  });
}

const releases = 'https://github.com/fuckyoustan/SoNara/releases';
for (const build of ['universal', 'arm64', 'none']) {
  test(`download uses ${build} when available and leaves Browse releases alone`, async ({ page }) => {
    const asset = (name: string) => ({ name, browser_download_url: `${releases}/download/test/${name}` });
    const assets = build === 'none' ? [] : [asset('arm64.apk')];
    if (build === 'universal') assets.push(asset('universal.apk'));
    await page.route('https://api.github.com/**', route => route.fulfill({ json: [
      { prerelease: true, assets: [asset('nightly.apk')] },
      { draft: true, assets: [asset('draft.apk')] },
      { prerelease: false, draft: false, assets },
    ] }));
    await page.route(`${releases}**`, route => route.fulfill({ status: 204 }));
    await page.goto('./');
    const links = page.locator('[data-download-url]');
    await expect(links).toHaveCount(3);
    const requested = page.waitForRequest(req => req.url().startsWith(releases));
    await page.locator('#overview').getByRole('link', { name: 'Download SoNara' }).click();
    const expected = build === 'none' ? releases : asset(`${build}.apk`).browser_download_url;
    expect((await requested).url()).toBe(expected);
    for (const link of await links.all()) await expect(link).toHaveAttribute('href', expected);
    const browse = page.getByRole('link', { name: /Browse releases/ });
    await expect(browse).toHaveCount(2);
    for (const link of await browse.all()) {
      await expect(link).toHaveAttribute('href', releases);
      expect(await link.getAttribute('download')).toBeNull();
    }
  });
}

test('gallery keyboard controls reach both ends', async ({ page }) => {
  await trackHydration(page);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('./');
  const track = page.locator('.screen-gallery-track');
  await track.scrollIntoViewIfNeeded();
  await waitForIsland(page, '.screen-gallery-controls');
  for (const [key, number] of [['ArrowRight', '2'], ['End', '6'], ['ArrowLeft', '5'], ['Home', '1']]) {
    await track.press(key);
    await expect(page.locator('.screen-gallery-controls [aria-live]')).toHaveText(`${number} / 6`);
  }
});

test('gallery selection opens the visible screenshot with Enter', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 844 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('./');
  await page.addStyleTag({ content: 'html { font-size: 200%; }' });
  const gallery = page.locator('#screenshots');
  await gallery.scrollIntoViewIfNeeded();
  await expect(gallery.getByRole('button', { name: 'Previous screenshots' })).toBeDisabled();
  await gallery.getByRole('link', { name: 'Open Home feed screenshot' }).press('ArrowRight');
  await expect(gallery.locator('[aria-live]')).toHaveText('2 / 6');
  const popup = page.waitForEvent('popup');
  await page.keyboard.press('Enter');
  await expect(await popup).toHaveURL(/screenshots\/video-player\.webp$/);
  await expect(gallery.getByRole('link', { name: 'Open Video player screenshot' })).toBeFocused();
});

for (const width of [320, 960, 1280]) {
  test(`controls fit at ${width}px with 200% text`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('./');
    await page.addStyleTag({ content: 'html { font-size: 200%; }' });
    if (width === 320) await page.getByRole('button', { name: 'Menu' }).click();
    const overflow = await page.locator('main :is(a, button, summary):visible').evaluateAll(nodes => nodes
      .filter(node => !node.closest('.screen-gallery-track'))
      .filter(node => node.getBoundingClientRect().left < 0 || node.getBoundingClientRect().right > innerWidth)
      .map(node => node.textContent));
    expect(overflow).toEqual([]);
    const oversized = await page.locator('.wordmark, .hero-stage').evaluateAll(nodes => nodes
      .filter(node => node.scrollWidth > node.clientWidth + 1)
      .map(node => node.className));
    expect(oversized).toEqual([]);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)).toBe(true);
  });
}

test('touch opens the original screenshot', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  const page = await context.newPage();
  await page.goto(baseURL!);
  const popup = page.waitForEvent('popup');
  await page.locator('.screen-card-image').first().tap();
  await expect(await popup).toHaveURL(/screenshots\/home\.webp$/);
  await context.close();
});

test('preview videos play in view, pause offscreen and stay still with reduced motion', async ({ browser, baseURL }) => {
  const playing = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  const page = await playing.newPage();
  await page.goto(baseURL!);
  const heroVideo = page.locator('.hero-stage video').first();
  await expect.poll(() => heroVideo.evaluate((video: HTMLVideoElement) => video.paused)).toBe(false);
  const heroSrc = await heroVideo.getAttribute('src');
  const media = await page.request.get(heroSrc!);
  expect(media.ok()).toBe(true);
  expect(media.headers()['content-type']).toContain('video/mp4');
  await page.locator('#download').scrollIntoViewIfNeeded();
  await expect.poll(() => heroVideo.evaluate((video: HTMLVideoElement) => video.paused)).toBe(true);
  await playing.close();

  const reduced = await browser.newContext({ viewport: { width: 1280, height: 900 }, reducedMotion: 'reduce' });
  const reducedPage = await reduced.newPage();
  await reducedPage.goto(baseURL!);
  await reducedPage.waitForTimeout(800);
  await expect.poll(() => reducedPage.locator('.hero-stage video').first()
    .evaluate((video: HTMLVideoElement) => video.paused)).toBe(true);
  await expect(reducedPage.locator('#screenshots video')).toHaveCount(0);
  await expect(reducedPage.locator('#screenshots a[href$=".webp"]')).toHaveCount(6);
  await reduced.close();
});

test('FAQ answers expand by keyboard and pass accessibility checks', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('./');
  const rows = page.locator('details');
  await expect(rows).toHaveCount(3);
  for (const row of await rows.all()) {
    await expect(row.locator('p')).toBeHidden();
    await row.locator('summary').press('Enter');
    await expect(row.locator('p')).toBeVisible();
  }
  const result = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
  expect(result.violations.map(v => [v.id, v.nodes.map(node => node.target)])).toEqual([]);
});
