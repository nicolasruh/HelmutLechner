const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const fs = require('node:fs');
const http = require('node:http');
const os = require('node:os');
const path = require('node:path');
const { before, after, describe, test } = require('node:test');
const { chromium } = require('playwright');
const { galleries, pageRoutes } = require('../prototype/gallery-data.js');

let temporary;
let server;
let browser;
let baseUrl;

describe('Browser interactions', () => {
  before(async () => {
    temporary = fs.mkdtempSync(path.join(os.tmpdir(), 'helmut-lechner-browser-'));
    const output = path.join(temporary, 'site');
    execFileSync(process.execPath, [path.join(__dirname, '../build.js'), output]);
    const types = {
      '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css',
      '.svg': 'image/svg+xml', '.jpg': 'image/jpeg', '.png': 'image/png',
    };
    server = http.createServer((request, response) => {
      const url = new URL(request.url, 'http://localhost');
      if (!url.pathname.startsWith('/HelmutLechner/')) {
        response.writeHead(404).end();
        return;
      }
      let filename = path.resolve(output, decodeURIComponent(url.pathname.slice('/HelmutLechner/'.length)));
      if (filename !== output && !filename.startsWith(`${output}${path.sep}`)) {
        response.writeHead(404).end();
        return;
      }
      if (url.pathname.endsWith('/')) filename = path.join(filename, 'index.html');
      fs.readFile(filename, (error, contents) => {
        if (error) {
          response.writeHead(404).end();
          return;
        }
        response.writeHead(200, { 'Content-Type': types[path.extname(filename)] || 'application/octet-stream' });
        response.end(contents);
      });
    });
    await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
    baseUrl = `http://127.0.0.1:${server.address().port}/HelmutLechner/`;
    browser = await chromium.launch();
  });

  after(async () => {
    if (browser) await browser.close();
    if (server) await new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
    if (temporary) fs.rmSync(temporary, { recursive: true, force: true });
  });

  test('assets load once and only when their page is opened', async () => {
    const page = await browser.newPage();
    try {
      const requests = [];
      page.on('request', (request) => requests.push(new URL(request.url()).pathname));
      await page.goto(baseUrl, { waitUntil: 'networkidle' });
      const homeImage = '/HelmutLechner/assets/navigation/zurperson_btn2.png';
      const textImage = '/HelmutLechner/assets/original/zuhause-text.svg';
      assert.equal(requests.filter((name) => name === homeImage).length, 1);
      assert.equal(requests.filter((name) => name === textImage).length, 0);
      assert.equal(requests.some((name) => name.includes('/assets/backgrounds/relief.jpg')), false);

      await page.locator('.home-tile[data-route="person"]').click();
      await page.locator('.person-link[data-route="zuhause"]').click();
      await page.waitForFunction(() => {
        const image = document.querySelector('.zuhause-text > img');
        return image.complete && image.naturalWidth > 0;
      });
      assert.equal(requests.filter((name) => name === textImage).length, 1);
      assert.equal(await page.locator('.zuhause-item img').count(), 10);
      await page.locator('.zuhause-text').focus();
      await page.keyboard.press('Tab');
      assert.equal(await page.locator('.zuhause-text a').evaluate((link) => link === document.activeElement), true);
      assert.equal(await page.locator('.zuhause-text a').evaluate((link) => {
        const style = getComputedStyle(link);
        const bounds = link.getBoundingClientRect();
        const container = link.parentElement.getBoundingClientRect();
        return style.clip === 'auto' && bounds.width > 1 &&
          bounds.bottom > container.top && bounds.top < container.bottom;
      }), true);
      assert.equal(await page.locator('.zuhause-text a').evaluate((link) => new URL(link.href).pathname),
        '/HelmutLechner/assets/zuhause/text.txt');
    } finally {
      await page.close();
    }
  });

  test('keyboard navigation preserves focus and uses one stack tab stop', async () => {
    const page = await browser.newPage();
    try {
      await page.goto(`${baseUrl}miniaturen/`);
      const last = page.locator('.miniaturen-track a').last();
      await last.waitFor();
      await last.focus();
      await page.keyboard.press('Enter');
      await page.waitForURL('**/miniaturen/72/');
      assert.equal(await page.locator('.viewer-thumbnails a[tabindex="0"]').count(), 1);
      assert.equal(await page.locator('.viewer-thumbnails a:focus').getAttribute('aria-label'), 'Bild 72 anzeigen');
      await page.keyboard.press('ArrowLeft');
      await page.waitForURL('**/miniaturen/71/');
      assert.equal(await page.locator('.viewer-thumbnails a:focus').getAttribute('aria-label'), 'Bild 71 anzeigen');
      await page.keyboard.press('Tab');
      assert.equal(await page.locator('#previous').evaluate((element) => element === document.activeElement), true);

      await page.goBack();
      await page.goBack();
      await page.waitForURL('**/miniaturen/');
      assert.equal(await last.evaluate((element) => element === document.activeElement), true);
      await page.keyboard.press('Enter');
      await page.locator('.viewer-back').focus();
      await page.keyboard.press('Enter');
      await page.waitForURL('**/miniaturen/');
      assert.equal(await last.evaluate((element) => element === document.activeElement), true);
    } finally {
      await page.close();
    }
  });

  test('automatic slideshow steps replace history, manual steps remain navigable', async () => {
    const page = await browser.newPage();
    try {
      await page.goto(`${baseUrl}relief/`);
      await page.locator('.relief-link').first().click();
      await page.waitForURL('**/relief/1/');
      const initialLength = await page.evaluate(() => history.length);
      await page.locator('#play').click();
      await page.waitForURL('**/relief/2/');
      await page.waitForURL('**/relief/3/', { timeout: 8000 });
      assert.equal(await page.evaluate(() => history.length), initialLength);
      await page.locator('#pause').click();
      await page.locator('#next').click();
      await page.waitForURL('**/relief/4/');
      assert.equal(await page.evaluate(() => history.length), initialLength + 1);
      await page.goBack();
      await page.waitForURL('**/relief/3/');
      await page.goBack();
      await page.waitForURL('**/relief/');
    } finally {
      await page.close();
    }
  });

  test('direct nested image URLs load their assets', async () => {
    const page = await browser.newPage();
    try {
      await page.goto(`${baseUrl}relief/13/`);
      await page.waitForFunction(() => {
        const image = document.querySelector('#viewer-image');
        return image.complete && image.naturalWidth > 0;
      });
      assert.equal(await page.locator('#image-count').textContent(), '13 / 13');
      await page.locator('.viewer-back').click();
      await page.waitForFunction(() => document.querySelector('.relief-background').getAttribute('href')?.endsWith('/assets/backgrounds/relief.jpg'));
      assert.equal(await page.locator('.relief-error').isHidden(), true);
    } finally {
      await page.close();
    }
  });

  test('all pages and galleries load directly without missing active images', async () => {
    const page = await browser.newPage();
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));
    try {
      for (const route of ['', ...pageRoutes, ...Object.keys(galleries)]) {
        await page.goto(`${baseUrl}${route ? `${route}/` : ''}`, { waitUntil: 'networkidle' });
        const state = await page.evaluate(() => {
          const section = document.querySelector('[data-page]:not([hidden])');
          return {
            page: section.dataset.page,
            alerts: [...section.querySelectorAll('[role="alert"]:not([hidden])')].map((element) => element.textContent),
            brokenImages: [...section.querySelectorAll('img[src]')]
              .filter((image) => image.loading !== 'lazy' && image.complete && !image.naturalWidth)
              .map((image) => image.src),
            unloaded: section.querySelectorAll('[data-src]').length,
          };
        });
        assert.equal(state.page, route || 'start', route);
        assert.deepEqual(state.alerts, [], route);
        assert.deepEqual(state.brokenImages, [], route);
        assert.equal(state.unloaded, 0, route);
        if (galleries[route]) {
          assert.equal(await page.locator(`[data-page="${route}"] a[data-route^="${route}/"]`).count(),
            galleries[route].files.length, route);
        }
      }
      assert.deepEqual(errors, []);
    } finally {
      await page.close();
    }
  });
});
