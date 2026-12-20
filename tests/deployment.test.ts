import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import test from 'node:test';

function readConfig(publicSiteUrl: string) {
  const result = execFileSync(process.execPath, [
    '--input-type=module', '-e',
    "const { default: config } = await import('./astro.config.mjs'); console.log(JSON.stringify({ site: config.site, base: config.base }));",
  ], { cwd: process.cwd(), env: { ...process.env, PUBLIC_SITE_URL: publicSiteUrl }, encoding: 'utf8' });
  return JSON.parse(result) as { site: string; base: string };
}

test('the default deployment serves assets at the Vercel domain root', () => {
  assert.deepEqual(readConfig(''), { site: 'https://appsonara.vercel.app/', base: '/' });
});

test('an explicit site URL still supports deployment under a project path', () => {
  assert.deepEqual(readConfig('https://fuckyoustan.github.io/SoNaraWebsite/'), {
    site: 'https://fuckyoustan.github.io/SoNaraWebsite/', base: '/SoNaraWebsite/',
  });
});
