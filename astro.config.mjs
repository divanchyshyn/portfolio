import { createHash } from 'node:crypto';
import sitemap from '@astrojs/sitemap';
import { defineConfig, fontProviders } from 'astro/config';
import { themeBootstrap } from './src/lib/theme-bootstrap.js';

const sha256 = (text) => `sha256-${createHash('sha256').update(text).digest('base64')}`;

export default defineConfig({
  site: 'https://divanchyshyn.com',
  integrations: [sitemap()],
  // Self-hosted: Astro copies the file, preloads it and generates a fallback
  // with matching metrics, so the swap does not move the text.
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Schibsted Grotesk',
      cssVariable: '--font-sans',
      fallbacks: ['Arial', 'sans-serif'],
      options: {
        variants: [
          {
            weight: '400 900',
            style: 'normal',
            src: [
              './node_modules/@fontsource-variable/schibsted-grotesk/files/schibsted-grotesk-latin-wght-normal.woff2',
            ],
          },
        ],
      },
    },
  ],
  security: {
    // Astro writes this policy into a <meta> tag and hashes its own scripts and
    // styles. `frame-ancestors` only works as a header, see public/_headers.
    csp: {
      directives: [
        "default-src 'self'",
        "base-uri 'none'",
        "form-action 'none'",
        "object-src 'none'",
      ],
      scriptDirective: { hashes: [sha256(themeBootstrap)] },
    },
  },
});
