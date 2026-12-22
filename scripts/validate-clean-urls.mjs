import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
const execFileAsync = promisify(execFile);
const site = 'D:/Сайт декоративка';
const BASE = 'https://stockdecor.ru';
const chrome = 'C:/Users/Marina/AppData/Local/ms-playwright/chromium_headless_shell-1259/chrome-headless-shell-win64/chrome-headless-shell.exe';
const problems = [];
const pages = [];
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (['assets', 'scripts', 'seo', '.git', 'node_modules'].includes(entry.name)) continue;
      walk(p);
    } else if (entry.name === 'index.html' || (dir === site && entry.name === '404.html')) pages.push(p);
  }
}
walk(site);
console.log('HTML pages:', pages.length);
if (pages.length !== 58) problems.push(`Страниц ${pages.length}, ожидалось 58`);
const titles = new Map(), descs = new Map(), canon = new Map();
const indexable = [];
for (const file of pages) {
  const rel = path.relative(site, file).replace(/\\/g, '/');
  const is404 = rel === '404.html';
  const urlPath = is404 ? '/404.html' : '/' + rel.replace(/index\.html$/, '');
  const expectedCanonical = BASE + (urlPath === '/' ? '/' : urlPath);
  const html = fs.readFileSync(file, 'utf8');
  const title = (html.match(/<title>([\s\S]*?)<\/title>/i) || [])[1] || '';
  const desc = (html.match(/<meta name="description" content="([^"]*)">/i) || [])[1] || '';
  const canonical = (html.match(/<link rel="canonical" href="([^"]*)">/i) || [])[1] || '';
  const robots = (html.match(/<meta name="robots" content="([^"]*)"/i) || [])[1] || '';
  const h1 = html.match(/<h1[\s>]/gi) || [];
  if (!title) problems.push(`${rel}: нет title`);
  if (!desc) problems.push(`${rel}: нет description`);
  if (canonical !== expectedCanonical) problems.push(`${rel}: canonical ${canonical} != ${expectedCanonical}`);
  if (h1.length !== 1) problems.push(`${rel}: H1=${h1.length}`);
  if (/href="#\//.test(html)) problems.push(`${rel}: hash-ссылки`);
  if (/href="[^"]*\.html"/.test(html) && !is404) problems.push(`${rel}: остались .html ссылки`);
  if (/localhost|github\.io/.test(canonical)) problems.push(`${rel}: плохой canonical`);
  if (is404) { if (!robots.includes('noindex')) problems.push('404 без noindex'); }
  else {
    if (titles.has(title)) problems.push(`Дубль title: ${rel} / ${titles.get(title)}`); titles.set(title, rel);
    if (descs.has(desc)) problems.push(`Дубль description: ${rel} / ${descs.get(desc)}`); descs.set(desc, rel);
    if (canon.has(canonical)) problems.push(`Дубль canonical: ${rel} / ${canon.get(canonical)}`); canon.set(canonical, rel);
    indexable.push({ rel, urlPath });
  }
  const lds = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi)];
  if (!lds.length) problems.push(`${rel}: нет JSON-LD`);
  for (const m of lds) { try { JSON.parse(m[1]); } catch (e) { problems.push(`${rel}: JSON-LD ${e.message}`); } }
  if (!html.includes('window.__PAGE_ROUTE__')) problems.push(`${rel}: нет __PAGE_ROUTE__`);
  if (!html.includes('mc.yandex.ru/metrika/tag.js?id=115189695')) problems.push(`${rel}: нет Метрики`);
  for (const m of html.matchAll(/(?:src|href)="(\/[^"#?]+)"/g)) {
    const u = m[1];
    if (u.startsWith('/assets/')) { if (!fs.existsSync(path.join(site, u))) problems.push(`${rel}: нет ${u}`); }
    else if (u.endsWith('.css') || u.endsWith('.js') || u.endsWith('.svg')) { if (!fs.existsSync(path.join(site, u))) problems.push(`${rel}: нет ${u}`); }
    else if (u.endsWith('/')) { if (!fs.existsSync(path.join(site, u.slice(1), 'index.html'))) problems.push(`${rel}: битая ссылка ${u}`); }
    else if (u === '/404.html') { /* ok */ }
  }
  for (const m of html.matchAll(/<img[^>]*\ssrc="([^"]+)"/g)) {
    const src = m[1];
    if (/^(https?:|data:)/.test(src)) continue;
    const abs = src.startsWith('/') ? path.join(site, src.slice(1)) : path.join(path.dirname(file), src);
    if (!fs.existsSync(abs)) problems.push(`${rel}: нет картинки ${src}`);
  }
}
const sm = fs.readFileSync(path.join(site, 'sitemap.xml'), 'utf8');
const locs = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
console.log('Sitemap URLs:', locs.length);
if (locs.length !== indexable.length) problems.push(`sitemap ${locs.length} != ${indexable.length}`);
for (const loc of locs) {
  if (loc.includes('.html') || loc.includes('#') || /localhost|github\.io/.test(loc)) problems.push(`Плохой sitemap URL: ${loc}`);
  const p = loc.slice(BASE.length);
  const f = path.join(site, p === '/' ? 'index.html' : p.replace(/^\//, ''), p.endsWith('/') || p === '/' ? 'index.html' : '');
  if (p !== '/' && !fs.existsSync(path.join(site, p.replace(/^\//, ''), 'index.html'))) problems.push(`Sitemap URL без файла: ${loc}`);
}
const eff = fs.readFileSync(path.join(site, 'effekty/index.html'), 'utf8');
if (!eff.includes('data-brand-tab="sanmarco"') || !eff.includes('data-brand-tab="briz"')) problems.push('effekty: нет вкладок брендов');
if (!eff.includes('Краски Бриз · Россия')) problems.push('effekty: нет панели Краски Бриз');
const effLinks = (eff.match(/href="\/effekty\/[^"]+\//g) || []).length;
console.log('effekty internal effect links:', effLinks);
const stati = fs.readFileSync(path.join(site, 'stati/index.html'), 'utf8');
for (const u of ['/stati/mokryy-shelk/', '/stati/dekorativnaya-shtukatura-svoimi-rukami/', '/stati/lak-i-vosk/']) if (!stati.includes(u)) problems.push('stati: нет ссылки ' + u);
const header = fs.readFileSync(path.join(site, 'index.html'), 'utf8');
if (!header.includes('data-nav="articles"') || !header.includes('href="/stati/"')) problems.push('Навигация: нет Статей');
if (header.includes('effekty.html') || header.includes('sanmarco.html')) problems.push('В index остались старые .html ссылки');
console.log('llms:', fs.readFileSync(path.join(site, 'llms.txt'), 'utf8').split('\n').filter((l) => l.includes('stockdecor.ru')).slice(0, 5).join(' | '));

// Browser checks (server already on 8051; own server for isolation)
const server = http.createServer((req, res) => {
  try {
    const u = new URL(req.url, 'http://127.0.0.1');
    let rel = decodeURIComponent(u.pathname);
    if (rel.endsWith('/')) rel += 'index.html';
    let file = path.join(site, rel);
    if (!fs.existsSync(file) || fs.statSync(file).isDirectory()) {
      res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
      fs.createReadStream(path.join(site, '404.html')).pipe(res);
      return;
    }
    const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.webp': 'image/webp', '.avif': 'image/avif', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' };
    res.writeHead(200, { 'Content-Type': types[path.extname(file)] || 'application/octet-stream' });
    fs.createReadStream(file).pipe(res);
  } catch (e) { res.writeHead(500); res.end(); }
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const port = server.address().port;
async function dump(url) {
  try {
    const { stdout } = await execFileAsync(chrome, ['--headless','--disable-gpu','--no-sandbox','--window-size=1440,1000','--virtual-time-budget=4000','--dump-dom', `http://127.0.0.1:${port}${url}`], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024, timeout: 60000, windowsHide: true });
    return stdout;
  } catch (e) { problems.push(`Browser ${url}: ${e.message}`); return ''; }
}
const checks = [
  ['/', 'Декоративные', 'home'],
  ['/effekty/', 'Эффекты декоративных покрытий', 'effects'],
  ['/effekty/san-marco/', 'San Marco', 'sanmarco'],
  ['/effekty/kraski-briz/', 'Краски Бриз', 'briz'],
  ['/effekty/kraski-briz/mikrotsement/', 'Микроцемент в Москве', 'microcement'],
  ['/effekty/sm-379-379-stucco-veneziano/', '379 Stucco Veneziano', 'effect'],
  ['/materialy/', 'Материалы', 'catalog'],
  ['/materialy/cadoro-bianco/', 'Cadoro Bianco', 'product'],
  ['/showroom/', 'Шоурум', 'showroom'],
  ['/showroom/moskva/', 'Шоурум декоративных покрытий в Москве', 'showroom-msk'],
  ['/stati/', 'Статьи о декоративных покрытиях', 'articles'],
  ['/stati/mokryy-shelk/', 'Мокрый шёлк', 'article'],
  ['/ceny/', 'Цены на декоративную штукатурку', 'ceny'],
  ['/#/effect/sm-379-379-stucco-veneziano', '379 Stucco Veneziano', 'legacy-hash'],
  ['/effekty.html', 'Эффекты декоративных покрытий', 'legacy-path']
];
for (const [u, needle, label] of checks) {
  const html = await dump(u);
  const ok = html.includes(needle);
  const h1 = (html.match(/<h1[\s>]/gi) || []).length;
  const t = (html.match(/<title>([\s\S]*?)<\/title>/i) || [])[1] || '';
  console.log(`browser ${label}: needle=${ok} h1=${h1} title="${t.slice(0, 60)}"`);
  if (html && (!ok || h1 !== 1)) problems.push(`Browser ${label}: needle=${ok} h1=${h1}`);
}
// tab switch check on effects page
{
  const html = await dump('/effekty/');
  if (html.includes('data-brand-panel="briz" hidden')) console.log('effects tabs: briz initially hidden (ok)');
}
server.close();
console.log('Problems:', problems.length ? '\n- ' + problems.slice(0, 40).join('\n- ') : 'нет');
if (problems.length) process.exitCode = 1;
