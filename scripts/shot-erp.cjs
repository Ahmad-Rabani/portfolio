const { chromium } = require('playwright');
const path = require('path');
const http = require('http');
const fs = require('fs');

const dist = path.join(
  process.env.USERPROFILE,
  'OneDrive',
  'Desktop',
  'mobile-shop-erp-frontend',
  'dist',
  'mobile-shop-erp-frontend',
  'browser'
);
const out = path.join(
  process.env.USERPROFILE,
  'OneDrive',
  'Desktop',
  'portfolio',
  'public',
  'project images',
  'mobile-erp.png'
);

function serve(root, port) {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      let urlPath = decodeURIComponent((req.url || '/').split('?')[0]);
      if (urlPath === '/') urlPath = '/index.html';
      const file = path.join(root, urlPath.replace(/^\//, ''));
      fs.readFile(file, (err, data) => {
        if (err) {
          fs.readFile(path.join(root, 'index.html'), (e2, html) => {
            if (e2) {
              res.writeHead(404);
              res.end('missing');
              return;
            }
            res.writeHead(200, { 'Content-Type': 'text/html' });
            res.end(html);
          });
          return;
        }
        const ext = path.extname(file);
        const types = {
          '.html': 'text/html',
          '.js': 'text/javascript',
          '.css': 'text/css',
          '.png': 'image/png',
          '.svg': 'image/svg+xml',
          '.ico': 'image/x-icon',
          '.woff2': 'font/woff2',
          '.json': 'application/json',
        };
        res.writeHead(200, { 'Content-Type': types[ext] || 'application/octet-stream' });
        res.end(data);
      });
    });
    server.listen(port, () => resolve(server));
  });
}

(async () => {
  const port = 4177;
  const server = await serve(dist, port);
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 2,
  });

  const urls = [
    `http://127.0.0.1:${port}/login`,
    `http://127.0.0.1:${port}/`,
    `http://127.0.0.1:${port}/platform/login`,
  ];

  for (const url of urls) {
    try {
      console.log('try', url);
      await page.goto(url, { waitUntil: 'networkidle', timeout: 45000 });
      await page.waitForTimeout(2000);
      console.log('at', page.url());
      await page.screenshot({ path: out, type: 'png' });
      console.log('saved', out);
      break;
    } catch (e) {
      console.log('fail', e.message);
    }
  }

  await browser.close();
  server.close();
})();
