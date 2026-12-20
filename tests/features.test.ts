import assert from 'node:assert/strict';
import test from 'node:test';

import { getFeatureById } from '../src/lib/features.ts';
import type { Feature } from '../src/data/site.ts';

const features: Feature[] = [
  {
    id: 'video',
    eyebrow: 'Video',
    title: 'Watch your way.',
    description: 'Playback controls that respect your attention.',
    screenshot: '/screenshots/home.webp',
  },
  {
    id: 'music',
    eyebrow: 'Music',
    title: 'Make room for music.',
    description: 'A focused player for every listen.',
    screenshot: '/screenshots/video-player.webp',
  },
];

test('returns the requested feature by id', () => {
  assert.equal(getFeatureById(features, 'music'), features[1]);
});

test('falls back to the first feature for an unknown id', () => {
  assert.equal(getFeatureById(features, 'unknown'), features[0]);
});
