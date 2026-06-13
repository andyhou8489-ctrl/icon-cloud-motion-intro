import fs from 'fs';
import { pathToFileURL } from 'url';

const project = process.argv[2] || process.cwd();
const timesArg = process.argv[3] || '2.8,3.5,4.4,6.8,10.8';
const times = timesArg.split(',').map(Number).filter(Number.isFinite);
const outDir = `${project}/verify`;
fs.mkdirSync(outDir, { recursive: true });

const puppeteerModule = await import(pathToFileURL(`${project}/node_modules/puppeteer-core/lib/esm/puppeteer/puppeteer-core.js`).href);
const puppeteer = puppeteerModule.default || puppeteerModule;

const browser = await puppeteer.launch({
  executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  headless: 'new',
  args: ['--allow-file-access-from-files', '--autoplay-policy=no-user-gesture-required', '--no-sandbox']
});

const page = await browser.newPage();
page.on('pageerror', err => console.error('pageerror', err.message));
page.on('console', msg => {
  if (msg.type() === 'error') console.error('console', msg.text());
});
await page.setViewport({ width: 1920, height: 1080, deviceScaleFactor: 1 });
await page.goto(pathToFileURL(`${project}/index.html`).href, { waitUntil: 'domcontentloaded', timeout: 15000 });
await page.waitForFunction('window.__timelines && window.__timelines.main', { timeout: 15000 });

const outputs = [];
for (const t of times) {
  await page.evaluate((time) => {
    const source = document.getElementById('sourceVideo');
    if (source) source.currentTime = time;
    window.__timelines.main.seek(time);
  }, t);
  await new Promise(resolve => setTimeout(resolve, 250));
  const file = `${outDir}/intro_${String(t).replace('.', '_')}s.png`;
  await page.screenshot({ path: file });
  outputs.push(file);
}

await browser.close();
console.log(outputs.join('\n'));
