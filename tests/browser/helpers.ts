import type { BrowserContext, Page } from '@playwright/test';

export async function trackHydration(target: Page | BrowserContext) {
  await target.addInitScript(() => {
    const hydrated: string[] = [];
    (window as unknown as { __sonaraHydrated: string[] }).__sonaraHydrated = hydrated;
    document.addEventListener('astro:hydrate', (event) => {
      const island = event.target as Element | null;
      const url = island?.getAttribute?.('component-url');
      if (url) hydrated.push(url);
    }, true);
  });
}

export async function waitForIsland(page: Page, selector: string) {
  const componentUrl = await page.locator(selector).first().evaluate((node) =>
    node.closest('astro-island')?.getAttribute('component-url') ?? null);
  if (!componentUrl) return;
  await page.waitForFunction((url) => {
    const hydrated = (window as unknown as { __sonaraHydrated?: string[] }).__sonaraHydrated ?? [];
    return hydrated.includes(url);
  }, componentUrl);
}
