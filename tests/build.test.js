const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { test } = require('node:test');
const { galleries, pageRoutes } = require('../prototype/gallery-data.js');

test('build emits directly reachable routes and correct relative links', () => {
  const temporary = fs.mkdtempSync(path.join(os.tmpdir(), 'helmut-lechner-build-'));
  const output = path.join(temporary, 'site');
  try {
    execFileSync(process.execPath, [path.join(__dirname, '../build.js'), output]);
    const routes = ['', ...pageRoutes, ...Object.keys(galleries)];
    for (const [key, gallery] of Object.entries(galleries)) {
      gallery.files.forEach((_, index) => routes.push(`${key}/${index + 1}`));
    }
    const routeSet = new Set(routes);

    for (const route of routes) {
      const html = fs.readFileSync(path.join(output, route, 'index.html'), 'utf8');
      const pageUrl = new URL(`${route ? `${route}/` : ''}`, 'https://example.test/HelmutLechner/');
      assert.match(html, /data-route=/);
      for (const match of html.matchAll(/href="([^"]*)" data-route="([^"]+)"/g)) {
        assert.ok(match[2] === 'start' || routeSet.has(match[2]), `${route}: unbekannte Route ${match[2]}`);
        const expected = new URL(match[2] === 'start' ? './' : `${match[2]}/`, 'https://example.test/HelmutLechner/');
        assert.equal(new URL(match[1], pageUrl).href, expected.href, `${route}: ${match[2]}`);
      }
      for (const match of html.matchAll(/(?<![\w-])(?:src|data-src|href)="([^"]*(?:assets\/[^"]*|style\.css|gallery-data\.js|app\.js))"/g)) {
        const url = new URL(match[1], pageUrl);
        assert.ok(url.pathname.startsWith('/HelmutLechner/'), `${route}: ${match[1]}`);
        assert.ok(fs.existsSync(path.join(output, url.pathname.slice('/HelmutLechner/'.length))), `${route}: ${match[1]}`);
      }
      assert.doesNotMatch(html, /href="#\//);
    }
    assert.equal(fs.existsSync(path.join(output, 'fundgrube', String(galleries.fundgrube.files.length + 1), 'index.html')), false);
  } finally {
    fs.rmSync(temporary, { recursive: true, force: true });
  }
});
