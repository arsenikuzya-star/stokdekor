import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const site = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const BASE = 'https://stockdecor.ru';
const SPECIAL = {
  'index.html': '/',
  '404.html': '/404.html',
  'effekty.html': '/effekty/',
  'materialy.html': '/materialy/',
  'sanmarco.html': '/effekty/san-marco/',
  'kraski-briz.html': '/effekty/kraski-briz/',
  'showroom.html': '/showroom/',
  'showroom-moskva.html': '/showroom/moskva/',
  'showroom-kirov.html': '/showroom/kirov/',
  'mikrotsement.html': '/effekty/kraski-briz/mikrotsement/',
  'venetsianskaya-shtukatura.html': '/effekty/venetsianskaya-shtukatura/',
  'ceny.html': '/ceny/',
  'stati.html': '/stati/'
};
function cleanPath(file) {
  if (SPECIAL[file]) return SPECIAL[file];
  let m = file.match(/^effekt-(.+)\.html$/);
  if (m) return `/effekty/${m[1]}/`;
  m = file.match(/^material-(.+)\.html$/);
  if (m) return `/materialy/${m[1]}/`;
  m = file.match(/^statiya-(.+)\.html$/);
  if (m) return `/stati/${m[1]}/`;
  return '/' + file;
}
function rewriteUrls(text) {
  text = text.replace(/https:\/\/stockdecor\.ru\/([A-Za-z0-9._-]+\.html)(#[^"'<\s\\)]*)?/g, (full, file, hash = '') => {
    const clean = cleanPath(file);
    return clean === '/' + file ? full : `${BASE}${clean}${hash}`;
  });
  text = text.replace(/href="\/([A-Za-z0-9._-]+\.html)([^"]*)"/g, (full, file, tail) => {
    const clean = cleanPath(file);
    return clean === '/' + file ? full : `href="${clean}${tail}"`;
  });
  text = text.replace(/href="(effekty|materialy|sanmarco|kraski-briz|showroom|showroom-moskva|showroom-kirov|mikrotsement|venetsianskaya-shtukatura|ceny|stati)\.html([^"]*)"/g, (full, file, tail) => `href="${cleanPath(file + '.html')}${tail}"`);
  text = text.replace(/href="(effekt-[A-Za-z0-9._-]+\.html)([^"]*)"/g, (full, file, tail) => `href="${cleanPath(file)}${tail}"`);
  text = text.replace(/href="(material-[A-Za-z0-9._-]+\.html)([^"]*)"/g, (full, file, tail) => `href="${cleanPath(file)}${tail}"`);
  text = text.replace(/href="(statiya-[A-Za-z0-9._-]+\.html)([^"]*)"/g, (full, file, tail) => `href="${cleanPath(file)}${tail}"`);
  text = text.replace(/(src|href)="assets\//g, '$1="/assets/');
  text = text.replace(/srcset="([^"]*)"/g, (m, v) => `srcset="${v.replace(/(^|,\s*)assets\//g, '$1/assets/')}"`);
  text = text.replace(/url\((["']?)assets\//g, (m, q) => `url(${q}/assets/`);
  text = text.replace(/data-(texture|interior)="assets\//g, 'data-$1="/assets/');
  text = text.replace(/href="styles\.css"/g, 'href="/styles.css"');
  text = text.replace(/href="mineral\.css"/g, 'href="/mineral.css"');
  text = text.replace(/href="favicon\.svg"/g, 'href="/favicon.svg"');
  text = text.replace(/<script src="(data|images|motion|app)\.js"><\/script>/g, '<script src="/$1.js"></script>');
  return text;
}

const rootFiles = fs.readdirSync(site).filter((f) => f.endsWith('.html'));
let moved = 0;
const processed = new Set();
for (const file of rootFiles) {
  const src = path.join(site, file);
  let html = rewriteUrls(fs.readFileSync(src, 'utf8'));
  if (file === 'index.html' || file === '404.html') {
    fs.writeFileSync(src, html, 'utf8');
    processed.add(file);
    continue;
  }
  const clean = cleanPath(file);
  const out = path.join(site, clean.replace(/^\//, ''), 'index.html');
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, html, 'utf8');
  fs.unlinkSync(src);
  processed.add(file);
  moved++;
}
for (const name of ['sitemap.xml', 'llms.txt']) {
  const p = path.join(site, name);
  if (fs.existsSync(p)) fs.writeFileSync(p, rewriteUrls(fs.readFileSync(p, 'utf8')), 'utf8');
}
console.log(`Разложено по папкам: ${moved}; index.html и 404.html обновлены; sitemap.xml и llms.txt переписаны.`);
