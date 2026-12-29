// Local preview of dist/ with byte ranges, compression, clean URLs and a real 404, as a production host would serve it.
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib';
const root = path.resolve('dist'), port = +process.argv[2] || 4173, types = { html: 'text/html; charset=utf-8', js: 'text/javascript', css: 'text/css', svg: 'image/svg+xml', webp: 'image/webp', mp4: 'video/mp4', woff2: 'font/woff2', xml: 'application/xml', txt: 'text/plain' };
http.createServer((q, r) => { let f = path.join(root, decodeURIComponent(new URL(q.url, 'http://x').pathname)), code = 200; if (!f.startsWith(root)) f = root;
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html'); if (!fs.existsSync(f)) { f = path.join(root, '404.html'); code = 404; }
  const n = fs.statSync(f).size, e = f.split('.').pop(), h = { 'Content-Type': types[e] || 'application/octet-stream', 'Accept-Ranges': 'bytes', 'Cache-Control': e === 'html' ? 'no-cache' : 'public, max-age=31536000' };
  const m = /bytes=(\d+)-(\d*)/.exec(q.headers.range || ''); if (m) { const a = +m[1], b = m[2] ? +m[2] : n - 1; r.writeHead(206, { ...h, 'Content-Range': `bytes ${a}-${b}/${n}`, 'Content-Length': b - a + 1 }); return fs.createReadStream(f, { start: a, end: b }).pipe(r); }
  if (/html|js|css|svg|xml|txt/.test(e)) { r.writeHead(code, { ...h, 'Content-Encoding': 'gzip' }); return fs.createReadStream(f).pipe(zlib.createGzip()).pipe(r); }
  r.writeHead(code, { ...h, 'Content-Length': n }); fs.createReadStream(f).pipe(r); }).listen(port, () => console.log(`http://localhost:${port}`));
