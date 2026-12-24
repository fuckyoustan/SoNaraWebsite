/** Point `[data-download-url]` links at the latest stable APK, preferring a
 *  universal build and falling back to arm64. When no stable release exists
 *  (or GitHub is unreachable) the link keeps its original href, so the
 *  fallback is the plain releases page. Resolved lazily on first click so
 *  pre-click hrefs stay stable; no rebuild needed on new releases. */

const RELEASES_API = 'https://api.github.com/repos/fuckyoustan/SoNara/releases?per_page=10';

interface ReleaseAsset { name: string; browser_download_url: string }
interface Release { prerelease: boolean; draft: boolean; assets: ReleaseAsset[] }

function pickAssetUrl(release: Release): string | null {
  const apks = release.assets.filter((asset) => /\.apk$/i.test(asset.name));
  const preferred = apks.find((asset) => /universal/i.test(asset.name))
    ?? apks.find((asset) => /arm64|armv8/i.test(asset.name))
    ?? apks[0];
  return preferred?.browser_download_url ?? null;
}

async function latestStableApkUrl(): Promise<string | null> {
  try {
    const response = await fetch(RELEASES_API, {
      headers: { Accept: 'application/vnd.github+json' },
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) return null;
    const releases: Release[] = await response.json();
    if (!Array.isArray(releases)) return null;
    const stable = releases.find((release) => !release.prerelease && !release.draft);
    return stable ? pickAssetUrl(stable) : null;
  } catch {
    return null;
  }
}

let resolving: Promise<string | null> | null = null;
let applied = false;

function resolveOnce(): Promise<string | null> {
  if (!resolving) {
    resolving = latestStableApkUrl().then((url) => {
      for (const anchor of document.querySelectorAll<HTMLAnchorElement>('a[data-download-url]')) {
        anchor.href = url ?? anchor.dataset.downloadUrl ?? anchor.href;
        if (url) anchor.setAttribute('download', '');
      }
      applied = true;
      return url;
    });
  }
  return resolving;
}

export function initDownloadLinks(root: Document = document): void {
  const links = Array.from(root.querySelectorAll<HTMLAnchorElement>('a[data-download-url]'));
  if (links.length === 0) return;
  root.addEventListener('click', (event) => {
    if (!(event.target instanceof Element)) return;
    const link = event.target.closest<HTMLAnchorElement>('a[data-download-url]');
    if (!link || applied) return;
    event.preventDefault();
    void resolveOnce().then(() => link.click());
  });
}

export function resetDownloadLinks(): void {
  resolving = null;
  applied = false;
}
