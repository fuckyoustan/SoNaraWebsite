import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { openAppearance, closeAppearance } from './helpers/appearance';

test('immersive hero has two panes on wide screens and one genuine device', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto('./');
  const copy = await page.locator('.hero__intro').boundingBox();
  const preview = await page.locator('[data-product-stage]').boundingBox();
  expect(copy!.x + copy!.width).toBeLessThanOrEqual(preview!.x + 1);
  await expect(page.locator('.hero .device')).toHaveCount(1);
  await expect(page.locator('.hero img[fetchpriority="high"]')).toHaveAttribute('src', /music-player.webp$/);
  await expect(page.locator('[data-nav-rail]')).toBeVisible();
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(page.locator('[data-nav-rail]')).toBeHidden();
  const compactCopy = await page.locator('.hero__intro').boundingBox();
  const compactPreview = await page.locator('[data-product-stage]').boundingBox();
  expect(compactPreview!.y).toBeGreaterThanOrEqual(compactCopy!.y + compactCopy!.height);
});

test('navigation sheet follows real anchors, closes and restores focus', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('./');
  const trigger = page.locator('[data-mobile-menu-open]');
  await trigger.click();
  const dialog = page.getByRole('dialog', { name: 'Site navigation' });
  await expect(dialog).toBeVisible();
  for (const label of ['Overview', 'Features', 'Screenshots', 'Download']) {
    const link = dialog.getByRole('link', { name: label, exact: true });
    const href = await link.getAttribute('href');
    expect(await page.locator(href!).count()).toBe(1);
  }
  await dialog.getByRole('link', { name: 'Features', exact: true }).click();
  await expect(page).toHaveURL(/#features$/);
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();
  await trigger.click();
  await page.keyboard.press('Escape');
  await expect(trigger).toBeFocused();
  await trigger.click();
  await page.mouse.click(2, 2);
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();
});

test('rapid selections keep the final real panel and a stable hero footprint', async ({ page }) => {
  await page.goto('./');
  const stage = page.locator('[data-product-stage]');
  const before = await stage.boundingBox();
  await page.evaluate(() => {
    for (const value of ['video', 'music', 'video']) document.querySelector<HTMLButtonElement>(`[data-preview="${value}"]`)!.click();
    for (const value of ['music', 'privacy', 'library']) document.querySelector<HTMLButtonElement>(`[data-feature-tab="${value}"]`)!.click();
  });
  await page.evaluate(async () => { await Promise.allSettled(document.getAnimations().map(animation => animation.finished)); });
  await expect(page.locator('[data-preview-panel]:visible')).toHaveCount(1);
  await expect(page.locator('[data-preview-panel="video"]')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Preview video' })).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByRole('tabpanel')).toHaveCount(1);
  await expect(page.locator('[data-feature-panel="library"]')).toBeVisible();
  await expect(page.locator('[data-feature-tab="library"]')).toHaveAttribute('aria-selected', 'true');
  expect(await page.locator('[data-feature-panel]:not([hidden])').evaluateAll(nodes => nodes.every(node => !(node as HTMLElement).inert))).toBe(true);
  const after = await stage.boundingBox();
  expect(Math.abs(after!.height - before!.height)).toBeLessThanOrEqual(1);
  await expect(page.locator('[data-tilt]')).toHaveCount(0);
});

test('rail follows native scrolling without moving focus', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('./');
  const link = page.locator('[data-nav-rail]').getByRole('link', { name: 'Overview', exact: true });
  await link.focus();
  await page.locator('#screenshots').scrollIntoViewIfNeeded();
  await expect(page.locator('[data-nav-rail]').getByRole('link', { name: 'Screenshots', exact: true })).toHaveAttribute('aria-current', 'location');
  await expect(link).toBeFocused();
  expect(new URL(page.url()).hash).toBe('');
});

test('compact enlarged and short screens keep navigation and appearance reachable', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 480 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('./');
  await page.addStyleTag({ content: 'html { font-size: 200%; }' });
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  await page.locator('[data-mobile-menu-open]').click();
  const nav = page.getByRole('dialog', { name: 'Site navigation' });
  expect(await nav.evaluate(node => node.scrollWidth - node.clientWidth)).toBeLessThanOrEqual(1);
  await nav.getByRole('link', { name: 'Download', exact: true }).focus();
  await page.keyboard.press('Enter');
  await expect(nav).toBeHidden();
  const appearance = await openAppearance(page);
  await appearance.getByRole('button', { name: 'Clay website accent' }).focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('html')).toHaveAttribute('data-accent', 'clay');
  expect(await appearance.evaluate(node => node.scrollWidth - node.clientWidth)).toBeLessThanOrEqual(1);
  await page.keyboard.press('Escape');
  await page.getByRole('button', { name: 'Preview video' }).click();
  expect(await stageAnimations(page)).toBe(0);
});

async function stageAnimations(page: import('@playwright/test').Page) {
  return page.locator('[data-product-stage]').evaluate(node => node.getAnimations({ subtree: true }).filter(animation => animation.playState === 'running').length);
}

test('MD3 appearance opens with Jade, real type roles and returns focus', async ({ page }) => {
  await page.goto('./');
  const trigger = page.locator('[data-appearance-open]:visible').first();
  const dialog = await openAppearance(page);
  await expect(dialog.getByRole('button', { name: 'Jade website accent' })).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('body')).toHaveCSS('font-family', /Roboto Flex/);
  expect(await page.locator('html').evaluate(node => {
    const css = getComputedStyle(node);
    return ['--md-sys-color-secondary-container', '--md-sys-typescale-headline-large-size'].every(name => css.getPropertyValue(name).trim());
  })).toBe(true);
  for (const button of await dialog.locator('button').all()) await expect(button).toHaveCSS('border-top-width', '0px');
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();
});

test('legacy Sage migrates to Jade and valid appearance survives reload', async ({ page }) => {
  await page.addInitScript(() => {
    if (!sessionStorage.getItem('seeded')) {
      localStorage.setItem('sonara-accent', 'sage'); localStorage.setItem('sonara-theme', 'dark'); sessionStorage.setItem('seeded', 'yes');
    }
  });
  await page.goto('./');
  await expect(page.locator('html')).toHaveAttribute('data-accent', 'jade');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  const dialog = await openAppearance(page);
  await dialog.getByRole('button', { name: 'Clay website accent' }).click();
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-accent', 'clay');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
});

test('unknown and blocked storage do not block real appearance controls', async ({ page }) => {
  await page.addInitScript(() => { localStorage.setItem('sonara-accent', 'unknown'); localStorage.setItem('sonara-theme', 'unknown'); });
  await page.goto('./');
  await expect(page.locator('html')).toHaveAttribute('data-accent', 'jade');
  await expect(page.locator('html')).not.toHaveAttribute('data-theme');
  await page.addInitScript(() => {
    Object.defineProperty(Storage.prototype, 'getItem', { value() { throw new Error('blocked'); } });
    Object.defineProperty(Storage.prototype, 'setItem', { value() { throw new Error('blocked'); } });
  });
  await page.reload();
  const dialog = await openAppearance(page);
  await dialog.getByRole('combobox', { name: 'Theme', exact: true }).selectOption('dark');
  await dialog.getByRole('button', { name: 'Lavender website accent' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await expect(page.locator('html')).toHaveAttribute('data-accent', 'lavender');
});

test('browser chrome follows the actual effective surface across themes and accents', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light', reducedMotion: 'reduce' });
  await page.goto('./');
  const dialog = await openAppearance(page);
  for (const theme of ['dark', 'light', 'system']) {
    await dialog.getByRole('combobox', { name: 'Theme', exact: true }).selectOption(theme);
    for (const accent of ['Jade', 'Lavender', 'Clay']) {
      await dialog.getByRole('button', { name: `${accent} website accent` }).click();
      await expect.poll(() => page.evaluate(() => {
        const actual = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')!.content;
        const probe = document.createElement('div'); probe.style.backgroundColor = actual; document.body.append(probe);
        const same = getComputedStyle(probe).backgroundColor === getComputedStyle(document.body).backgroundColor; probe.remove(); return same;
      })).toBe(true);
    }
  }
  await page.emulateMedia({ colorScheme: 'dark' });
  await expect.poll(() => page.locator('body').evaluate(node => getComputedStyle(node).colorScheme)).toBe('dark');
});

test('all MD3 theme and accent pairs pass settled page and appearance dialog checks', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('./');
  for (const theme of ['light', 'dark']) {
    for (const accent of ['Jade', 'Lavender', 'Clay']) {
      const dialog = await openAppearance(page);
      await dialog.getByRole('combobox', { name: 'Theme', exact: true }).selectOption(theme);
      await dialog.getByRole('button', { name: `${accent} website accent` }).click();
      expect((await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze()).violations, `${theme}/${accent}/dialog`).toEqual([]);
      await closeAppearance(page);
      expect((await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze()).violations, `${theme}/${accent}/page`).toEqual([]);
    }
  }
});
