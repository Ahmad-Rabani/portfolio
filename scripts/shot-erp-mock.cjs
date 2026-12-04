const { chromium } = require('playwright');
const path = require('path');

(async () => {
  const html = path.join(__dirname, 'erp-mock.html');
  const out = path.join(
    process.env.USERPROFILE,
    'OneDrive',
    'Desktop',
    'portfolio',
    'public',
    'project images',
    'mobile-erp.png'
  );
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 2,
  });
  await page.goto('file:///' + html.replace(/\\/g, '/'));
  await page.waitForTimeout(400);
  await page.screenshot({ path: out, type: 'png' });
  console.log('saved', out);
  await browser.close();
})();
