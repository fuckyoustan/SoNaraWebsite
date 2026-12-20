import assert from 'node:assert/strict';
import test from 'node:test';
import { getLatestRelease } from '../src/lib/github.ts';

test('uses a published stable release and preserves a safe release page URL', async () => {
  const release = await getLatestRelease(async () => new Response(JSON.stringify([
    { tag_name: 'nightly', prerelease: true, html_url: 'https://github.com/fuckyoustan/SoNara/releases/tag/nightly' },
    { tag_name: 'v1.2.3', name: 'SoNara 1.2.3', prerelease: false, draft: false,
      html_url: 'https://github.com/fuckyoustan/SoNara/releases/tag/v1.2.3', published_at: '2026-12-19T00:00:00Z', body: '## Changes\n- Better playback\n- Small fixes' },
  ]), { status: 200 }));
  assert.equal(release?.version, 'v1.2.3');
  assert.equal(release?.href, 'https://github.com/fuckyoustan/SoNara/releases/tag/v1.2.3');
  assert.equal(release?.date, '2026-12-19');
  assert.match(release?.summary ?? '', /Better playback/);
});

test('API rate limits, unavailable network, invalid JSON, and no stable release return the static fallback', async () => {
  for (const fetcher of [
    async () => new Response('', { status: 403 }),
    async () => { throw new Error('offline'); },
    async () => new Response('not json'),
    async () => new Response(JSON.stringify([{ prerelease: true }])),
    async () => new Response(JSON.stringify({ message: 'unexpected response' })),
  ]) assert.equal(await getLatestRelease(fetcher), null);
});

test('rejects untrusted URLs and malformed release fields', async () => {
  for (const item of [
    { tag_name: 'v1', html_url: 'javascript:alert(1)', published_at: '2026-12-19' },
    { tag_name: 'v1', html_url: 'https://example.com/download', published_at: '2026-12-19' },
    { tag_name: 'v1', html_url: 'https://github.com/fuckyoustan/SoNara/releases/tag/v1', published_at: 'bad-date' },
    { tag_name: 42, html_url: 'https://github.com/fuckyoustan/SoNara/releases/tag/v1' },
  ]) assert.equal(await getLatestRelease(async () => new Response(JSON.stringify([item]))), null);
});
