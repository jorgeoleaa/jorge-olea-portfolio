import type { AstroIntegration } from 'astro';
import { createHash } from 'node:crypto';
import { readdir, readFile, writeFile } from 'node:fs/promises';

/** CSP hashes of the inline <script> or <style> elements in a page. */
export function inlineHashes(html: string, tag: 'script' | 'style'): string[] {
  const elements = html.matchAll(new RegExp(`<${tag}([^>]*)>([\\s\\S]*?)</${tag}>`, 'g'));
  return [...elements]
    .filter(([, attributes = '']) => !/\ssrc=|application\/ld\+json/.test(attributes))
    .map(([, , code = '']) => `'sha256-${createHash('sha256').update(code).digest('base64')}'`);
}

/**
 * Writes the `_headers` file of Cloudflare Pages after each build. The hashes allow the inline code
 * of this build and nothing else, so the policy never needs 'unsafe-inline'. With the origin of the
 * contact API, the policy also allows it and Turnstile.
 */
export function cloudflareHeaders(contactApi?: string): AstroIntegration {
  return {
    name: 'cloudflare-headers',
    hooks: {
      'astro:build:done': async ({ dir }) => {
        const files = await readdir(dir, { recursive: true });
        const pages = await Promise.all(
          files
            .filter((file) => file.endsWith('.html'))
            .map((file) => readFile(new URL(file.replaceAll('\\', '/'), dir), 'utf8')),
        );
        const hashes = (tag: 'script' | 'style') =>
          [...new Set(pages.flatMap((html) => inlineHashes(html, tag)))].sort().join(' ');

        const turnstile = contactApi ? ['https://challenges.cloudflare.com'] : [];
        const csp = [
          "default-src 'none'",
          ["script-src 'self'", ...turnstile, hashes('script')].join(' '),
          `style-src 'self' ${hashes('style')}`,
          "img-src 'self' data:",
          "font-src 'self'",
          ["connect-src 'self'", ...(contactApi ? [contactApi] : [])].join(' '),
          ...turnstile.map((origin) => `frame-src ${origin}`),
          "form-action 'self'",
          "base-uri 'none'",
          "frame-ancestors 'none'",
        ].join('; ');

        const line = `  Content-Security-Policy: ${csp}`;
        // Cloudflare ignores longer lines without failing the deployment.
        if (line.length > 2000) throw new Error(`_headers: the CSP has ${line.length} characters`);

        await writeFile(
          new URL('_headers', dir),
          [
            '/*',
            line,
            '  X-Content-Type-Options: nosniff',
            '  Referrer-Policy: strict-origin-when-cross-origin',
            '  Permissions-Policy: camera=(), geolocation=(), microphone=()',
            '',
            '/_astro/*',
            '  Cache-Control: public, max-age=31536000, immutable',
            '',
          ].join('\n'),
        );
      },
    },
  };
}
