import { expect, it } from 'vitest';
import { inlineHashes } from '../src/integrations/headers';

it('hashes inline code and skips external files and structured data', () => {
  const html = `
    <script>alert('Hello, world.');</script>
    <script type="module" src="/a.js"></script>
    <script type="application/ld+json">{}</script>
    <style>p{}</style>`;

  // Known value from the CSP specification.
  expect(inlineHashes(html, 'script')).toEqual([
    "'sha256-qznLcsROx4GACP2dm0UCKCzCG+HiZ1guq6ZZDob/Tng='",
  ]);
  expect(inlineHashes(html, 'style')).toHaveLength(1);
});
