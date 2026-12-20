import assert from 'node:assert/strict';
import test from 'node:test';

import { validateSiteData, type SiteContent } from '../src/data/site.ts';

const completeSite: SiteContent = {
  config: {
    name: 'SoNara',
    repositoryUrl: 'https://github.com/fuckyoustan/SoNara',
    releasesUrl: 'https://github.com/fuckyoustan/SoNara/releases',
    primaryDownloadUrl: 'https://github.com/fuckyoustan/SoNara/releases/latest',
    license: 'GPL-3.0',
  },
  features: [
    {
      id: 'video',
      eyebrow: 'Video',
      title: 'A calmer way to watch.',
      description: 'Playback controls built around your attention.',
      screenshot: '/screenshots/home.webp',
    },
  ],
  screenshots: [
    {
      src: '/screenshots/home.webp',
      alt: 'SoNara home feed',
      label: 'Home feed',
    },
  ],
  downloadOptions: [
    {
      label: 'Latest release',
      description: 'Get the current Android build.',
      href: 'https://github.com/fuckyoustan/SoNara/releases/latest',
      primary: true,
    },
  ],
  changelog: [],
};

test('accepts complete site content', () => {
  assert.deepEqual(validateSiteData(completeSite), []);
});

test('reports missing primary download URL', () => {
  const invalidSite = {
    ...completeSite,
    config: { ...completeSite.config, primaryDownloadUrl: '' },
  };

  assert.deepEqual(validateSiteData(invalidSite), ['config.primaryDownloadUrl is required']);
});
