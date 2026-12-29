import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { test } from 'node:test';

test('captured styles stay isolated', () => {
  const folders = readdirSync('src/sections', { withFileTypes: true })
    .filter(entry => entry.isDirectory() && !/^section-\d+$/.test(entry.name));
  assert.equal(folders.length, 17);
  for (const { name: folder } of folders) {
    const path = `src/sections/${folder}`;
    const sheets = readdirSync(path, { recursive: true, encoding: 'utf8' }).filter(file => file.endsWith('.css'));
    assert.ok(sheets.includes('style.css'), folder);
    for (const sheet of sheets) {
      const css = readFileSync(`${path}/${sheet}`, 'utf8');
      assert.ok(css.includes(`@scope (.${folder}-root)`), `${folder}/${sheet}`);
      if (sheet === 'style.css') assert.match(css, /:scope\s*\{[^}]*isolation:\s*isolate/);
      for (const [, name] of css.matchAll(/@keyframes\s+([\w-]+)/g)) {
        assert.ok(name.startsWith(`${folder}-`), name);
      }
    }
  }
});
