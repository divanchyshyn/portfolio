// Runs after `astro build` and adds two files to dist/ that need a browser:
//   dmytro-ivanchyshyn-cv.pdf   the /cv/ page, printed
//   share.png                   the image shown when someone shares a link
// Both come from src/data/cv.ts, so they can never disagree with the site.
import { readFile } from 'node:fs/promises';
import { chromium } from '@playwright/test';
import { preview } from 'astro';
import { cvPdfPath, profile } from '../src/data/cv.ts';

const fontFile = new URL(
  '../node_modules/@fontsource-variable/schibsted-grotesk/files/schibsted-grotesk-latin-wght-normal.woff2',
  import.meta.url,
);

const shareImageHtml = (font) => `
  <style>
    @font-face { font-family: Grotesk; font-weight: 400 900; src: url(data:font/woff2;base64,${font}); }
    body {
      display: flex; flex-direction: column; justify-content: flex-end;
      width: 1200px; height: 630px; margin: 0; padding: 72px 80px; box-sizing: border-box;
      background: #ffffff; color: #1b2126; border-left: 24px solid #8f2d20;
      font-family: Grotesk; line-height: 1.1;
    }
    h1 { margin: 0 0 28px; font-size: 92px; letter-spacing: -0.025em; }
    p { margin: 0; font-size: 40px; }
    p + p { margin-top: 14px; color: #55616b; }
  </style>
  <h1>${profile.name}</h1>
  <p>${profile.headline}</p>
  <p>${profile.city}, ${profile.country}</p>`;

const server = await preview({ logLevel: 'error', server: { port: 4399 } });
const browser = await chromium.launch();

try {
  const cv = await browser.newPage();
  await cv.goto(`http://localhost:${server.port}/cv/`);
  await cv.evaluate(() => document.fonts.ready);
  await cv.pdf({ path: `dist${cvPdfPath}`, preferCSSPageSize: true, tagged: true });

  // A separate page: the site's content security policy would block these styles.
  const share = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  await share.setContent(shareImageHtml(await readFile(fontFile, 'base64')));
  await share.evaluate(() => document.fonts.ready);
  await share.screenshot({ path: 'dist/share.png' });
} finally {
  await browser.close();
  await server.stop();
}

console.log(`Rendered dist${cvPdfPath} and dist/share.png`);
