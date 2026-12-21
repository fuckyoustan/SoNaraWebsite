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
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('./');
  const brand = (await page.locator('.site-header .brand').innerText()).trim();
  expect(brand).toBe('SoNara');

  const nav = page.locator('.site-nav a');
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
  await expect(equalizer).toHaveClass(/is-revealed/);
  await expect(page.locator('#privacy .privacy-marker span')).toHaveCount(5);
  const downloadMarker = page.locator('#download .equalizer');
  await expect(downloadMarker).toHaveAttribute('aria-hidden', 'true');
  await expect(downloadMarker.locator('span')).toHaveCount(5);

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

test('product explainer and feature tracklist explain SoNara before six features', async ({ page }) => {
  await page.goto('./');
  const whatIs = page.locator('#what-is');
  await expect(whatIs).toHaveCount(1);
  const beforeFeatures = await page.evaluate(() => {
    const first = document.querySelector('#what-is');
    const second = document.querySelector('#features');
    return Boolean(first && second && (first.compareDocumentPosition(second) & Node.DOCUMENT_POSITION_FOLLOWING));
  });
  expect(beforeFeatures).toBe(true);
  const lines = whatIs.locator('li');
  await expect(lines).toHaveCount(3);
  for (const statement of await lines.allInnerTexts()) {
    expect(statement.trim().length).toBeGreaterThan(20);
  }

  const rows = page.locator('#features .tracklist__row');
  await expect(rows).toHaveCount(6);
  await expect(rows.nth(0)).toContainText('01');
  await expect(rows.nth(5)).toContainText('06');
  const visiblePanel = page.locator('#features [data-feature-panel]:visible');

  await rows.nth(2).click();
  await expect(rows.nth(2)).toHaveAttribute('aria-selected', 'true');
  await expect(visiblePanel).toHaveCount(1);
  await expect(visiblePanel).toContainText('Recommendations that stay local.');
  await expect(visiblePanel.locator('img')).toHaveAttribute('src', /your-taste\.webp$/);

  await page.evaluate(() => {
    const frames: string[] = [];
    (window as Window & { motionFrames?: string[] }).motionFrames = frames;
    const original = Element.prototype.animate;
    Element.prototype.animate = function (keyframes, options) {
      for (const frame of keyframes as Keyframe[]) if (typeof frame.transform === 'string') frames.push(frame.transform);
      return original.call(this, keyframes, options);
    };
  });
  await rows.nth(4).click();
  await rows.nth(1).click();
  const motionFrames = await page.evaluate(() => (window as Window & { motionFrames?: string[] }).motionFrames ?? []);
  expect(motionFrames.some((frame) => frame.startsWith('translateY'))).toBe(true);
  expect(motionFrames.some((frame) => frame.startsWith('translateX'))).toBe(false);
  await expect(rows.nth(1)).toHaveAttribute('aria-selected', 'true');
  await expect(rows.nth(4)).toHaveAttribute('aria-selected', 'false');
  await expect(visiblePanel).toHaveCount(1);
  await expect(visiblePanel).toContainText('Your music, in motion.');
  await expect(visiblePanel.locator('img')).toHaveAttribute('src', /music-player\.webp$/);

  await expect(page.locator('[data-theme-select], [data-appearance-open]')).toHaveCount(0);
});

test('gallery and native viewer keep six genuine screenshots with dark chrome', async ({ page }) => {
  await page.goto('./');
  const cards = page.locator('.gallery-card');
  await expect(cards).toHaveCount(6);
  const labels = ['Home feed', 'Video player', 'Music player', 'Your taste', 'Your library', 'Shorts'];
  for (let i = 0; i < labels.length; i++) await expect(cards.nth(i)).toContainText(labels[i]);

  const firstSurface = cards.nth(0).locator('.gallery-card__image');
  await firstSurface.scrollIntoViewIfNeeded();
  await expect(firstSurface).toHaveCSS('background-color', 'rgb(29, 32, 37)');
  await expect(firstSurface).toHaveCSS('border-radius', '14px');

  const indicator = page.locator('[data-gallery-indicator]');
  const previous = page.locator('[data-gallery-prev]');
  const next = page.locator('[data-gallery-next]');
  const track = page.locator('[data-gallery-track]');
  await expect(indicator).toHaveText('1 / 6');
  await expect(previous).toBeDisabled();
  await expect(next).toBeEnabled();

  for (let i = 0; i < labels.length; i++) {
    const image = cards.nth(i).locator('img');
    await image.scrollIntoViewIfNeeded();
    await expect.poll(() => image.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
    await expect(image).toHaveCSS('filter', 'none');
  }

  await track.focus();
  await page.keyboard.press('Home');
  await expect(indicator).toHaveText('1 / 6');
  await expect(previous).toBeDisabled();
  await track.focus();
  await page.keyboard.press('End');
  await expect(next).toBeDisabled();
  await expect(previous).toBeEnabled();
  await track.focus();
  await page.keyboard.press('Home');
  await expect(previous).toBeDisabled();

  await cards.nth(0).locator('[data-gallery-item]').click();
  const dialog = page.locator('dialog[data-screenshot-viewer]');
  await expect(dialog).toBeVisible();
  await expect(dialog.locator('[data-viewer-label]')).toHaveText('Home feed');
  await page.keyboard.press('Escape');
  await expect(dialog).not.toBeVisible();
});

test('privacy interlude and download close stay honest and resolved', async ({ page }) => {
  await page.goto('./');
  const downloadUrl = await page.evaluate(() => {
    const script = document.querySelector('script[type="application/ld+json"]');
    return JSON.parse(script?.textContent || '{}').downloadUrl as string;
  });
  const primary = page.locator('#download .download-primary');
  await expect(primary).toHaveCount(1);
  await expect(primary).toHaveAttribute('href', downloadUrl);
  await expect(primary).toContainText('Browse releases');
  const source = page.locator('#download .download-source');
  await expect(source).toHaveCount(1);
  await expect(source).toHaveAttribute('href', 'https://github.com/fuckyoustan/SoNara');
  await expect(source).toContainText('Read the source');

  const stageEffects = await page.evaluate(() => {
    const style = (selector: string, pseudo?: string) => getComputedStyle(document.querySelector(selector)!, pseudo);
    return {
      heroLight: style('.hero__stage', '::before').backgroundImage,
      heroLift: style('.hero-screen--home .hero-screen__art').boxShadow,
      downloadLight: style('.download-panel', '::before').backgroundImage,
      tracklistLift: style('.tracklist__device').boxShadow,
      downloadGlow: style('.download-primary').boxShadow,
      viewerLift: style('dialog[data-screenshot-viewer]').boxShadow,
      heroControlRadius: style('.hero__actions .button--secondary').borderRadius,
      primaryRadius: style('.download-primary').borderRadius,
      panelRadius: style('.download-panel').borderRadius,
    };
  });
  expect(stageEffects.heroLight).toContain('gradient');
  expect(stageEffects.heroLift).not.toBe('none');
  expect(stageEffects.downloadLight).toContain('gradient');
  expect(stageEffects.tracklistLift).toBe('none');
  expect(stageEffects.downloadGlow).toBe('none');
  expect(stageEffects.viewerLift).not.toBe('none');
  expect(stageEffects.heroControlRadius).toBe('8px');
  expect(stageEffects.primaryRadius).toBe('9999px');
  expect(stageEffects.panelRadius).toBe('24px');
  const note = page.locator('#download .download-note');
  await expect(note).toHaveCount(1);
  const hasRelease = (await page.locator('#changelog .release-card', { hasText: 'Latest release' }).count()) > 0;
  if (!hasRelease) await expect(note).toContainText(/published release/i);

  const bodyText = await page.locator('body').innerText();
  expect(bodyText).not.toMatch(/\.apk\b/i);
  expect(bodyText).not.toMatch(/\bv\d+\.\d+/i);

  const privacy = await page.locator('#privacy').innerText();
  expect(privacy.length).toBeGreaterThan(80);
  expect(privacy).not.toMatch(/certified|military-grade|bank-level|unhackable|end-to-end encrypted/i);
});

test('copy stays concrete and free of hype or leftover appearance wording', async ({ page }) => {
  await page.goto('./');
  const bodyText = await page.locator('body').innerText();
  for (const phrase of ['seamless', 'revolutionary', 'AI-powered', 'next-generation']) {
    expect(bodyText.toLowerCase()).not.toContain(phrase.toLowerCase());
  }
  expect(bodyText).not.toContain('\u2014');
  await expect(page.locator('#what-is li')).toHaveCount(3);
  await expect(page.locator('#features .tracklist__row')).toHaveCount(6);
  const panels = page.locator('#features [data-feature-panel]');
  await expect(panels).toHaveCount(6);
  const copy = await panels.evaluateAll((nodes) => nodes.map((node) => ({
    title: node.querySelector('h3')?.textContent?.trim() || '',
    body: node.querySelector('.tracklist__copy > p:not(.eyebrow)')?.textContent?.trim() || '',
  })));
  for (const item of copy) {
    expect(item.title.length).toBeGreaterThan(4);
    expect(item.body.length).toBeGreaterThan(20);
  }
  expect(bodyText).not.toMatch(/appearance/i);
  const alts = await page.locator('img').evaluateAll((images) => images.map((image) => (image as HTMLImageElement).alt));
  for (const alt of alts) expect(alt).not.toMatch(/appearance/i);
});

test('header is a centered top navigation within the 1200px shell', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('./');
  const position = await page.locator('.site-header').evaluate((node) => getComputedStyle(node).position);
  expect(['static', 'relative']).toContain(position);
  const shell = await page.locator('.site-header__inner').boundingBox();
  const viewport = page.viewportSize()!;
  expect(shell!.width).toBeLessThanOrEqual(1200);
  expect(Math.abs((shell!.x + shell!.width / 2) - viewport.width / 2)).toBeLessThanOrEqual(24);
  const nav = page.locator('.site-nav a');
  await expect(nav).toHaveCount(4);
  const labels = (await nav.allInnerTexts()).map(label => label.trim());
  expect(labels).toEqual(['Overview', 'Features', 'Screenshots', 'Download']);
  await expect(page.locator('.navigation-rail')).toHaveCount(0);

  const mark = page.locator('.site-header .brand img');
  await expect(mark).toHaveCount(1);
  await expect(mark).toHaveAttribute('src', /logo\.png$/);
  await expect(mark).toHaveAttribute('alt', '');
  await expect(mark).toHaveAttribute('width', '370');
  await expect(page.locator('.site-footer img')).toHaveCount(1);
});

test('scroll progress hairline tracks page position', async ({ page }) => {
  await page.goto('./');
  await expect(page.locator('.page-progress')).toHaveCount(1);
  await expect(page.locator('.page-progress')).toHaveCSS('position', 'fixed');
  await expect(page.locator('.page-progress')).toHaveCSS('height', '2px');
  await expect(page.locator('.page-progress [data-page-progress]')).toHaveCSS('background-color', 'rgb(242, 182, 76)');
  const initial = await page.locator('.page-progress [data-page-progress]').evaluate((node) => getComputedStyle(node).transform);
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await expect.poll(() => page.locator('.page-progress [data-page-progress]').evaluate((node) => getComputedStyle(node).transform)).not.toBe(initial);
});

test('mobile header still opens the native navigation sheet', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('./');
  await expect(page.locator('[data-mobile-menu-open]')).toBeVisible();
  await expect(page.locator('.site-nav')).toBeHidden();
  await page.locator('[data-mobile-menu-open]').click();
  const dialog = page.getByRole('dialog', { name: 'Site navigation' });
  await expect(dialog).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(page.locator('[data-mobile-menu-open]')).toBeFocused();
});

test('hero is a rounded particle stage with three real screens', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('./');
  const panel = page.locator('.hero__panel');
  await expect(panel).toHaveCount(1);
  await expect(panel).toHaveCSS('border-radius', '24px');
  await expect(panel).toHaveCSS('border-top-width', '1px');
  await expect(panel).toHaveCSS('border-top-color', 'rgb(43, 47, 54)');
  await expect(panel).toHaveCSS('overflow', 'hidden');

  const canvas = page.locator('.hero__panel canvas');
  await expect(canvas).toHaveCount(1);
  await expect(canvas).toHaveAttribute('aria-hidden', 'true');
  await expect(canvas).toHaveCSS('pointer-events', 'none');
  await expect(canvas).toHaveAttribute('data-particle-state', 'running', { timeout: 10000 });
  const painted = await canvas.evaluate((node) => new Promise<number>((resolve) => {
    requestAnimationFrame(() => requestAnimationFrame(() => {
      const element = node as HTMLCanvasElement;
      const data = element.getContext('2d')!.getImageData(0, 0, element.width, element.height).data;
      let alpha = 0;
      for (let i = 3; i < data.length; i += 4 * 97) alpha += data[i];
      resolve(alpha);
    }));
  }));
  expect(painted).toBeGreaterThan(0);

  const classes = await page.locator('.hero .hero-screen').evaluateAll((nodes) => nodes.map((node) => node.className));
  expect(classes).toEqual(['hero-screen hero-screen--music', 'hero-screen hero-screen--home', 'hero-screen hero-screen--video']);
  await expect(page.locator('.hero-screen--home img')).toHaveAttribute('loading', 'eager');
  await expect(page.locator('.hero-screen--home img')).toHaveAttribute('fetchpriority', 'high');

  const text = await page.locator('body').innerText();
  expect(text.split('Stay for the music. Watch what you love.').length - 1).toBe(1);
  const actions = page.locator('.hero__actions a');
  expect((await actions.allInnerTexts()).map((label) => label.trim())).toEqual(['Download SoNara', 'View source']);
});

test('hero particles pause offscreen and stay static for reduced motion', async ({ page }) => {
  await page.goto('./');
  const canvas = page.locator('.hero__panel canvas');
  await expect(canvas).toHaveAttribute('data-particle-state', 'running', { timeout: 10000 });
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await expect(canvas).toHaveAttribute('data-particle-state', 'paused', { timeout: 5000 });
  await page.evaluate(() => window.scrollTo(0, 0));
  await expect(canvas).toHaveAttribute('data-particle-state', 'running', { timeout: 5000 });
});

test('hero particles stay still under reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('./');
  const canvas = page.locator('.hero__panel canvas');
  await expect(canvas).toHaveAttribute('data-particle-state', 'static', { timeout: 10000 });
  const checksum = () => canvas.evaluate((node) => {
    const element = node as HTMLCanvasElement;
    const data = element.getContext('2d')!.getImageData(0, 0, element.width, element.height).data;
    let alpha = 0;
    let hash = 0;
    for (let i = 3; i < data.length; i += 4 * 53) {
      alpha += data[i];
      hash = (hash * 31 + data[i]) | 0;
    }
    return { alpha, hash };
  });
  const first = await checksum();
  expect(first.alpha).toBeGreaterThan(0);
  await page.waitForTimeout(400);
  const second = await checksum();
  expect(second.hash).toBe(first.hash);
  await expect(page.locator('[data-motion-toggle]')).toBeHidden();
});

test('visitors can pause and resume the hero particle motion', async ({ page }) => {
  await page.goto('./');
  const canvas = page.locator('.hero__panel canvas');
  await expect(canvas).toHaveAttribute('data-particle-state', 'running', { timeout: 10000 });
  const pause = page.getByRole('button', { name: 'Pause motion' });
  await expect(pause).toBeVisible();
  await pause.click();
  await expect(canvas).toHaveAttribute('data-particle-state', 'paused');
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await page.waitForTimeout(150);
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(400);
  await expect(canvas).toHaveAttribute('data-particle-state', 'paused');
  const play = page.getByRole('button', { name: 'Play motion' });
  await play.click();
  await expect(canvas).toHaveAttribute('data-particle-state', 'running', { timeout: 5000 });
  await expect(page.getByRole('button', { name: 'Pause motion' })).toBeVisible();
});

test('particle layer does not block interactive elements', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('./');
  await expect(page.locator('.hero__panel canvas')).toHaveAttribute('data-particle-state', 'running', { timeout: 10000 });
  const download = page.locator('.hero__actions a').first();
  const box = (await download.boundingBox())!;
  const hit = await page.evaluate(({ x, y }) => {
    const element = document.elementFromPoint(x, y);
    return element?.closest('a')?.textContent?.trim() ?? element?.tagName ?? '';
  }, { x: box.x + box.width / 2, y: box.y + box.height / 2 });
  expect(hit).toContain('Download SoNara');
  await expect(page.locator('.hero__panel canvas')).toHaveCSS('touch-action', 'auto');
  await expect(page.locator('.hero__panel')).toHaveCSS('touch-action', 'auto');
  const before = await page.evaluate(() => window.scrollY);
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2 + 60);
  await page.mouse.wheel(0, 400);
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(before);
});

test('sections use the centered editorial rhythm without copied reference content', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('./');
  const viewport = page.viewportSize()!;
  for (const selector of ['#what-is h2', '#features h2', '#screenshots h2', '#changelog h2']) {
    const heading = page.locator(selector);
    await expect(heading).toHaveCSS('text-align', 'center');
    const box = (await heading.boundingBox())!;
    expect(Math.abs(box.x + box.width / 2 - viewport.width / 2)).toBeLessThanOrEqual(24);
  }
  const tracklist = page.locator('.tracklist');
  await expect(tracklist).toHaveCSS('border-radius', '24px');
  await expect(tracklist).toHaveCSS('border-top-width', '1px');
  await expect(tracklist).toHaveCSS('border-top-color', 'rgb(43, 47, 54)');
  const privacy = page.locator('.privacy-layout');
  await expect(privacy).toHaveCSS('border-radius', '24px');
  await expect(privacy).toHaveCSS('border-top-width', '1px');
  const panel = page.locator('#download .download-panel');
  await expect(panel).toHaveCSS('border-radius', '24px');
  const wash = await panel.evaluate((node) => getComputedStyle(node, '::before').backgroundImage);
  expect(wash).toContain('gradient');
  await expect(page.locator('#download .equalizer span')).toHaveCount(5);
  const text = await page.locator('body').innerText();
  expect(text).not.toMatch(/\b(Integrations|Replay|Apple Music|TV)\b/);
});

test('gallery shelf bleeds to viewport edges while cards align to the shell', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('./');
  const viewport = page.viewportSize()!;
  const shelf = page.locator('.gallery-shelf');
  const shelfBox = (await shelf.boundingBox())!;
  expect(shelfBox.x).toBeLessThanOrEqual(1);
  expect(shelfBox.width).toBeGreaterThanOrEqual(viewport.width - 1);
  const mask = await shelf.evaluate((node) => {
    const style = getComputedStyle(node);
    return `${style.maskImage} ${(style as CSSStyleDeclaration & { webkitMaskImage?: string }).webkitMaskImage ?? ''}`;
  });
  expect(mask).toContain('gradient');
  const container = (await page.locator('#screenshots .container').first().boundingBox())!;
  const firstCard = (await page.locator('.gallery-card').first().boundingBox())!;
  expect(Math.abs(firstCard.x - container.x)).toBeLessThanOrEqual(2);
  const track = page.locator('[data-gallery-track]');
  const metrics = await track.evaluate((node) => ({ scrollWidth: node.scrollWidth, clientWidth: node.clientWidth, scrollLeft: node.scrollLeft }));
  expect(metrics.scrollWidth).toBeGreaterThan(metrics.clientWidth);
  await page.locator('[data-gallery-next]').click();
  await expect.poll(() => track.evaluate((node) => node.scrollLeft)).toBeGreaterThan(metrics.scrollLeft + 10);
});

test('compact footer keeps every real destination', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('./');
  const footer = page.locator('footer.site-footer');
  const top = footer.locator('.site-footer__top');
  await expect(top).toHaveCSS('display', 'flex');
  await expect(top).toHaveCSS('flex-wrap', 'wrap');
  await expect(footer.locator('.site-footer__brand')).toContainText('SoNara');
  const links = footer.locator('.site-footer__links a');
  await expect(links).toHaveCount(5);
  const hrefs = await links.evaluateAll((nodes) => nodes.map((node) => (node as HTMLAnchorElement).getAttribute('href') ?? ''));
  for (const href of hrefs) expect(href).toMatch(/^(https:\/\/|#)/);
  const brandBox = (await footer.locator('.site-footer__brand').boundingBox())!;
  const linksBox = (await footer.locator('.site-footer__links').boundingBox())!;
  expect(Math.abs((brandBox.y + brandBox.height / 2) - (linksBox.y + linksBox.height / 2))).toBeLessThanOrEqual(16);
  await page.setViewportSize({ width: 390, height: 844 });
  expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(1);
  await expect(links).toHaveCount(5);
});

test('hero particle state returns to running after resize', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('./');
  const canvas = page.locator('.hero__panel canvas');
  await expect(canvas).toHaveAttribute('data-particle-state', 'running', { timeout: 10000 });
  const before = await canvas.evaluate((node) => (node as HTMLCanvasElement).width);
  await page.setViewportSize({ width: 1200, height: 860 });
  await expect.poll(() => canvas.evaluate((node) => (node as HTMLCanvasElement).width), { timeout: 5000 }).not.toBe(before);
  await expect(canvas).toHaveAttribute('data-particle-state', 'running', { timeout: 5000 });
});

test('enlarged text keeps the header intact and the hero title on one line', async ({ page }) => {
  const lineCount = (selector: string) => page.locator(selector).evaluate((node) => {
    const range = document.createRange();
    range.selectNodeContents(node);
    return range.getClientRects().length;
  });
  await page.setViewportSize({ width: 320, height: 720 });
  await page.goto('./');
  await page.addStyleTag({ content: 'html { font-size: 200%; }' });
  await expect.poll(() => lineCount('.brand span')).toBe(1);
  await expect.poll(() => lineCount('.menu-trigger span:not(.material-icon)')).toBe(1);
  await expect.poll(() => lineCount('#hero-title')).toBe(1);
  const compactHeader = (await page.locator('.site-header').boundingBox())!;
  expect(compactHeader.height).toBeLessThanOrEqual(340);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(1);

  await page.setViewportSize({ width: 960, height: 900 });
  for (const link of await page.locator('.site-nav a').all()) {
    const rangeLines = await link.evaluate((node) => {
      const range = document.createRange();
      range.selectNodeContents(node);
      return range.getClientRects().length;
    });
    expect(rangeLines).toBe(1);
  }
  const wideHeader = (await page.locator('.site-header').boundingBox())!;
  expect(wideHeader.height).toBeLessThanOrEqual(300);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(1);
});
