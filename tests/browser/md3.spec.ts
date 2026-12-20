import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { openAppearance, closeAppearance } from './helpers/appearance';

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
