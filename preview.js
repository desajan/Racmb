// Local preview for the clean paths in vercel.json. Run: node preview.js
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const root = __dirname;
const port = Number(process.env.RACMB_PREVIEW_PORT || 4173);
const sectionPaths = new Set(['/about', '/theme', '/work', '/people', '/sponsor', '/messages', '/family', '/join', '/contact']);
const pagePaths = new Map([['/events', 'events.html'], ['/members', 'members.html']]);
const oldPaths = new Map([['/index.html', '/'], ['/events.html', '/events'], ['/members.html', '/members'], ['/projects.html', '/events'], ['/projects', '/events']]);
const mime = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'application/javascript; charset=utf-8', '.json': 'application/json; charset=utf-8', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.jfif': 'image/jpeg', '.svg': 'image/svg+xml', '.ico': 'image/x-icon' };

http.createServer((request, response) => {
  let url;
  try { url = new URL(request.url, 'http://localhost'); } catch { response.writeHead(400).end(); return; }
  const pathname = decodeURIComponent(url.pathname);
  if (pathname !== '/' && pathname.endsWith('/')) {
    response.writeHead(308, { Location: pathname.replace(/\/+$/, '') + url.search }).end();
    return;
  }
  const redirect = oldPaths.get(pathname);
  if (redirect) { response.writeHead(308, { Location: redirect + url.search }).end(); return; }
  if (pathname === '/api/events') {
    response.writeHead(200, { 'Content-Type': mime['.json'] }).end('{"events":[]}');
    return;
  }
  const relative = pathname === '/' || sectionPaths.has(pathname) ? 'index.html' : pagePaths.get(pathname) || pathname.slice(1);
  const parts = relative.split('/');
  if (parts.some(part => !part || part.startsWith('.'))) { response.writeHead(403).end(); return; }
  const file = path.resolve(root, relative);
  if (!file.startsWith(root + path.sep)) { response.writeHead(403).end(); return; }
  fs.readFile(file, (error, data) => {
    if (error) { response.writeHead(404).end('Not found'); return; }
    response.writeHead(200, { 'Content-Type': mime[path.extname(file).toLowerCase()] || 'application/octet-stream' }).end(data);
  });
}).listen(port, '127.0.0.1', () => console.log(`RACMB preview: http://127.0.0.1:${port}`));
