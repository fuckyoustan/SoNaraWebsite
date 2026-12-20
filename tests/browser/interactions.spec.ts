import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { openAppearance, closeAppearance } from './helpers/appearance';

test('palettes work without light-dark CSS function support', async ({ page }) => {
  await page.goto('./');
  await page.evaluate(() => {
    const removeUnsupportedColors = (rules: CSSRuleList) => {
      for (const rule of rules) {
        if (rule instanceof CSSStyleRule) {
          for (const property of [...rule.style]) {
            if (rule.style.getPropertyValue(property).includes('light-dark(')) rule.style.removeProperty(property);
          }
        } else if (rule instanceof CSSGroupingRule) removeUnsupportedColors(rule.cssRules);
      }
    };
    for (const sheet of document.styleSheets) removeUnsupportedColors(sheet.cssRules);
  });
  await openAppearance(page);
  const appearance = page.getByRole('combobox', { name: 'Theme' });
  await appearance.selectOption('light');
  const light = await page.locator('body').evaluate(node => getComputedStyle(node).backgroundColor);
  expect(light).toBe('rgb(244, 251, 248)');
  await appearance.selectOption('dark');
  await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(14, 21, 19)');
  await appearance.selectOption('system');
  await page.emulateMedia({ colorScheme: 'dark' });
  await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(14, 21, 19)');
  await page.emulateMedia({ colorScheme: 'light' });
  await expect(page.locator('body')).toHaveCSS('background-color', light);
});

test('touch movement never tilts the phone on a hybrid device', async ({ page }) => {
  await page.goto('./');
  expect(await page.evaluate(() => matchMedia('(pointer: fine)').matches)).toBe(true);
  const stage = page.locator('[data-product-stage]');
  await stage.dispatchEvent('pointermove', { pointerType: 'mouse', clientX: 100, clientY: 100 });
  await expect.poll(() => page.locator('[data-tilt]').evaluate((node) => node.style.getPropertyValue('--tilt-y'))).not.toBe('');
  await stage.dispatchEvent('pointermove', { pointerType: 'touch', clientX: 150, clientY: 150 });
  await expect.poll(() => page.locator('[data-tilt]').evaluate((node) => node.style.getPropertyValue('--tilt-y'))).toBe('');
});

test('obsolete screenshot events cannot change the selected image state', async ({ page }) => {
  let releaseImage!: () => void;
  const pendingImage = new Promise<void>((resolve) => { releaseImage = resolve; });
  await page.route('**/video-player.webp?viewer-loading', async (route) => {
    await pendingImage;
    await route.continue();
  });
  await page.goto('./');
  await page.getByRole('link', { name: 'Enlarge Home feed' }).click();
  const dialog = page.getByRole('dialog');
  await expect(dialog.locator('img')).toBeVisible();
  await page.evaluate(() => {
    const oldImage = document.querySelector('[data-viewer-image]')!;
    (window as Window & { dispatchOldScreenshotEvent?: (type: string) => void }).dispatchOldScreenshotEvent = (type) => oldImage.dispatchEvent(new Event(type));
    const nextLink = document.querySelectorAll<HTMLAnchorElement>('[data-gallery-item]')[1];
    nextLink.href += '?viewer-loading';
  });
  try {
    const requested = page.waitForRequest('**/video-player.webp?viewer-loading');
    await dialog.getByRole('button', { name: 'Next screenshot', exact: true }).click();
    await requested;
    for (const event of ['load', 'error']) {
      await page.evaluate((type) => (window as Window & { dispatchOldScreenshotEvent?: (type: string) => void }).dispatchOldScreenshotEvent?.(type), event);
      await expect(dialog.locator('img')).toHaveAttribute('src', /video-player.webp\?viewer-loading$/);
      await expect(dialog.locator('img')).not.toHaveAttribute('hidden');
      await expect(dialog.getByRole('status')).toHaveText('Loading screenshot...');
      await expect(dialog.getByRole('status')).toBeVisible();
    }
  } finally { releaseImage(); }
  await expect.poll(() => dialog.locator('img').evaluate((node) => (node as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
  await expect(dialog.getByRole('status')).toBeHidden();
});

test('mobile menu accessible name starts with its visible label', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('./');
  const menu = page.locator('.mobile-nav summary');
  await expect(menu).toHaveAccessibleName(/^Menu\b.*open/i);
  await menu.click();
  await expect(menu).toHaveAccessibleName(/^Menu\b.*close/i);
});

test('appearance changes the actual palette and persists across reloads', async ({ page }) => {
  await page.goto('./');
  await openAppearance(page);
  const appearance = page.getByRole('combobox', { name: 'Theme' });
  await appearance.selectOption('light');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  const light = await page.locator('body').evaluate((node) => getComputedStyle(node).backgroundColor);
  await page.reload();
  await openAppearance(page);
  await expect(appearance).toHaveValue('light');
  await appearance.selectOption('dark');
  const dark = await page.locator('body').evaluate((node) => getComputedStyle(node).backgroundColor);
  expect(dark).not.toBe(light);
  await appearance.selectOption('system');
  await expect(page.locator('html')).not.toHaveAttribute('data-theme');
});

test('preview buttons switch genuine music and video screens without fake playback', async ({ page }) => {
  await page.goto('./');
  await page.getByRole('button', { name: 'Preview video' }).click();
  await expect(page.getByRole('button', { name: 'Preview video' })).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('[data-preview-panel="video"]')).toBeVisible();
  await expect(page.locator('[data-preview-panel="music"]')).toBeHidden();
  await expect(page.locator('[data-preview-panel="video"] img')).toHaveAttribute('src', /video-player.webp$/);
  await page.getByRole('button', { name: 'Preview music' }).focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('[data-preview-panel="music"]')).toBeVisible();
});

test('screenshot dialog opens, changes images with arrow keys, and restores focus', async ({ page }) => {
  await page.goto('./');
  const shot = page.getByRole('link', { name: 'Enlarge Home feed' });
  await shot.click();
  const dialog = page.getByRole('dialog', { name: 'App screenshots' });
  await expect(dialog).toBeVisible();
  const first = await dialog.locator('img').getAttribute('src');
  await page.keyboard.press('ArrowRight');
  await expect(dialog.locator('img')).not.toHaveAttribute('src', first!);
  await expect(dialog.locator('[data-viewer-count]')).toHaveText('2 / 6');
  const result = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
  expect(result.violations).toEqual([]);
  await page.keyboard.press('Escape');
  await expect(dialog).not.toBeVisible();
  await expect(shot).toBeFocused();
});

test('gallery next and previous controls move the screenshot strip', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('./');
  const gallery = page.locator('[data-gallery-track]');
  await page.getByRole('button', { name: 'Next screenshots', exact: true }).click();
  await expect.poll(() => gallery.evaluate((node) => node.scrollLeft)).toBeGreaterThan(10);
  await page.getByRole('button', { name: 'Previous screenshots', exact: true }).click();
  await expect.poll(() => gallery.evaluate((node) => node.scrollLeft)).toBeLessThan(2);
});

test('appearance and previews still work when local storage is blocked', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(Storage.prototype, 'getItem', { value: () => { throw new Error('Storage disabled'); } });
    Object.defineProperty(Storage.prototype, 'setItem', { value: () => { throw new Error('Storage disabled'); } });
  });
  await page.goto('./');
  await openAppearance(page);
  await page.getByRole('combobox', { name: 'Theme' }).selectOption('dark');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await closeAppearance(page);
  await page.getByRole('button', { name: 'Preview video' }).click();
  await expect(page.locator('[data-preview-panel="video"]')).toBeVisible();
});

test('all feature choices show the matching panel and support Home and End', async ({ page }) => {
  await page.goto('./');
  const tabs = page.getByRole('tab');
  for (const tab of await tabs.all()) {
    await tab.click();
    const panel = page.locator(`#${await tab.getAttribute('aria-controls')}`);
    await expect(panel).toBeVisible();
    await expect(tab).toHaveAttribute('aria-selected', 'true');
  }
  await page.keyboard.press('Home');
  await expect(tabs.first()).toBeFocused();
  await page.keyboard.press('End');
  await expect(tabs.last()).toBeFocused();
});

test('phone responds to a fine pointer and stops under reduced motion', async ({ page }) => {
  await page.goto('./');
  const stage = page.locator('[data-product-stage]');
  const phone = page.locator('[data-tilt]');
  await stage.scrollIntoViewIfNeeded();
  const bounds = await stage.boundingBox();
  await page.mouse.move(bounds!.x + bounds!.width * .8, bounds!.y + 10);
  await expect.poll(() => phone.evaluate((node) => node.style.getPropertyValue('--tilt-y'))).not.toBe('');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect.poll(() => phone.evaluate((node) => node.style.getPropertyValue('--tilt-y'))).toBe('');
  await page.mouse.move(bounds!.x + 20, bounds!.y + 20);
  await expect(phone).toHaveCSS('transform', 'none');
});

test('dialog buttons navigate in both directions and show a recoverable image error', async ({ page }) => {
  await page.route('**/screenshots/home.webp', (route) => route.abort());
  await page.goto('./');
  await page.getByRole('link', { name: 'Enlarge Home feed' }).click();
  const dialog = page.getByRole('dialog');
  await expect(dialog.getByRole('status')).toContainText('could not load');
  await dialog.getByRole('button', { name: 'Next screenshot', exact: true }).click();
  await expect(dialog.locator('img')).toBeVisible();
  await expect(dialog.locator('[data-viewer-count]')).toHaveText('2 / 6');
  await dialog.getByRole('button', { name: 'Previous screenshot', exact: true }).click();
  await expect(dialog.locator('[data-viewer-count]')).toHaveText('1 / 6');
  await dialog.getByRole('button', { name: 'Close', exact: true }).click();
  await expect(dialog).not.toBeVisible();
});

test('mobile menu supports Escape and every visible control has a touch target', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 844 });
  await page.goto('./');
  await page.getByRole('button', { name: 'Menu: open navigation' }).click();
  await expect(page.getByRole('button', { name: 'Menu: close navigation' })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('button', { name: 'Menu: open navigation' })).toBeFocused();
  const tooSmall = await page.locator('a[href], button, select, summary').evaluateAll((nodes) => nodes.filter((node) => {
    const bounds = node.getBoundingClientRect();
    return node.checkVisibility({ visibilityProperty: true }) && bounds.width > 0 && bounds.height > 0 && (bounds.height < 43.5 || bounds.width < 43.5);
  }).map((node) => ({ text: node.textContent, height: node.getBoundingClientRect().height, width: node.getBoundingClientRect().width })));
  expect(tooSmall).toEqual([]);
});

test('every gallery image opens its corresponding full view', async ({ page }) => {
  await page.goto('./');
  const shots = page.locator('[data-gallery-item]');
  for (const shot of await shots.all()) {
    const source = await shot.getAttribute('href');
    await shot.click();
    const dialog = page.getByRole('dialog');
    await expect(dialog.locator('img')).toHaveAttribute('src', new URL(source!, page.url()).href);
    await expect(dialog.locator('img')).toBeVisible();
    await dialog.getByRole('button', { name: 'Close', exact: true }).click();
  }
});

test('gallery controls indicate when there are no more screenshots in a direction', async ({ page }) => {
  await page.goto('./');
  const previous = page.getByRole('button', { name: 'Previous screenshots', exact: true });
  const next = page.getByRole('button', { name: 'Next screenshots', exact: true });
  await expect(previous).toBeDisabled();
  await expect(next).toBeEnabled();
  await page.locator('[data-gallery-track]').evaluate((node) => { node.scrollLeft = node.scrollWidth; });
  await expect(next).toBeDisabled();
  await expect(previous).toBeEnabled();
});

test('navigation and download links activate their declared destinations', async ({ page }) => {
  await page.goto('./');
  await page.evaluate(() => {
    document.addEventListener('click', (event) => {
      const link = (event.target as Element).closest<HTMLAnchorElement>('a[href]');
      if (!link || link.hasAttribute('data-gallery-item')) return;
      event.preventDefault();
      document.documentElement.dataset.activatedHref = link.href;
    });
  });
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 900 });
    if (width === 390) await page.getByRole('button', { name: 'Menu: open navigation' }).click();
    const links = await page.locator('a[href]:visible:not([data-gallery-item]):not(.skip-link)').elementHandles();
    for (const link of links) {
      // Mobile navigation closes on selection; reopen it before its next link.
      if (await link.evaluate((node) => !!(node as Element).closest('.mobile-nav'))) {
        await page.locator('.mobile-nav').evaluate((node) => { (node as HTMLDetailsElement).open = true; });
      }
      const href = await link.evaluate((node) => (node as HTMLAnchorElement).href);
      await link.click();
      await expect(page.locator('html')).toHaveAttribute('data-activated-href', href);
    }
  }
});

test('text remains usable when enlarged to 200 percent', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('./');
  await page.addStyleTag({ content: 'html { font-size: 200%; }' });
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await page.getByRole('link', { name: 'Enlarge Home feed' }).click();
  const dialog = page.getByRole('dialog');
  expect(await dialog.evaluate((node) => node.scrollWidth - node.clientWidth)).toBeLessThanOrEqual(1);
  await dialog.getByRole('button', { name: 'Close', exact: true }).click();
});

test('touch users can change previews and open screenshots without pointer effects', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  const page = await context.newPage();
  await page.goto(baseURL!);
  await page.getByRole('button', { name: 'Preview video' }).tap();
  await expect(page.locator('[data-preview-panel="video"]')).toBeVisible();
  expect(await page.locator('[data-tilt]').evaluate((node) => node.style.getPropertyValue('--tilt-y'))).toBe('');
  await page.getByRole('link', { name: 'Enlarge Home feed' }).tap();
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.getByRole('button', { name: 'Close', exact: true }).tap();
  await context.close();
});
