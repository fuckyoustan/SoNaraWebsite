import assert from 'node:assert/strict';
import test from 'node:test';

import { buildSoftwareApplicationSchema } from '../src/lib/seo.ts';

test('builds SoftwareApplication JSON-LD from verified site config', () => {
  const schema = buildSoftwareApplicationSchema({
    name: 'SoNara',
    repositoryUrl: 'https://github.com/fuckyoustan/SoNara',
    releasesUrl: 'https://github.com/fuckyoustan/SoNara/releases',
    primaryDownloadUrl: 'https://github.com/fuckyoustan/SoNara/releases/latest',
    license: 'GPL-3.0',
    androidRequirement: 'Android 8.0+',
    description: 'A private Android media client.',
  });

  assert.deepEqual(schema, {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'SoNara',
    operatingSystem: 'Android',
    applicationCategory: 'MultimediaApplication',
    description: 'A private Android media client.',
    downloadUrl: 'https://github.com/fuckyoustan/SoNara/releases/latest',
    softwareVersion: 'latest',
    license: 'GPL-3.0',
  });
});
