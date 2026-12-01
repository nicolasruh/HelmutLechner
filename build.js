const fs = require('node:fs');
const path = require('node:path');
const { galleries, pageRoutes } = require('./prototype/gallery-data.js');

const source = path.join(__dirname, 'prototype');
const output = path.resolve(process.argv[2] || 'dist');
if (fs.existsSync(output)) {
  throw new Error(`Das Ausgabeverzeichnis existiert bereits: ${output}`);
}

const template = fs.readFileSync(path.join(source, 'index.html'), 'utf8');
const routes = ['', ...pageRoutes, ...Object.keys(galleries)];
for (const [key, gallery] of Object.entries(galleries)) {
  gallery.files.forEach((_, index) => routes.push(`${key}/${index + 1}`));
}
if (new Set(routes).size !== routes.length) throw new Error('Doppelte Seitenroute');

fs.mkdirSync(output, { recursive: true });
for (const file of ['app.js', 'gallery-data.js', 'style.css', 'assets']) {
  fs.cpSync(path.join(source, file), path.join(output, file), { recursive: true });
}
for (const route of routes) {
  const prefix = route ? '../'.repeat(route.split('/').length) : './';
  const html = template
    .replace(/(?<![\w-])(src|data-src|href)="(assets\/[^"]*|style\.css|gallery-data\.js|app\.js)"/g,
      (_, attribute, target) => `${attribute}="${prefix}${target}"`)
    .replace(/href="[^"]*" data-route="([^"]+)"/g, (_, target) => {
      const destination = target === 'start' ? prefix : `${prefix}${target}/`;
      return `href="${destination}" data-route="${target}"`;
    });
  const directory = path.join(output, route);
  fs.mkdirSync(directory, { recursive: true });
  fs.writeFileSync(path.join(directory, 'index.html'), html);
}
console.log(`${routes.length} Seiten nach ${output} erstellt.`);
