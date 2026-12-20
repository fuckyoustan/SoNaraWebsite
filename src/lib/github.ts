import type { ChangelogEntry } from '../data/site';

type FetchRelease = (url: string, init?: RequestInit) => Promise<Response>;
const releasePrefix = 'https://github.com/fuckyoustan/SoNara/releases/';

/** Build-time only. An unavailable API leaves configured content intact. */
export async function getLatestRelease(fetcher: FetchRelease = fetch): Promise<ChangelogEntry | null> {
  try {
    const response = await fetcher('https://api.github.com/repos/fuckyoustan/SoNara/releases?per_page=10', {
      headers: { Accept: 'application/vnd.github+json', 'User-Agent': 'SoNaraWebsite' },
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) return null;
    const releases: unknown = await response.json();
    if (!Array.isArray(releases)) return null;
    const release = releases.find((item) => item && typeof item === 'object' && !item.prerelease && !item.draft);
    if (!release || typeof release.tag_name !== 'string' || typeof release.html_url !== 'string'
      || !release.html_url.startsWith(releasePrefix) || typeof release.published_at !== 'string'
      || !Number.isFinite(Date.parse(release.published_at))) return null;
    const summary = typeof release.body === 'string'
      ? release.body.replace(/!\[[^\]]*\]\([^)]*\)/g, '').replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
        .replace(/[#*`>]/g, '').replace(/\s+/g, ' ').trim().slice(0, 240)
      : '';
    return {
      version: release.tag_name,
      date: new Date(release.published_at).toISOString().slice(0, 10),
      href: release.html_url,
      summary: summary || 'Explore the full release notes on GitHub.',
    };
  } catch {
    return null;
  }
}
