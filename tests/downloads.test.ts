import assert from 'node:assert/strict';
import test from 'node:test';
import { siteData, type DownloadOption } from '../src/data/site.ts';
import { getDownloadHref } from '../src/lib/downloads.ts';

test('the primary download follows the configured fallback and resolved release destination', () => {
  const option: DownloadOption = {
    label: 'Browse releases',
    description: 'Find an Android build.',
    primary: true,
  };

  for (const primaryDownloadUrl of [
    'https://github.com/fuckyoustan/SoNara/releases',
    'https://github.com/fuckyoustan/SoNara/releases/tag/v2.0',
  ]) {
    assert.equal(getDownloadHref({ ...siteData.config, primaryDownloadUrl }, option), primaryDownloadUrl);
  }
});

test('secondary download cards keep their own destination', () => {
  const option: DownloadOption = {
    label: 'Source',
    description: 'Explore development.',
    href: siteData.config.repositoryUrl,
  };
  assert.equal(getDownloadHref(siteData.config, option), siteData.config.repositoryUrl);
});
