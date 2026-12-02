import tailwindcss from '@tailwindcss/vite';
import { defineConfig, fontProviders } from 'astro/config';
import { loadEnv } from 'vite';
import { cloudflareHeaders } from './src/integrations/headers.ts';
import { resolveContactApi } from './src/lib/contact/submit.ts';

const env = loadEnv(process.env['NODE_ENV'] ?? 'development', process.cwd(), '');

// CF_PAGES_URL is set by Cloudflare Pages and is unique to each deployment, so it
// only serves as a fallback for previews. Production must define PUBLIC_SITE_URL.
const site = env['PUBLIC_SITE_URL'] || env['CF_PAGES_URL'] || 'http://localhost:4321';

const contactApi =
  env['PUBLIC_CONTACT_MODE'] === 'api'
    ? resolveContactApi(env['PUBLIC_CONTACT_API_URL'], env['PUBLIC_TURNSTILE_SITE_KEY']).origin
    : undefined;

export default defineConfig({
  site,
  output: 'static',
  trailingSlash: 'always',
  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en'],
    routing: { prefixDefaultLocale: false },
  },
  // Font files come from npm packages, so neither the build nor visitors depend on a font CDN.
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'IBM Plex Sans',
      cssVariable: '--font-plex-sans',
      fallbacks: ['system-ui', 'sans-serif'],
      options: {
        variants: [
          {
            weight: '100 700',
            style: 'normal',
            src: [
              './node_modules/@fontsource-variable/ibm-plex-sans/files/ibm-plex-sans-latin-wght-normal.woff2',
            ],
          },
        ],
      },
    },
    {
      provider: fontProviders.local(),
      name: 'IBM Plex Mono',
      cssVariable: '--font-plex-mono',
      fallbacks: ['ui-monospace', 'monospace'],
      options: {
        variants: [
          {
            weight: 400,
            style: 'normal',
            src: [
              './node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-400-normal.woff2',
            ],
          },
        ],
      },
    },
  ],
  integrations: [cloudflareHeaders(contactApi)],
  vite: { plugins: [tailwindcss()] },
});
