// End-to-end check of dist/: every page at three widths, scrolled end to end. Fails on console errors,
// failed requests, broken images, sideways overflow, dead links, or unlabelled controls. Usage: npm test [-- shots]
import { chromium } from 'playwright-core'; import { spawn } from 'node:child_process'; import fs from 'node:fs';
const port = 4100 + (process.pid % 90), base = `http://localhost:${port}`, shots = process.argv.includes('shots'), out = process.env.SHOTS_DIR || '.shots';
const srv = spawn(process.execPath, ['scripts/serve.mjs', port]); await new Promise(r => srv.stdout.once('data', r));
if (shots) fs.mkdirSync(out, { recursive: true });
const pages = ['/', '/about', '/shows', '/studios', '/culture', '/careers', '/contact', '/nope'], views = [[1440, 900, 'd'], [820, 1180, 't'], [390, 844, 'm']];
const b = await chromium.launch({ channel: 'chrome', args: ['--autoplay-policy=no-user-gesture-required'] }); const bad = [], links = new Set(); const quit = c => { srv.kill(); process.exit(c); }; process.on('uncaughtException', e => { console.log(e.message.split('\n').slice(0, 14).join('\n'), e.stack?.split('\n').filter(l => l.includes('check.mjs')).join()); quit(1); }); process.on('unhandledRejection', e => { console.log(String(e.message).split('\n').slice(0, 9).join('\n')); quit(1); });
const one = async ([p, [w, h, n]]) => {
  const c = await b.newContext({ viewport: { width: w, height: h }, hasTouch: n !== 'd', isMobile: n === 'm' }), g = await c.newPage(), at = `${p} ${n}`;
  await g.addInitScript(() => { sessionStorage.seen = 1; });
  g.on('console', m => m.type() === 'error' && !(p === '/nope' && /404/.test(m.text())) && bad.push(`${at}: console ${m.text().slice(0, 200)}`)); g.on('pageerror', e => bad.push(`${at}: ${e.message.slice(0, 200)}`));
  g.on('response', r => r.status() >= 400 && !r.url().endsWith('/nope') && bad.push(`${at}: ${r.status()} ${r.url()}`));
  await g.goto(base + p, { waitUntil: 'load' }); await g.waitForTimeout(900);
  const H = await g.evaluate(() => document.documentElement.scrollHeight), step = h * .9; let k = 0;
  for (let y = 0; y < H; y += step) { await g.evaluate(y => scrollTo(0, y), y); await g.waitForTimeout(shots ? 750 : 90); if (shots) await g.screenshot({ path: `${out}/${p.slice(1) || 'home'}-${n}-${String(k++).padStart(2, '0')}.jpg`, type: 'jpeg', quality: 60 }); }
  const r = await g.evaluate(async () => { const im = [...document.images]; await Promise.all(im.map(i => { i.loading = 'eager'; return i.decode().catch(() => {}); }));
    return { broken: im.filter(i => !i.naturalWidth).map(i => i.src), over: document.documentElement.scrollWidth - innerWidth, h1: document.querySelectorAll('h1').length, noname: [...document.querySelectorAll('a,button')].filter(e => !(e.textContent.trim() || e.getAttribute('aria-label'))).length, noalt: im.filter(i => !i.hasAttribute('alt')).length, hidden: [...document.querySelectorAll('[data-r]:not(.in)')].filter(e => e.offsetParent).length, links: [...document.querySelectorAll('a[href^="/"]')].map(a => a.pathname) }; });
  r.links.forEach(l => links.add(l)); if (r.broken.length) bad.push(`${at}: broken ${r.broken}`); if (r.over > 1) bad.push(`${at}: overflows by ${r.over}px`); if (r.h1 !== 1) bad.push(`${at}: ${r.h1} h1`); if (r.noname || r.noalt) bad.push(`${at}: ${r.noname} unnamed controls, ${r.noalt} images without alt`); if (r.hidden) bad.push(`${at}: ${r.hidden} blocks never revealed`);
  await c.close();
};
const only = process.argv[process.argv.indexOf('shots') + 1]; const jobs = pages.flatMap(p => views.map(v => [p, v])).filter(([p, v]) => !shots || !only?.includes(':') || only.split(',').includes(`${p.slice(1) || 'home'}:${v[2]}`)); const crawl = Promise.all(Array.from({ length: 6 }, async () => { while (jobs.length) await one(jobs.shift()).catch(e => bad.push(e.message)); }));
// behaviour
const g = await (await b.newContext({ viewport: { width: 1440, height: 900 } })).newPage(); g.setDefaultTimeout(6000); await g.goto(base + '/contact?about=Studio%20rental&floor=2'); await g.waitForTimeout(500);
const ok = (t, v) => { if (!v) bad.push('behaviour: ' + t); };
ok('contact prefill', (await g.inputValue('#f-about')) === 'Studio rental' && (await g.inputValue('#f-details')).includes('Studio 2'));
await g.click('form button[type=submit]'); ok('form validates', (await g.locator('.er').count()) === 4 + 0 + 1 && await g.evaluate(() => document.activeElement.id === 'f-first'));
await g.goto(base + '/shows'); await g.click('.tabs >> text=Comedy'); await g.waitForTimeout(400); ok('filter', (await g.locator('.grid li').count()) === 4 && g.url().includes('type=comedy'));
await g.goto(base + '/studios'); await g.click('.tabs >> text=Studio 4'); ok('floor picker', (await g.textContent('.area')).includes('4,800')); await g.locator('.around li button').first().click(); await g.click('.lb >> text=Next'); ok('lightbox', (await g.textContent('.lb figcaption')).includes('main gate')); await g.keyboard.press('Escape'); ok('lightbox closes', !(await g.locator('dialog.modal[open]').count()));
await g.click('.tabs >> text=Studio 1'); await g.click('.floor-r button >> text=Rehearsal halls'); ok('room photo', (await g.textContent('.view figcaption')).includes('rehearsal hall') && await g.locator('.view img.on').count() === 1);
await g.goto(base + '/'); await g.waitForTimeout(2200); await g.click('text=Pause film'); ok('pause', await g.evaluate(() => document.querySelector('.hero video').paused)); await g.click('text=Watch the showreel'); ok('showreel opens', await g.locator('dialog.modal[open] video').count()); await g.keyboard.press('Escape'); await g.click('header nav >> text=Culture'); await g.waitForTimeout(900); ok('route change', (await g.title()).startsWith('Culture') && await g.evaluate(() => scrollY < 5));
await g.goto(base + '/'); const run = () => g.evaluate(() => new DOMMatrix(getComputedStyle(document.querySelector('.run-t')).transform).e); await g.locator('.awards').scrollIntoViewIfNeeded(); await g.waitForTimeout(1200); await g.mouse.move(5, 5); let r1 = await run(); await g.waitForTimeout(700); ok('awards row moves', await run() !== r1); ok('all awards in the row', (await g.locator('.run-t ul:first-child li').count()) === 10);
await g.click('.run-x'); await g.waitForTimeout(2600); r1 = await run(); await g.waitForTimeout(400); ok('awards row holds', Math.abs(await run() - r1) < 1);
await g.evaluate(() => { const e = document.querySelector('.flight'); scrollTo({ top: e.offsetTop, behavior: 'instant' }); }); await g.waitForSelector('.flight canvas.live'); await g.click('.stops >> text=Main gate'); await g.waitForTimeout(2600); ok('flight stop', (await g.textContent('.place-t')) === 'Main gate');
for (const w of [390, 820, 1024, 1280, 1440, 1720, 2200]) { await g.setViewportSize({ width: w, height: 800 }); ok('headline fits at ' + w, await g.evaluate(() => { const h = document.querySelector('.hero-next h2'); return h.scrollWidth <= h.clientWidth + 1 && h.getBoundingClientRect().right <= innerWidth; })); }
await crawl;
// the flight must survive missing pictures and a lost graphics context (run alone: it is timing-sensitive)
{ const c = await b.newContext({ viewport: { width: 1000, height: 700 } }), h = await c.newPage(), until = f => h.waitForFunction(f, null, { timeout: 9000 }).then(() => true, () => false); let down = true; await h.route('**/media/flight/*.webp', r => down ? r.abort() : r.continue());
  await h.goto(base + '/'); await h.waitForTimeout(1500); await h.evaluate(() => { const e = document.querySelector('.flight'); scrollTo({ top: e.offsetTop + 200, behavior: 'instant' }); }); await h.click('.stops >> text=Covered stage');
  ok('plain photo stands in', await until(() => document.querySelector('.still')?.src.includes('w12'))); down = false; ok('flight recovers', await until(() => document.querySelector('.flight canvas.live')));
  await h.evaluate(() => { const x = document.querySelector('.flight canvas').getContext('webgl2').getExtension('WEBGL_lose_context'); x.loseContext(); setTimeout(() => x.restoreContext(), 2500); }); ok('photo after lost graphics', await until(() => document.querySelector('.still'))); ok('graphics return', await until(() => document.querySelector('.flight canvas.live'))); await c.close(); }
for (const l of links) { const r = await fetch(base + l); if (r.status !== 200) bad.push(`dead link ${l}`); }
await b.close(); console.log(bad.length ? [...new Set(bad)].join('\n') : `All checks passed: ${pages.length} pages at ${views.length} widths, ${links.size} internal links.`); quit(bad.length ? 1 : 0);
