import test from 'node:test';
import assert from 'node:assert/strict';
import {access, readFile} from 'node:fs/promises';
import {runInNewContext} from 'node:vm';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {createServer} from '../server/server.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const exists = file => access(path.join(root, file)).then(() => true, () => false);

test('service worker caches only files that exist, relative to its scope (works on / and /proof-board/)', async () => {
  const source = await readFile(path.join(root, 'sw.js'), 'utf8');
  for (const scope of ['http://127.0.0.1:8813/', 'https://luxiaoyu99.github.io/proof-board/']) {
    const base = new URL(scope).pathname, added = [];
    const listeners = {};
    runInNewContext(source, {
      self: {registration: {scope}, addEventListener: (name, fn) => { listeners[name] = fn; }, location: new URL(scope)},
      URL, caches: {open: async () => ({addAll: async list => { added.push(...list); }})},
    });
    await new Promise(resolve => listeners.install({waitUntil: promise => promise.then(resolve)}));
    assert.ok(added.length > 10);
    for (const url of added) {
      assert.ok(url.startsWith(base), url);
      const relative = url.slice(base.length) || 'index.html';
      assert.ok(await exists(relative), `${url} is cached but ${relative} does not exist`);
    }
  }
});

test('index.html and the manifest only reference files that exist', async () => {
  const html = await readFile(path.join(root, 'index.html'), 'utf8');
  const references = [...html.matchAll(/(?:src|href)="\.\/([^"#?]+)"/g)].map(match => match[1]);
  assert.ok(references.length >= 5);
  for (const file of references) assert.ok(await exists(file), file);
  const manifest = JSON.parse(await readFile(path.join(root, 'app/src/manifest.webmanifest'), 'utf8'));
  for (const icon of manifest.icons) assert.ok(await exists('app/src/' + icon.src), icon.src);
  assert.equal(path.posix.normalize('app/src/' + manifest.start_url), './');
  assert.ok(!html.includes('127.0.0.1:8780'), 'no link to a private local catalog');
});

test('the local server serves the app from the new layout and nothing outside it', async () => {
  const server = createServer();
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const port = server.address().port;
  const get = async route => (await fetch(`http://127.0.0.1:${port}${route}`)).status;
  try {
    for (const route of ['/', '/index.html', '/sw.js', '/app/app.json', '/app/src/js/app.mjs', '/app/src/css/style.css', '/app/src/assets/icon.svg', '/app/src/manifest.webmanifest']) assert.equal(await get(route), 200, route);
    for (const route of ['/app/server/server.mjs', '/app/package.json', '/app/tests/structure.test.mjs', '/Makefile', '/app/src/../server/server.mjs', '/src/js/app.mjs']) assert.equal(await get(route), 404, route);
  } finally { server.close(); server.closeAllConnections?.(); }
});
