// Serves a build with its `_headers` file, gzip and 404 page, as Cloudflare Pages does.
// `astro preview` ignores `_headers`, so it would hide a broken security policy.
import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname, join, resolve, sep } from 'node:path';
import { gzipSync } from 'node:zlib';

const types: Record<string, string> = {
  '.css': 'text/css',
  '.html': 'text/html; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.js': 'text/javascript',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.txt': 'text/plain; charset=utf-8',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.xml': 'application/xml',
};

async function readHeaders(root: string) {
  const rules: { prefix: string; headers: [string, string][] }[] = [];
  for (const line of (await readFile(join(root, '_headers'), 'utf8')).split('\n')) {
    if (line.startsWith('/')) rules.push({ prefix: line.trim().replace('*', ''), headers: [] });
    else if (line.trim()) {
      const separator = line.indexOf(':');
      const header: [string, string] = [
        line.slice(0, separator).trim(),
        line.slice(separator + 1).trim(),
      ];
      rules.at(-1)?.headers.push(header);
    }
  }
  return rules;
}

export async function serve(directory: string, port: number) {
  const root = resolve(directory);
  const rules = await readHeaders(root);

  const server = createServer(async (request, response) => {
    const path = decodeURIComponent(new URL(request.url ?? '/', 'http://localhost').pathname);
    let file = join(root, path.endsWith('/') ? `${path}index.html` : path);
    let body = file.startsWith(root + sep) ? await readFile(file).catch(() => null) : null;

    if (!body) {
      response.statusCode = 404;
      file = join(root, '404.html');
      body = await readFile(file);
    }

    for (const { prefix, headers } of rules) {
      if (path.startsWith(prefix)) for (const header of headers) response.setHeader(...header);
    }

    const type = types[extname(file)] ?? 'application/octet-stream';
    response.setHeader('Content-Type', type);
    if (/text|xml/.test(type)) {
      response.setHeader('Content-Encoding', 'gzip');
      body = gzipSync(body);
    }
    response.end(body);
  });

  await new Promise<void>((ready) => server.listen(port, '127.0.0.1', ready));
  return server;
}

if (import.meta.main) {
  const [directory = 'dist', port = '4322'] = process.argv.slice(2);
  await serve(directory, Number(port));
  console.log(`Serving ${directory} at http://localhost:${port}`);
}
