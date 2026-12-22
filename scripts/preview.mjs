import { createServer } from 'node:http';
import { realpath, readFile, stat } from 'node:fs/promises';
import { extname, relative, resolve, sep } from 'node:path';

const root = await realpath(new URL('../out/', import.meta.url).pathname);
const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.glb': 'model/gltf-binary',
  '.woff2': 'font/woff2',
};

createServer(async (request, response) => {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    response.writeHead(405).end();
    return;
  }
  try {
    const pathname = decodeURIComponent((request.url ?? '/').split('?')[0]);
    if (!pathname.startsWith('/') || pathname.startsWith('//') || pathname.includes('\\') || pathname.includes('\0') ||
      pathname.split('/').includes('..')) {
      response.writeHead(400).end();
      return;
    }
    const path = resolve(root, `.${pathname}${pathname.endsWith('/') ? 'index.html' : ''}`);
    const actual = await realpath(path);
    if (!relative(root, actual) || relative(root, actual).startsWith(`..${sep}`) ||
      relative(root, actual) === '..' || !types[extname(actual)] || !(await stat(actual)).isFile()) {
      response.writeHead(404).end();
      return;
    }
    const content = await readFile(actual);
    response.writeHead(200, {
      'Content-Type': types[extname(actual)],
      'Content-Length': content.byteLength,
      'X-Content-Type-Options': 'nosniff',
    });
    response.end(request.method === 'HEAD' ? undefined : content);
  } catch {
    response.writeHead(404).end();
  }
}).listen(4173, '127.0.0.1', () => {
  console.log('Preview: http://127.0.0.1:4173');
});
