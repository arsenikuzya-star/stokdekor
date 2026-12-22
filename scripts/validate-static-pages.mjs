import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';

const execFileAsync = promisify(execFile);
const site = 'D:/Сайт декоративка';
const chrome = 'C:/Users/Marina/AppData/Local/ms-playwright/chromium_headless_shell-1259/chrome-headless-shell-win64/chrome-headless-shell.exe';
const base = 'https://stockdecor.ru/';
const problems = [];
const files = fs.readdirSync(site).filter((f) => f.endsWith('.html')).sort();
console.log('HTML files:', files.length);
const expected =
  1 + 5 + 26 + 16 + 1 + 5; // home + sections + effects + products + 404 + 5 новых SEO-страниц
if (files.length !== expected) problems.push(`Ожидалось ${expected} HTML, найдено ${files.length}`);
if (files.length !== 54) problems.push(`HTML файлов ${files.length}, ожидалось 54`);

const titles = new Map();
const descs = new Map();
const canonicals = new Map();
const indexable = [];
const allPageLinks = new Set();

for (const file of files) {
  const html = fs.readFileSync(path.join(site, file), 'utf8');
  const is404 = file === '404.html';
  const title = (html.match(/<title>([\s\S]*?)<\/title>/i) || [])[1] || '';
  const desc = (html.match(/<meta name="description" content="([^"]*)">/i) || [])[1] || '';
  const canonical = (html.match(/<link rel="canonical" href="([^"]*)">/i) || [])[1] || '';
  const robots = (html.match(/<meta name="robots" content="([^"]*)"/i) || [])[1] || '';
  const h1s = html.match(/<h1[\s>]/gi) || [];
  if (!title) problems.push(`${file}: нет title`);
  if (!desc) problems.push(`${file}: нет description`);
  if (!canonical) problems.push(`${file}: нет canonical`);
  if (canonical && !canonical.startsWith(base)) problems.push(`${file}: canonical чужой/не https: ${canonical}`);
  if (canonical.includes('localhost') || canonical.includes('github.io') || canonical.includes('#')) problems.push(`${file}: плохой canonical ${canonical}`);
  if (file !== 'index.html' && canonical !== `${base}${file}`) problems.push(`${file}: canonical не self: ${canonical}`);
  if (file === 'index.html' && canonical !== base) problems.push(`${file}: canonical ${canonical}`);
  if (h1s.length !== 1) problems.push(`${file}: H1 count = ${h1s.length}`);
  if (/href="#\//.test(html)) problems.push(`${file}: остались hash-ссылки`);
  if (is404) {
    if (!robots.includes('noindex')) problems.push(`${file}: robots без noindex`);
  } else {
    if (!robots.includes('index,follow')) problems.push(`${file}: robots ${robots}`);
    if (titles.has(title)) problems.push(`Дубль title: ${file} и ${titles.get(title)}`); else titles.set(title, file);
    if (descs.has(desc)) problems.push(`Дубль description: ${file} и ${descs.get(desc)}`); else descs.set(desc, file);
    if (canonicals.has(canonical)) problems.push(`Дубль canonical: ${file} и ${canonicals.get(canonical)}`); else canonicals.set(canonical, file);
    indexable.push({ file, canonical, title });
  }
  const lds = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi)];
  if (lds.length < 1) problems.push(`${file}: нет JSON-LD`);
  for (const m of lds) {
    try { JSON.parse(m[1]); } catch (e) { problems.push(`${file}: JSON-LD не парсится: ${e.message}`); }
  }
  if (!html.includes('window.__PAGE_ROUTE__')) problems.push(`${file}: нет __PAGE_ROUTE__`);
  if (!html.includes('mc.yandex.ru/metrika/tag.js?id=115189695')) problems.push(`${file}: нет Метрики`);
  for (const m of html.matchAll(/href="(\/[^"]+)"/g)) {
    const href = m[1].split('#')[0].split('?')[0];
    if (href.endsWith('.html') || href === '/') allPageLinks.add(href === '/' ? 'index.html' : href.slice(1));
  }
  for (const m of html.matchAll(/<img[^>]*\ssrc="([^"]+)"/g)) {
    const src = m[1];
    if (/^(https?:|data:)/.test(src)) continue;
    const rel = src.replace(/^\//, '');
    if (!fs.existsSync(path.join(site, rel))) problems.push(`${file}: нет файла картинки ${src}`);
  }
}
for (const link of allPageLinks) {
  if (!fs.existsSync(path.join(site, link))) problems.push(`Битая внутренняя ссылка: /${link}`);
}

const effectsInHtml = (fs.readFileSync(path.join(site, 'effekty.html'), 'utf8').match(/href="\/effekt-[^"]+\.html"/g) || []).length;
if (effectsInHtml < 26) problems.push(`effekty.html: ссылок на эффекты ${effectsInHtml}, ожидалось 26`);
const productsInHtml = (fs.readFileSync(path.join(site, 'materialy.html'), 'utf8').match(/href="\/material-[^"]+\.html"/g) || []).length;
if (productsInHtml < 16) problems.push(`materialy.html: ссылок на товары ${productsInHtml}, ожидалось 16`);

const sitemap = fs.readFileSync(path.join(site, 'sitemap.xml'), 'utf8');
const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
console.log('Sitemap URLs:', locs.length);
if (locs.length !== indexable.length) problems.push(`Sitemap ${locs.length} ≠ индексируемых ${indexable.length}`);
if (sitemap.includes('#/')) problems.push('Sitemap содержит hash-URL');
for (const loc of locs) {
  if (!loc.startsWith(base) || loc.includes('/#') || loc.includes('#')) problems.push(`Sitemap плохой URL: ${loc}`);
  const rel = loc.slice(base.length) || 'index.html';
  if (!fs.existsSync(path.join(site, rel))) problems.push(`Sitemap URL без файла: ${loc}`);
}
if (/localhost|github\.io/.test(sitemap)) problems.push('Sitemap содержит localhost/github.io');

const heroCheck = fs.readFileSync(path.join(site, 'index.html'), 'utf8');
if (!/<main id="app"[^>]*>[\s\S]*?Декоративные[\s\S]*?<\/main>/i.test(heroCheck)) problems.push('index.html: нет статического контента в #app');

// Browser check static page + legacy hash redirect
const server = http.createServer((req, res) => {
  const u = new URL(req.url, 'http://127.0.0.1');
  let rel = decodeURIComponent(u.pathname);
  if (rel === '/') rel = '/index.html';
  const file = path.join(site, rel);
  if (!fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.writeHead(404); res.end('404'); return; }
  const ext = path.extname(file);
  const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.webp': 'image/webp', '.avif': 'image/avif', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' };
  res.writeHead(200, { 'Content-Type': types[ext] || 'application/octet-stream' });
  fs.createReadStream(file).pipe(res);
});
await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const port = server.address().port;

async function dumpDom(relUrl) {
  try {
    const { stdout } = await execFileAsync(chrome, [
      '--headless', '--disable-gpu', '--no-sandbox', '--hide-scrollbars', '--window-size=390,844', '--virtual-time-budget=4000', '--dump-dom', `http://127.0.0.1:${port}${relUrl}`
    ], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024, timeout: 60000, windowsHide: true });
    return { ok: true, html: stdout };
  } catch (e) {
    return { ok: false, error: e.message, stderr: e.stderr || '' };
  }
}

const checks = [
  ['/', 'Декоративные', 'home'],
  ['/effekty.html', 'Эффекты декоративных покрытий San Marco', 'effects'],
  ['/effekt-sm-379-379-stucco-veneziano.html', '379 Stucco Veneziano', 'effect'],
  ['/material-cadoro-bianco.html', 'Cadoro Bianco', 'product'],
  ['/kraski-briz.html', 'Краски Бриз', 'briz'],
  ['/sanmarco.html', 'San Marco', 'sanmarco'],
  ['/showroom.html', 'Шоурум', 'showroom'],
  ['/materialy.html', 'Материалы', 'catalog'],
  ['/mikrotsement.html', 'Микроцемент в Москве', 'microcement'],
  ['/venetsianskaya-shtukatura.html', 'Венецианская штукатурка в Москве', 'venetian'],
  ['/ceny.html', 'Цены на декоративную штукатурку', 'ceny'],
  ['/showroom-moskva.html', 'Шоурум декоративных покрытий в Москве', 'showroom-msk'],
  ['/showroom-kirov.html', 'Шоурум декоративных покрытий в Кирове', 'showroom-kirov'],
  ['/#/effect/sm-379-379-stucco-veneziano', '379 Stucco Veneziano', 'legacy-redirect'],
  ['/#/briz#briz-corrosione', 'Краски Бриз', 'legacy-briz-anchor']
];
for (const [url, needle, label] of checks) {
  const r = await dumpDom(url);
  if (!r.ok) { problems.push(`Browser ${label}: ошибка ${r.error}`); continue; }
  const hasNeedle = r.html.includes(needle);
  const appMatches = (r.html.match(/<main id="app"/g) || []).length;
  const h1 = (r.html.match(/<h1[\s>]/gi) || []).length;
  const title = (r.html.match(/<title>([\s\S]*?)<\/title>/i) || [])[1] || '';
  console.log(`browser ${label}: needle=${hasNeedle} main=${appMatches} h1=${h1} title="${title.slice(0, 70)}"`);
  if (!hasNeedle) problems.push(`Browser ${label}: не найден ожидаемый текст «${needle}»`);
  if (appMatches !== 1) problems.push(`Browser ${label}: main#app = ${appMatches}`);
  if (h1 !== 1) problems.push(`Browser ${label}: H1 = ${h1}`);
  if (/localhost|github\.io/.test(r.html)) problems.push(`Browser ${label}: localhost/github.io в DOM`);
}
server.close();

console.log('\nProblems:', problems.length ? '\n- ' + problems.join('\n- ') : 'нет');
if (problems.length) process.exitCode = 1;
