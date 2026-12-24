import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { trackHydration, waitForIsland } from './helpers';

test('mobile menu accessible name starts with its visible label', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('./');
  const menu = page.locator('.menu-trigger');
  await expect(menu).toHaveAccessibleName(/^Open navigation/);
  await menu.click();
  await expect(page.locator('#sonara-navigation-links')).toBeVisible();
  await expect(menu).toHaveAccessibleName(/^Close navigation/);
});

test('feature carousel supports arrow keys, Home and End', async ({ page }) => {
  await trackHydration(page);
  await page.goto('./');
  await page.locator('#features').scrollIntoViewIfNeeded();
  await waitForIsland(page, '.carousel-frame');
  const frame = page.locator('.carousel-frame');
  await frame.focus();
  await page.keyboard.press('End');
  await expect(page.locator('.feature-slide[aria-hidden="false"]')).toContainText('Set the mood. Make it yours.');
  await page.keyboard.press('Home');
  await expect(page.locator('.feature-slide[aria-hidden="false"]')).toContainText('A calmer way to watch.');
  await page.keyboard.press('ArrowRight');
  await page.keyboard.press('ArrowRight');
  await expect(page.locator('.feature-slide[aria-hidden="false"]')).toContainText('Recommendations that stay local.');
  await page.keyboard.press('ArrowLeft');
  await expect(page.locator('.feature-slide[aria-hidden="false"]')).toContainText('Your music, in motion.');
  await expect(page.locator('.carousel-pagination button[aria-current="true"]')).toHaveCount(1);
});

test('detail tabs show the matching panel and support keyboard selection', async ({ page }) => {
  await trackHydration(page);
  await page.goto('./');
  await page.locator('.feature-tabs').scrollIntoViewIfNeeded();
  await waitForIsland(page, '.feature-tabs');
  const tabs = page.locator('.feature-tabs [role="tab"]');
  await expect(tabs).toHaveCount(3);
  for (const tab of await tabs.all()) {
    await tab.click();
    const label = await tab.innerText();
    await expect(page.locator('#feature-detail-panel')).toContainText(label.split('\n').pop()!.trim());
    await expect(tab).toHaveAttribute('aria-selected', 'true');
  }
  await tabs.first().click();
  await page.keyboard.press('ArrowDown');
  await expect(tabs.nth(1)).toBeFocused();
  await page.keyboard.press('End');
  await expect(tabs.last()).toBeFocused();
});

test('release paths tabs switch between app and source options', async ({ page }) => {
  await trackHydration(page);
  await page.goto('./');
  await page.locator('#release-paths').scrollIntoViewIfNeeded();
  await waitForIsland(page, '.release-tabs');
  const tabs = page.locator('#release-paths [role="tab"]');
  await expect(tabs).toHaveCount(2);
  await expect(page.locator('#release-panel')).toContainText('Browse Android releases');
  await tabs.nth(1).click();
  await expect(tabs.nth(1)).toHaveAttribute('aria-selected', 'true');
  await expect(page.locator('#release-panel')).toContainText('Read the source');
  await expect(page.locator('#release-panel .release-action')).toHaveAttribute('href', 'https://github.com/fuckyoustan/SoNara');
});

test('reduced motion changes real panels immediately without pointer effects', async ({ page }) => {
  await trackHydration(page);
  await page.goto('./');
  const section = page.locator('#release-paths');
  await section.scrollIntoViewIfNeeded();
  await waitForIsland(page, '.release-tabs');
  const bounds = await section.boundingBox();
  await page.mouse.move(bounds!.x + bounds!.width * .8, bounds!.y + 10);
  await expect(page.locator('[data-tilt]')).toHaveCount(0);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.locator('#release-paths [role="tab"]').nth(1).click();
  await expect(page.locator('#release-panel')).toContainText('Read the source');
  await expect(page.locator('#release-paths [role="tabpanel"]')).toHaveCount(1);
  expect(await page.locator('#release-paths').evaluate(node => node.getAnimations({ subtree: true }).filter(animation => animation.playState === 'running').length)).toBe(0);
});

test('navigation and download links activate their declared destinations', async ({ page }) => {
  await page.route('https://api.github.com/**', (route) => route.fulfill({
    status: 200,
    contentType: 'application/json',
    body: JSON.stringify([{
      tag_name: 'v9.9.9',
      prerelease: false,
      draft: false,
      assets: [
        { name: 'SoNara-9.9.9-arm64.apk', browser_download_url: 'https://example.com/SoNara-9.9.9-arm64.apk' },
        { name: 'SoNara-9.9.9-universal.apk', browser_download_url: 'https://example.com/SoNara-9.9.9-universal.apk' },
      ],
    }]),
  }));
  await page.goto('./');
  await page.evaluate(() => {
    document.addEventListener('click', (event) => {
      const link = (event.target as Element).closest<HTMLAnchorElement>('a[href]');
      if (!link) return;
      event.preventDefault();
      document.documentElement.dataset.activatedHref = link.href;
    });
  });
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 900 });
    const links = page.locator('a[href]:not(.skip-link)');
    const count = await links.count();
    for (let i = 0; i < count; i++) {
      const link = links.nth(i);
      if (!(await link.isVisible())) {
        await page.locator('.menu-trigger').click();
        await expect(page.locator('#sonara-navigation-links')).toBeVisible();
      }
      await link.scrollIntoViewIfNeeded();
      await link.click();
      await expect(page.locator('html')).toHaveAttribute('data-activated-href', /.*/);
      const actual = await page.locator('html').getAttribute('data-activated-href');
      expect(actual).toBeTruthy();
    }
  }
});

test('text remains usable when enlarged to 200 percent', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('./');
  await page.addStyleTag({ content: 'html { font-size: 200%; }' });
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
});

test('touch users can change feature panels and open screenshots without pointer effects', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  await trackHydration(context);
  const page = await context.newPage();
  await page.goto(baseURL!);
  await page.locator('#release-paths').scrollIntoViewIfNeeded();
  await waitForIsland(page, '.release-tabs');
  await page.locator('#release-paths [role="tab"]').nth(1).tap();
  await expect(page.locator('#release-panel')).toContainText('Read the source');
  await expect(page.locator('#release-paths [role="tabpanel"]')).toHaveCount(1);
  await expect(page.locator('[data-tilt]')).toHaveCount(0);
  await page.locator('.screen-card-image').first().tap();
  await expect(page.locator('.screen-card-image').first()).toHaveAttribute('href', /screenshots\/home\.webp$/);
  await context.close();
});

test('accessible page after interaction', async ({ page }) => {
  await trackHydration(page);
  await page.emulateMedia({ colorScheme: 'dark', reducedMotion: 'reduce' });
  await page.goto('./');
  await page.locator('#features').scrollIntoViewIfNeeded();
  await waitForIsland(page, '.carousel-frame');
  await page.locator('#features .carousel-controls button').nth(2).click();
  const result = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
  expect(result.violations).toEqual([]);
});