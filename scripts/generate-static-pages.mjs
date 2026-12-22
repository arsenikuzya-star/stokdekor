import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { fileURLToPath } from 'node:url';

const execFileAsync = promisify(execFile);

const siteDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const BASE = 'https://stockdecor.ru';
const CHROME_CANDIDATES = [
  process.env.CHROME_PATH,
  'C:/Users/Marina/AppData/Local/ms-playwright/chromium_headless_shell-1259/chrome-headless-shell-win64/chrome-headless-shell.exe',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'
].filter(Boolean);
const chrome = CHROME_CANDIDATES.find((p) => fs.existsSync(p));
if (!chrome) throw new Error('Не найден Chrome/Chromium. Укажите CHROME_PATH.');

const dataCode = fs.readFileSync(path.join(siteDir, 'data.js'), 'utf8');
const { products, effects, briz, swatchSets } = new Function(`${dataCode}\nreturn { products, effects, briz, swatchSets };`)();

const rawTemplate = fs.readFileSync(path.join(siteDir, 'index.html'), 'utf8');

function cleanTemplate(html) {
  let t = html;
  t = t.replace(/\r?\n\s*<script>window\.__(?:PAGE_ROUTE|FORCE_SPA)__[\s\S]*?<\/script>/g, '');
  t = t.replace(/<base href="\/">\r?\n?/i, '');
  t = t.replace(/<main id="app"[^>]*>[\s\S]*?<\/main>/i, '<main id="app" tabindex="-1"></main>');
  return t;
}

function escHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
}
const escAttr = escHtml;
const tidy = (s) => String(s || '').replace(/\s+/g, ' ').trim();
const clip = (s, n) => {
  const t = tidy(s);
  if (t.length <= n) return t;
  const cut = t.slice(0, n - 1);
  const at = Math.max(cut.lastIndexOf(' '), cut.lastIndexOf(','), cut.lastIndexOf('.'));
  return (at > n * 0.55 ? cut.slice(0, at) : cut).replace(/[.,;:\s]+$/, '') + '…';
};
const abs = (p) => (/^https?:\/\//i.test(p) ? p : `${BASE}/${String(p).replace(/^\/+/, '')}`);
const productImage = (p) => `assets/products/${p.slug}.webp`;
const effectFile = (e) => `effekt-${e.id}.html`;
const productFile = (p) => `material-${p.slug}.html`;

const breadcrumbs = (items) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: it.url }))
});
const graph = (nodes) => ({ '@context': 'https://schema.org', '@graph': nodes });
const itemList = (name, urls) => ({
  '@type': 'ItemList',
  name,
  numberOfItems: urls.length,
  itemListElement: urls.map((u, i) => ({ '@type': 'ListItem', position: i + 1, url: u.url, name: u.name }))
});

const branchesForSchema = [
  {
    '@type': 'HomeAndConstructionBusiness', '@id': `${BASE}/#moscow`,
    name: 'Стокдекор — шоурум декоративных покрытий San Marco и Краски Бриз, Москва',
    url: `${BASE}/showroom.html`, image: `${BASE}/assets/og-cover.jpg`,
    telephone: '+7 495 109-29-77', priceRange: '₽₽',
    address: { '@type': 'PostalAddress', streetAddress: 'ул. Нижняя Сыромятническая, 10, стр. 9, Artplay, помещение 321', addressLocality: 'Москва', addressCountry: 'RU' },
    geo: { '@type': 'GeoCoordinates', latitude: 55.752903, longitude: 37.668277 },
    openingHoursSpecification: [{ '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: '10:00', closes: '18:00' }],
    areaServed: 'Москва'
  },
  {
    '@type': 'HomeAndConstructionBusiness', '@id': `${BASE}/#kirov`,
    name: 'Стокдекор — шоурум декоративных покрытий, Киров',
    url: `${BASE}/showroom.html#branch-kirov`, image: `${BASE}/assets/og-cover.jpg`,
    telephone: '+7 953 130-77-74', priceRange: '₽₽',
    address: { '@type': 'PostalAddress', streetAddress: 'ул. Ленина, 190', addressLocality: 'Киров', addressCountry: 'RU' },
    geo: { '@type': 'GeoCoordinates', latitude: 58.57172, longitude: 49.685656 },
    openingHoursSpecification: [{ '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '10:00', closes: '17:00' }],
    areaServed: 'Киров'
  }
];

const pages = [];

pages.push({
  file: 'index.html', route: { name: 'home' }, hash: '',
  title: 'Стокдекор — декоративные покрытия San Marco и Краски Бриз в Москве',
  description: 'Стокдекор — декоративные покрытия San Marco и Краски Бриз в Москве: 26 эффектов, 16 материалов, выкрасы, технологические карты, колеровка и нанесение. Шоурум в Artplay и филиал в Кирове.',
  image: 'assets/og-cover.jpg', priority: '1.0', robots: 'index,follow',
  jsonLd: graph([
    { '@type': 'WebSite', '@id': `${BASE}/#website`, url: `${BASE}/`, name: 'Стокдекор', inLanguage: 'ru-RU' },
    ...branchesForSchema
  ])
});

const effectsUrl = `${BASE}/effekty.html`;
pages.push({
  file: 'effekty.html', route: { name: 'effects' }, hash: '#/effects',
  title: 'Эффекты декоративных покрытий — San Marco и Краски Бриз | Стокдекор',
  description: 'Эффекты декоративных покрытий в Стокдекоре: 26 фактур San Marco (венецианская штукатурка, камень, шёлк, бархат) и 9 направлений Краски Бриз (арт-бетон, металлы, микроцемент и др.).',
  image: effects[0].gallery?.[0] || effects[0].mainLocal, priority: '0.9', robots: 'index,follow',
  jsonLd: graph([
    breadcrumbs([{ name: 'Главная', url: `${BASE}/` }, { name: 'Эффекты', url: effectsUrl }]),
    {
      '@type': 'CollectionPage', '@id': `${effectsUrl}#page`, url: effectsUrl,
      name: 'Эффекты декоративных покрытий San Marco', inLanguage: 'ru-RU',
      mainEntity: itemList('Эффекты декоративных покрытий San Marco', effects.map((e) => ({ name: e.title, url: `${BASE}/${effectFile(e)}` })))
    }
  ])
});

for (const e of effects) {
  const url = `${BASE}/${effectFile(e)}`;
  const supplies = [...new Set(e.steps.map((s) => s.materialName).filter(Boolean))];
  pages.push({
    file: effectFile(e), route: { name: 'effect', param: e.id }, hash: `#/effect/${encodeURIComponent(e.id)}`,
    title: `${e.title} — декоративное покрытие San Marco: техкарта и материалы | Стокдекор`,
    description: clip(`${e.intro} Технологическая карта, материалы San Marco, фото. Шоурум в Москве (Artplay) и Кирове.`, 190),
    image: e.gallery?.[0] || e.mainLocal, priority: '0.7', robots: 'index,follow',
    jsonLd: graph([
      breadcrumbs([{ name: 'Главная', url: `${BASE}/` }, { name: 'Эффекты', url: effectsUrl }, { name: e.title, url }]),
      {
        '@type': 'HowTo', '@id': `${url}#howto`, name: `${e.title} — техкарта нанесения`, description: tidy(e.intro),
        image: abs(e.mainLocal), url, tool: e.tools, supply: supplies.map((s) => ({ '@type': 'HowToSupply', name: s })),
        step: e.steps.map((s, i) => ({
          '@type': 'HowToStep', position: i + 1, name: s.materialName || `Этап ${i + 1}`,
          text: tidy(s.materialName ? `${s.materialName}: ${s.text}` : s.text)
        }))
      }
    ])
  });
}

const catalogUrl = `${BASE}/materialy.html`;
pages.push({
  file: 'materialy.html', route: { name: 'catalog' }, hash: '#/catalog',
  title: 'Материалы San Marco — купить краски, грунты и штукатурки в Москве | Стокдекор',
  description: '16 материалов San Marco: краски Maggiore и Riviera, грунты Interofis, Cadoro, Cadoro Velvet, Marmorino, Venere и другие. Цены, фасовки, колеровка NCS в шоуруме на Artplay.',
  image: productImage(products[0]), priority: '0.9', robots: 'index,follow',
  jsonLd: graph([
    breadcrumbs([{ name: 'Главная', url: `${BASE}/` }, { name: 'Материалы', url: catalogUrl }]),
    {
      '@type': 'CollectionPage', '@id': `${catalogUrl}#page`, url: catalogUrl,
      name: 'Материалы San Marco', inLanguage: 'ru-RU',
      mainEntity: itemList('Материалы San Marco', products.map((p) => ({ name: p.name, url: `${BASE}/${productFile(p)}` })))
    }
  ])
});

for (const p of products) {
  const url = `${BASE}/${productFile(p)}`;
  const images = [...new Set([...(p.gallery || []), productImage(p)])].map(abs);
  pages.push({
    file: productFile(p), route: { name: 'product', param: p.slug }, hash: `#/product/${encodeURIComponent(p.slug)}`,
    title: `${p.header} — купить в Стокдекоре | Стокдекор`,
    description: clip(`${p.description} Цены, фасовки и колеровка NCS в шоуруме Стокдекор в Москве и Кирове.`, 190),
    image: p.gallery?.[0] || productImage(p), priority: '0.8', robots: 'index,follow',
    jsonLd: graph([
      breadcrumbs([{ name: 'Главная', url: `${BASE}/` }, { name: 'Материалы', url: catalogUrl }, { name: p.name, url }]),
      {
        '@type': 'Product', '@id': `${url}#product`, name: p.name, description: tidy(p.description), sku: p.slug,
        image: images, brand: { '@type': 'Brand', name: 'San Marco' }, category: p.category, url,
        offers: p.prices.map((x) => ({
          '@type': 'Offer', name: `${p.name}, ${x.pack}`, price: x.price, priceCurrency: 'RUB',
          availability: 'https://schema.org/InStock', url
        }))
      }
    ])
  });
}

const sanMarcoUrl = `${BASE}/sanmarco.html`;
pages.push({
  file: 'sanmarco.html', route: { name: 'sanmarco' }, hash: '#/sanmarco',
  title: 'San Marco — декоративные покрытия и краски из Италии | Стокдекор',
  description: 'Декоративные покрытия San Marco в Москве: 26 эффектов, 16 материалов, выкрасы Cadoro, Cadoro Velvet и Marco Polo Luxury, колеровка NCS, нанесение мастерами. Шоурум в Artplay.',
  image: effects[0].gallery?.[0] || effects[0].mainLocal, priority: '0.9', robots: 'index,follow',
  jsonLd: graph([
    breadcrumbs([{ name: 'Главная', url: `${BASE}/` }, { name: 'San Marco', url: sanMarcoUrl }]),
    {
      '@type': 'CollectionPage', '@id': `${sanMarcoUrl}#page`, url: sanMarcoUrl,
      name: 'San Marco — декоративные покрытия и материалы', inLanguage: 'ru-RU',
      mainEntity: itemList('Эффекты San Marco', effects.map((e) => ({ name: e.title, url: `${BASE}/${effectFile(e)}` })))
    }
  ])
});

const brizUrl = `${BASE}/kraski-briz.html`;
pages.push({
  file: 'kraski-briz.html', route: { name: 'briz' }, hash: '#/briz',
  title: 'Краски Бриз — декоративные покрытия в Москве: цены, эффекты | Стокдекор',
  description: 'Краски Бриз: арт-бетон, ржавчина и окислы, металлы, ткани, камень и мрамор, замша, микробетон — 9 направлений. Образцы, колеровка, мастер-классы в Москве.',
  image: briz.groups[0].gallery?.[0], priority: '0.9', robots: 'index,follow',
  jsonLd: graph([
    breadcrumbs([{ name: 'Главная', url: `${BASE}/` }, { name: 'Краски Бриз', url: brizUrl }]),
    {
      '@type': 'CollectionPage', '@id': `${brizUrl}#page`, url: brizUrl,
      name: 'Краски Бриз — декоративные покрытия', inLanguage: 'ru-RU',
      mainEntity: itemList('Направления Краски Бриз', briz.groups.map((g) => ({ name: g.title, url: `${brizUrl}#briz-${g.slug}` })))
    }
  ])
});

const showroomUrl = `${BASE}/showroom.html`;
pages.push({
  file: 'showroom.html', route: { name: 'showroom' }, hash: '#/showroom',
  title: 'Шоурум декоративных покрытий в Москве (Artplay) и Кирове | Стокдекор',
  description: 'Шоурумы Стокдекор: Москва, ул. Нижняя Сыромятническая, 10, стр. 9, Artplay, помещение 321; Киров, ул. Ленина, 190. Адреса, часы работы, телефоны и как добраться.',
  image: 'assets/og-cover.jpg', priority: '0.8', robots: 'index,follow',
  jsonLd: graph([
    breadcrumbs([{ name: 'Главная', url: `${BASE}/` }, { name: 'Шоурум', url: showroomUrl }]),
    ...branchesForSchema
  ])
});

pages.push({
  file: '404.html', route: { name: 'notFound' }, hash: '#/__not_found__',
  title: 'Страница не найдена — Стокдекор',
  description: 'Возможно, ссылка устарела. Вернитесь на главную или откройте каталог.',
  image: 'assets/og-cover.jpg', priority: null, robots: 'noindex,follow', noSitemap: true,
  jsonLd: { '@context': 'https://schema.org', '@type': 'WebPage', name: 'Страница не найдена' }
});

const num = (v) => new Intl.NumberFormat('ru-RU').format(Number(v) || 0);
const imgAbs = (src) => `/${String(src || 'assets/og-cover.jpg').replace(/^\/+/, '')}`;
const faqPageNode = (items) => ({
  '@type': 'FAQPage',
  mainEntity: items.map((x) => ({
    '@type': 'Question', name: x.q,
    acceptedAnswer: { '@type': 'Answer', text: x.a }
  }))
});
const faqs = {
  'index.html': [
    { q: 'Где посмотреть выкрасы и образцы декоративных покрытий?', a: 'В шоуруме Стокдекор в Москве: Центр дизайна Artplay, ул. Нижняя Сыромятническая, 10, стр. 9, помещение 321 (пн–сб, 10:00–18:00), и в филиале в Кирове: ул. Ленина, 190 (пн–пт, 10:00–17:00). Образцы можно потрогать, а выкрас по выбранной фактуре и цвету сделаем при вас.' },
    { q: 'Какие бренды декоративных покрытий представлены в Стокдекоре?', a: 'San Marco (Италия) — 26 эффектов и 16 материалов, а также Краски Бриз (Россия) — 9 направлений: арт-бетон, ржавчина и окислы, металлы, ткани и шёлк, камень и мрамор, замша, микробетон и микроцемент, винтаж и мебель.' },
    { q: 'Можно ли заколеровать краску или штукатурку в нужный цвет?', a: 'Да. В шоуруме выполним колеровку по вееру NCS и RAL; для декоративных систем San Marco и Краски Бриз подберём оттенок и рассчитаем количество материала на объект.' },
    { q: 'Выполняете ли вы нанесение декоративной штукатурки?', a: 'Да, в Стокдекоре работают мастера по технологическим картам San Marco и Краски Бриз. Стоимость работ рассчитывается индивидуально после осмотра объекта — позвоните или приезжайте в шоурум.' }
  ],
  'effekty.html': [
    { q: 'Сколько эффектов декоративных покрытий представлено на сайте?', a: 'В каталоге 26 эффектов San Marco в пяти направлениях: венецианские, камень и минералы, фактура и шёлк, авторские, бархат и замша. У каждого — описание, технологическая карта и список материалов.' },
    { q: 'Чем отличаются эффекты между собой?', a: 'Эффекты различаются фактурой, блеском, составом системы и способом нанесения: от венецианской штукатурки и марморино до фактурных и бархатных покрытий. В шоуруме можно сравнить образцы вживую и получить выкрас.' }
  ],
  'materialy.html': [
    { q: 'Как узнать цену и фасовку материала?', a: 'Цена «от» и фасовки указаны в карточке каждого товара. Актуальные цены и наличие уточняйте в шоуруме или по телефону +7 495 109-29-77.' },
    { q: 'Можно ли купить материалы самовывозом?', a: 'Да, материалы можно забрать в шоуруме в Москве (Artplay) или в Кирове; наличие уточняйте заранее по телефону. Возможна помощь с доставкой на объект.' }
  ],
  'kraski-briz.html': [
    { q: 'Что такое Краски Бриз?', a: 'Краски Бриз — российский производитель декоративных материалов с производством в Ростове-на-Дону. В Стокдекоре представлены 9 направлений: арт-бетон, ржавчина и окислы, винтаж и прованс, металлы, ткани и шёлк, камень и мрамор, замша, микробетон и микроцемент, мебель.' },
    { q: 'Сколько стоит микроцемент Краски Бриз?', a: 'Цена на микроцемент — от 2 200 ₽ за м² материала; итог зависит от выбранного варианта и фасовки. Отгиб и трафареты в цену не входят — точный расчёт сделаем после выбора образца.' },
    { q: 'Проводите ли мастер-классы по декоративной штукатурке?', a: 'Да, практические мастер-классы по 3–4 часа стоимостью 4 500 ₽, индивидуальное обучение и запись занятия в Москве. Есть блочная программа подготовки декораторов по программе производителя.' }
  ],
  'sanmarco.html': [
    { q: 'San Marco — что это за бренд?', a: 'San Marco — итальянский производитель декоративных покрытий, основанный в 1962 году. В Стокдекоре представлены 26 эффектов, 16 материалов и выкрасы Cadoro, Cadoro Velvet и Marco Polo Luxury.' },
    { q: 'Можно ли посмотреть выкрасы San Marco в Москве?', a: 'Да, 234 выкраса Cadoro, Cadoro Velvet и Marco Polo Luxury доступны в шоуруме Artplay (Москва, ул. Нижняя Сыромятническая, 10, стр. 9, помещение 321). Также поможем подобрать оттенок по NCS.' },
    { q: 'Делаете ли вы нанесение покрытий San Marco?', a: 'Да, мастера Стокдекора работают по технологическим картам San Marco: подготовка основания, нанесение системы и защитный слой. Стоимость работ рассчитывается после осмотра.' }
  ],
  'showroom.html': [
    { q: 'Нужно ли записываться в шоурум?', a: 'Приходить можно без записи в часы работы: Москва — пн–сб 10:00–18:00 (Artplay, помещение 321), Киров — пн–пт 10:00–17:00 (ул. Ленина, 190). Для мастер-класса и выкраса лучше позвонить заранее.' },
    { q: 'Как добраться до шоурума в Москве?', a: 'Шоурум находится в Центре дизайна Artplay по адресу ул. Нижняя Сыромятническая, 10, стр. 9, помещение 321 — это Москва. На странице шоурума есть карта и кнопка «Построить маршрут» в Яндекс.Картах.' },
    { q: 'В каких городах работают шоурумы Стокдекор?', a: 'Два филиала: Москва (Artplay, ул. Нижняя Сыромятническая, 10, стр. 9, помещение 321) и Киров (ул. Ленина, 190). Телефоны и часы работы указаны на странице и в Яндекс.Картах.' }
  ],
  'ceny.html': [
    { q: 'Сколько стоит декоративная штукатурка за м²?', a: 'В каталоге указаны цены материалов «от»: например, Maggiore bianco — от 2 390 ₽ за 1 л, Marmorino — от 13 690 ₽, микроцемент Краски Бриз — от 2 200 ₽ за м². Точная стоимость зависит от фактуры, расхода на м² и фасовки.' },
    { q: 'Сколько стоят работы по нанесению?', a: 'Стоимость нанесения рассчитывается индивидуально после осмотра объекта: она зависит от площади, состояния стен, выбранной фактуры и количества слоёв. Позвоните в шоурум — сориентируем после уточнения деталей.' }
  ]
};
const related = {
  'index.html': [['/ceny.html', 'Цены'], ['/mikrotsement.html', 'Микроцемент'], ['/venetsianskaya-shtukatura.html', 'Венецианская штукатурка']],
  'effekty.html': [['/venetsianskaya-shtukatura.html', 'Венецианская штукатурка'], ['/ceny.html', 'Цены']],
  'materialy.html': [['/ceny.html', 'Цены'], ['/mikrotsement.html', 'Микроцемент']],
  'sanmarco.html': [['/venetsianskaya-shtukatura.html', 'Венецианская штукатурка'], ['/ceny.html', 'Цены']],
  'kraski-briz.html': [['/mikrotsement.html', 'Микроцемент'], ['/ceny.html', 'Цены']],
  'showroom.html': [['/showroom-moskva.html', 'Шоурум в Москве'], ['/showroom-kirov.html', 'Шоурум в Кирове'], ['/ceny.html', 'Цены']]
};
const relatedHints = {
  '/ceny': 'Стоимость материалов и работ',
  '/mikrotsement': 'Фактуры, цены и применение',
  '/venetsianskaya-shtukatura': 'Эффекты San Marco и расход',
  '/effekty': 'Каталог фактур и брендов',
  '/materialy': 'Составы, фасовки и цены',
  '/kraski-briz': 'Коллекции и направления',
  '/showroom': 'Адреса, карты и мастер-классы',
  '/showroom-moskva': 'Artplay: образцы и выкрасы',
  '/showroom-kirov': 'Филиал в Кирове',
  '/stati': 'Полезные статьи о материалах'
};
const relatedHint = (url) => relatedHints[url.replace(/\.html$/, '').replace(/\/$/, '') || '/'] || 'Открыть раздел';

/* ---- Новые SEO-страницы и локальные страницы ---- */
const micro = briz.groups.find((g) => g.slug === 'microcement');
const venetian = effects.filter((e) => e.family === 'Венецианские');
const miniCard = (e) => `<a class="card reveal" href="/${effectFile(e)}"><div class="card__media"><img src="${imgAbs(e.mainLocal)}" alt="${escHtml(e.title)} — декоративное покрытие San Marco" loading="lazy" decoding="async"></div><div class="card__body"><span class="card__kicker">№${escHtml(e.number)} · ${escHtml(e.family)}</span><h3 class="card__title">${escHtml(e.title)}</h3><p class="card__copy">${escHtml(e.intro)}</p></div></a>`;
const microHtml = `
  <section class="page-head"><div class="container">
    <nav class="breadcrumbs" aria-label="Навигация"><a href="/">Главная</a><span>/</span><a href="/kraski-briz.html">Краски Бриз</a><span>/</span><span>Микроцемент</span></nav>
    <p class="eyebrow">Краски Бриз · Микроцемент</p>
    <h1 class="display">Микроцемент в Москве</h1>
    <p class="lead">Тонкослойное минеральное покрытие для стен, полов, фасадов, мебели и столешниц: матовая фактура, колеровка и защита поверхности. В Стокдекоре — образцы, расчёт материалов и подбор системы.</p>
    <div class="detail-actions"><button class="button button--accent pressable" type="button" data-call>Позвонить</button><a class="button pressable" href="/showroom.html">Приехать в шоурум</a><a class="button pressable" href="/ceny.html">Цены</a></div>
  </div></section>
  <section class="section"><div class="container detail-layout">
    <div class="detail-media"><div class="detail-visual"><img src="${imgAbs(micro.gallery?.[0])}" alt="Микроцемент Краски Бриз — декоративное покрытие для стен, полов и мебели" loading="eager" decoding="async"></div></div>
    <div>
      <p class="detail-kicker">Краски Бриз · микроцемент и микробетон</p>
      <h2 class="h2">Цена и характеристики</h2>
      <div class="price-block"><strong>от ${num(micro.priceFrom)} ₽ / м²</strong><span class="note">материал, от грунта до защитного слоя; зависит от варианта и фасовки</span></div>
      <ul class="spec-list">
        <li><span>Поверхности</span><span>${escHtml(micro.surfaces)}</span></li>
        <li><span>Варианты</span><span>${escHtml(micro.variantsLabel || micro.variants)}</span></li>
        <li><span>Цвет</span><span>${escHtml(micro.palette)}</span></li>
      </ul>
      <p class="detail-copy">${escHtml(micro.description)}</p>
      <ul class="feature-list">${micro.bullets.map((b) => `<li>${escHtml(b)}</li>`).join('')}</ul>
      <div class="tools-row">${micro.effects.map((x) => `<span>${escHtml(x)}</span>`).join('')}</div>
      <div class="tech-map"><p class="eyebrow">Как наносить микроцемент</p>${micro.steps.map((s, i) => `<div class="tech-step"><span class="tech-step__num">${String(i + 1).padStart(2, '0')}</span><div><strong>${escHtml(s.title)}</strong><p>${escHtml(s.text)}</p></div></div>`).join('')}</div>
      <div class="detail-actions"><button class="button button--accent pressable" type="button" data-call>Позвонить</button><a class="button pressable" href="/kraski-briz.html#briz-microcement">Все варианты Краски Бриз</a></div>
    </div>
  </div></section>
  <section class="section section--tight"><div class="container">
    <h2 class="h2">Где применяют микроцемент</h2>
    <p class="lead">Микроцемент подходит для стен и полов, фасадов, кухонных столешниц, мебели и предметов интерьера. Покрытие создаёт бесшовную матовую поверхность с лёгкими переходами тона и выдерживает влажную уборку. В шоуруме покажем образцы, подберём оттенок по NCS/RAL и рассчитаем расход на ваш объект.</p>
    <div class="detail-actions"><a class="button pressable" href="/kraski-briz.html">Краски Бриз — все направления</a><a class="button pressable" href="/showroom-moskva.html">Шоурум в Москве</a><a class="button pressable" href="/showroom-kirov.html">Шоурум в Кирове</a></div>
  </div></section>`;
pages.push({
  file: 'mikrotsement.html', route: { name: 'info' }, hash: '', noCapture: true, content: microHtml,
  title: 'Микроцемент в Москве: для стен, полов и мебели, цена от 2 200 ₽/м² | Стокдекор',
  description: 'Микроцемент Краски Бриз: тонкослойное покрытие для стен, полов, фасадов, мебели и столешниц. Цена от 2 200 ₽/м², образцы и колеровка в шоуруме Стокдекор в Москве и Кирове.',
  image: micro.gallery?.[0] || 'assets/og-cover.jpg', priority: '0.9', robots: 'index,follow',
  jsonLd: graph([
    breadcrumbs([{ name: 'Главная', url: `${BASE}/` }, { name: 'Краски Бриз', url: brizUrl }, { name: 'Микроцемент', url: `${BASE}/mikrotsement.html` }]),
    { '@type': 'WebPage', '@id': `${BASE}/mikrotsement.html#page`, url: `${BASE}/mikrotsement.html`, name: 'Микроцемент в Москве', inLanguage: 'ru-RU', about: 'Микроцемент Краски Бриз' }
  ]),
  faq: faqs['ceny.html'].slice(0, 1)
});

const venetianHtml = `
  <section class="page-head"><div class="container">
    <nav class="breadcrumbs" aria-label="Навигация"><a href="/">Главная</a><span>/</span><a href="/effekty.html">Эффекты</a><span>/</span><span>Венецианская штукатурка</span></nav>
    <p class="eyebrow">San Marco · Венецианские покрытия</p>
    <h1 class="display">Венецианская штукатурка в Москве</h1>
    <p class="lead">Венецианская штукатурка San Marco — покрытия с эффектом полированного мрамора и глубиной цвета: Stucco Veneziano, Marmorino, Marmo Antico. В шоуруме Artplay покажем образцы, подберём фактуру и оттенок, заколеруем по NCS.</p>
    <div class="detail-actions"><button class="button button--accent pressable" type="button" data-call>Позвонить</button><a class="button pressable" href="/showroom.html">Приехать в шоурум</a><a class="button pressable" href="/ceny.html">Цены</a></div>
  </div></section>
  <section class="section"><div class="container">
    <p class="eyebrow">Каталог · ${venetian.length} эффектов</p>
    <h2 class="h2">Виды венецианской штукатурки San Marco</h2>
    <p class="lead">Выберите фактуру по характеру поверхности: классический полированный мрамор, матовый марморино, состаренный мармо антико или сочетания с лессировкой. В каждой карточке — описание, технологическая карта и материалы.</p>
    <div class="grid-3 compact-card-grid">${venetian.map(miniCard).join('')}</div>
    <div class="detail-actions"><a class="button pressable" href="/material-marmorino.html">Материал Marmorino</a><a class="button pressable" href="/material-stucco-veneto.html">Stucco Veneto</a><a class="button pressable" href="/effekty.html">Все 26 эффектов</a></div>
  </div></section>
  <section class="section section--tight"><div class="container">
    <h2 class="h2">Венецианская штукатурка для стен и интерьера</h2>
    <p class="lead">Венецианская штукатурка создаёт на стене эффект мрамора с игрой света и глубиной. Для тёплых нейтральных интерьеров подходят Marmorino и Stucco Veneziano, для выразительных акцентов — Marmo Antico с лессировкой. Покрытие наносят по технологической карте San Marco; мастера Стокдекора выполняют работы под ключ.</p>
    <div class="detail-actions"><a class="button button--accent pressable" type="button" data-call>Позвонить</a><a class="button pressable" href="/sanmarco.html">О San Marco</a><a class="button pressable" href="/kraski-briz.html">Краски Бриз</a></div>
  </div></section>`;
pages.push({
  file: 'venetsianskaya-shtukatura.html', route: { name: 'info' }, hash: '', noCapture: true, content: venetianHtml,
  title: 'Венецианская штукатурка San Marco в Москве: виды, цены, материалы | Стокдекор',
  description: 'Венецианская штукатурка San Marco в Москве: Stucco Veneziano, Marmorino, Marmo Antico — 6 эффектов с техкартами. Выкрасы, колеровка NCS и нанесение мастерами в Artplay.',
  image: venetian[0]?.gallery?.[0] || 'assets/og-cover.jpg', priority: '0.9', robots: 'index,follow',
  jsonLd: graph([
    breadcrumbs([{ name: 'Главная', url: `${BASE}/` }, { name: 'Эффекты', url: effectsUrl }, { name: 'Венецианская штукатурка', url: `${BASE}/venetsianskaya-shtukatura.html` }]),
    { '@type': 'CollectionPage', '@id': `${BASE}/venetsianskaya-shtukatura.html#page`, url: `${BASE}/venetsianskaya-shtukatura.html`, name: 'Венецианская штукатурка San Marco', inLanguage: 'ru-RU', mainEntity: itemList('Венецианские эффекты San Marco', venetian.map((e) => ({ name: e.title, url: `${BASE}/${effectFile(e)}` }))) }
  ])
});

const cenyRows = products.map((p) => `<tr><td><a href="/${productFile(p)}">${escHtml(p.name)}</a><br><span class="note">${escHtml(p.header)}</span></td><td>от ${num(p.priceFrom)} ₽</td><td>${escHtml(p.prices.map((x) => x.pack).join(', '))}</td></tr>`).join('');
const brizRows = briz.groups.map((g) => `<tr><td><a href="/kraski-briz.html#briz-${g.slug}">${escHtml(g.title)}</a><br><span class="note">${escHtml(g.surfaces)}</span></td><td>${g.priceFrom != null ? `от ${num(g.priceFrom)} ₽` : (g.priceLabel || 'по запросу')}${g.unit === 'м²' ? ' / м²' : ''}</td><td>${escHtml(g.priceNote || 'материал, от грунта до защитного слоя')}</td></tr>`).join('');
const cenyHtml = `
  <section class="page-head"><div class="container">
    <nav class="breadcrumbs" aria-label="Навигация"><a href="/">Главная</a><span>/</span><span>Цены</span></nav>
    <p class="eyebrow">Стокдекор · цены</p>
    <h1 class="display">Цены на декоративную штукатурку</h1>
    <p class="lead">Стоимость материалов San Marco и Краски Бриз, фасовки и ориентиры по цене за м². Цены «от» носят информационный характер — актуальные значения и наличие уточняйте в шоуруме или по телефону.</p>
    <div class="detail-actions"><button class="button button--accent pressable" type="button" data-call>Позвонить</button><a class="button pressable" href="/showroom.html">Приехать в шоурум</a></div>
  </div></section>
  <section class="section"><div class="container">
    <h2 class="h2">Материалы San Marco</h2>
    <table class="price-table"><tbody>${cenyRows}</tbody></table>
    <p class="note">Цены указаны за фасовку и перенесены из каталога Стокдекора и каталога San Marco. Колеровка по NCS/RAL — в шоуруме.</p>
  </div></section>
  <section class="section section--tight"><div class="container">
    <h2 class="h2">Краски Бриз: цены по направлениям</h2>
    <table class="price-table"><tbody>${brizRows}</tbody></table>
    <p class="note">Цены Краски Бриз — ориентир за материал на 1 м² «от грунта до защитного слоя»; оттиски и трафареты в цену не входят. Итог зависит от варианта и фасовки.</p>
  </div></section>
  <section class="section section--tight"><div class="container">
    <h2 class="h2">Стоимость работ по нанесению</h2>
    <p class="lead">Нанесение декоративной штукатурки рассчитывается индивидуально: учитываются площадь, состояние основания, выбранная фактура и количество слоёв. Позвоните в шоурум или пришлите размеры — сориентируем по стоимости после уточнения деталей.</p>
    <div class="detail-actions"><a class="button pressable" href="/materialy.html">Весь каталог материалов</a><a class="button pressable" href="/effekty.html">Все эффекты</a><a class="button pressable" href="/kraski-briz.html">Краски Бриз</a></div>
  </div></section>`;
pages.push({
  file: 'ceny.html', route: { name: 'info' }, hash: '', noCapture: true, content: cenyHtml,
  title: 'Цены на декоративную штукатурку и материалы в Москве | Стокдекор',
  description: 'Цены на материалы San Marco и Краски Бриз: краски, грунты, декоративные штукатурки, микроцемент — от 2 200 ₽/м². Фасовки, ориентиры по стоимости и расчёт работ в шоуруме Стокдекор.',
  image: 'assets/og-cover.jpg', priority: '0.9', robots: 'index,follow',
  jsonLd: graph([
    breadcrumbs([{ name: 'Главная', url: `${BASE}/` }, { name: 'Цены', url: `${BASE}/ceny.html` }]),
    { '@type': 'WebPage', '@id': `${BASE}/ceny.html#page`, url: `${BASE}/ceny.html`, name: 'Цены на декоративную штукатурку и материалы', inLanguage: 'ru-RU' }
  ])
});

const branchExtra = {
  moscow: {
    file: 'showroom-moskva.html', titleCity: 'Москва',
    h1: 'Шоурум декоративных покрытий в Москве — Artplay',
    lead: 'Шоурум Стокдекор в Центре дизайна Artplay: здесь можно посмотреть и потрогать образцы San Marco и Краски Бриз, заказать выкрас, подобрать цвет по NCS/RAL и забрать материалы со склада.',
    address: 'Москва, ул. Нижняя Сыромятническая, 10, стр. 9, Центр дизайна Artplay, помещение 321',
    hours: 'Пн–сб, 10:00–18:00', phones: ['+7 495 109-29-77', '+7 925 289-55-83'],
    mapUrl: 'https://yandex.ru/maps/org/stokdekor/123768342778/',
    features: ['Выкрасы и образцы поверхностей — можно посмотреть и потрогать', 'Сделаем выкрас при вас — по выбранной фактуре и цвету', 'Подбор покрытия и цвета, колеровка на месте', 'Собственная мастерская и склад — материалы можно забрать сразу']
  },
  kirov: {
    file: 'showroom-kirov.html', titleCity: 'Киров',
    h1: 'Шоурум декоративных покрытий в Кирове',
    lead: 'Шоурум Стокдекор в Кирове: образцы San Marco и Краски Бриз, выкрасы, консультация и расчёт материалов на объект, покупка и самовывоз.',
    address: 'Киров, ул. Ленина, 190',
    hours: 'Пн–пт, 10:00–17:00', phones: ['+7 953 130-77-74', '+7 912 826-88-21'],
    mapUrl: 'https://yandex.ru/maps/?text=Киров%2C%20улица%20Ленина%2C%20190&z=17',
    features: ['Сделаем выкрас при вас — поможем выбрать фактуру и оттенок', 'Консультация и расчёт материалов на объект', 'Образцы San Marco и Краски Бриз в шоуруме', 'Покупка материалов и самовывоз, помощь с доставкой на объект']
  }
};
for (const [cityKey, b] of Object.entries(branchExtra)) {
  const bUrl = `${BASE}/${b.file}`;
  const html = `
  <section class="page-head"><div class="container">
    <nav class="breadcrumbs" aria-label="Навигация"><a href="/">Главная</a><span>/</span><a href="/showroom.html">Шоурум</a><span>/</span><span>${b.titleCity}</span></nav>
    <p class="eyebrow">Шоурум · ${b.titleCity}</p>
    <h1 class="display">${escHtml(b.h1)}</h1>
    <p class="lead">${escHtml(b.lead)}</p>
    <div class="detail-actions">${b.phones.map((ph, i) => `<a class="button pressable${i === 0 ? ' button--accent' : ''}" href="tel:${ph.replace(/[^\d+]/g, '')}">${escHtml(ph)}</a>`).join('')}<a class="button pressable" href="${b.mapUrl}" target="_blank" rel="noopener noreferrer">Построить маршрут</a></div>
  </div></section>
  <section class="section"><div class="container detail-layout">
    <div>
      <h2 class="h2">Адрес и часы работы</h2>
      <ul class="spec-list">
        <li><span>Город</span><span>${b.titleCity}</span></li>
        <li><span>Адрес</span><span>${escHtml(b.address)}</span></li>
        <li><span>Часы работы</span><span>${escHtml(b.hours)}</span></li>
        <li><span>Телефоны</span><span>${b.phones.map((ph) => `<a href="tel:${ph.replace(/[^\d+]/g, '')}">${escHtml(ph)}</a>`).join(', ')}</span></li>
      </ul>
      <p class="detail-copy">Приходите без записи: посмотрите образцы, выберите цвет, закажите колеровку и обсудите ремонт с мастерами. В шоуруме представлены San Marco и Краски Бриз, а также выкрасы для подбора оттенка.</p>
      <div class="detail-actions"><button class="button button--accent pressable" type="button" data-call>Позвонить</button><a class="button pressable" href="/showroom.html">Все шоурумы и карты</a><a class="button pressable" href="/ceny.html">Цены</a></div>
    </div>
    <div>
      <h2 class="h2">Что можно сделать в шоуруме</h2>
      <ul class="feature-list">${b.features.map((f) => `<li>${escHtml(f)}</li>`).join('')}</ul>
      <div class="detail-actions"><a class="button pressable" href="/effekty.html">Каталог эффектов</a><a class="button pressable" href="/materialy.html">Материалы</a><a class="button pressable" href="/kraski-briz.html">Краски Бриз</a></div>
    </div>
  </div></section>`;
  pages.push({
    file: b.file, route: { name: 'info' }, hash: '', noCapture: true, content: html,
    title: `${b.h1} — адрес, часы работы, телефон | Стокдекор`,
    description: `${b.h1}: ${b.address}. Часы работы: ${b.hours}. Телефоны: ${b.phones.join(', ')}. Образцы San Marco и Краски Бриз, выкрасы и колеровка.`,
    image: 'assets/og-cover.jpg', priority: '0.8', robots: 'index,follow',
    jsonLd: graph([
      breadcrumbs([{ name: 'Главная', url: `${BASE}/` }, { name: 'Шоурум', url: showroomUrl }, { name: b.titleCity, url: bUrl }]),
      { '@type': 'HomeAndConstructionBusiness', '@id': cityKey === 'moscow' ? `${BASE}/#moscow` : `${BASE}/#kirov`, name: `Стокдекор — шоурум декоративных покрытий, ${b.titleCity}`, url: bUrl, image: `${BASE}/assets/og-cover.jpg`, telephone: b.phones[0], priceRange: '₽₽', address: { '@type': 'PostalAddress', streetAddress: b.address, addressLocality: b.titleCity, addressCountry: 'RU' }, openingHoursSpecification: [{ '@type': 'OpeningHoursSpecification', dayOfWeek: cityKey === 'moscow' ? ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'] : ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: cityKey === 'moscow' ? '10:00' : '10:00', closes: cityKey === 'moscow' ? '18:00' : '17:00' }], areaServed: b.titleCity }
    ]),
    related: [['/showroom.html', 'Все шоурумы и карты'], ['/ceny.html', 'Цены']]
  });
}

/* ---- Раздел «Статьи» ---- */
const tessutiImg = briz.groups.find((g) => g.slug === 'tessuti')?.gallery?.[0] || 'assets/og-cover.jpg';
const diyImg = effects[0]?.gallery?.[0] || effects[0]?.mainLocal || 'assets/og-cover.jpg';
const waxImg = briz.groups.find((g) => g.slug === 'vintage')?.gallery?.[0] || 'assets/og-cover.jpg';
const articles = [
  {
    file: 'statiya-mokryy-shelk.html', slug: 'mokryy-shelk', route: { name: 'article', param: 'mokryy-shelk' },
    title: 'Мокрый шёлк: что это, как наносится и чем заменить | Стокдекор',
    h1: 'Мокрый шёлк: что это и как его наносят',
    image: tessutiImg, date: '2026-12-22',
    excerpt: 'Разбираем эффект мокрого шёлка: из чего состоит покрытие, как его наносят пошагово, какие инструменты нужны и чем похожие фактуры представлены в Стокдекоре.',
    body: `
      <p>Мокрый шёлк — декоративное покрытие, которое создаёт на стене эффект мерцающей ткани с перламутровым переливом. Рисунок получается за счёт растяжки двух-трёх близких оттенков: свет меняет восприятие поверхности, и стена выглядит то теплее, то холоднее. Это не отдельная «краска», а система из базового слоя и декоративного финиша с защитой.</p>
      <h2>Где применяют мокрый шёлк</h2>
      <ul class="feature-list">
        <li>Гостиные, спальни, прихожие и кабинеты — там, где нужен мягкий акцент без яркого рисунка.</li>
        <li>Потолки и ниши: покрытие хорошо смотрится при направленном и рассеянном свете.</li>
        <li>Зоны с умеренной влажностью при использовании подходящего защитного слоя; для ванных и кухонь подбирайте влагостойкую систему.</li>
      </ul>
      <h2>Как наносят: пошагово</h2>
      <div class="tech-map">
        <div class="tech-step"><span class="tech-step__num">01</span><div><strong>Подготовка основания</strong><p>Поверхность очищают, выравнивают и грунтуют. Для рыхлых и впитывающих стен используйте укрепляющий грунт, для сложных оснований — подходящую грунтовку по инструкции производителя.</p></div></div>
        <div class="tech-step"><span class="tech-step__num">02</span><div><strong>Базовый слой</strong><p>Базовое покрытие наносят ровным слоем и дают высохнуть. Именно от базы зависит итоговый оттенок и глубина эффекта.</p></div></div>
        <div class="tech-step"><span class="tech-step__num">03</span><div><strong>Декоративный слой</strong><p>Финишную массу распределяют кельмой или шпателем, затем «растягивают» по поверхности в разных направлениях, создавая характерные переливы и волны. Работают небольшими участками, чтобы не было стыков.</p></div></div>
        <div class="tech-step"><span class="tech-step__num">04</span><div><strong>Защита</strong><p>После высыхания наносят защитный состав, подходящий к выбранной системе: он облегчает уход и повышает стойкость к истиранию.</p></div></div>
      </div>
      <h2>Какие инструменты нужны</h2>
      <p>Обычно нужны набор шпателей или кельм, малярная лента, грунтовка, валик для базового слоя и защитный состав. Для сложных переходов мастера используют несколько кельм разной ширины. Расход зависит от фактуры и толщины слоя: точные значения смотрите в карточках материалов и технологических картах.</p>
      <h2>Чем заменить мокрый шёлк в Стокдекоре</h2>
      <p>Похожие переливы дают декоративные краски San Marco Cadoro и Cadoro Velvet: первая создаёт эффект жидкого шёлка с мягким блеском, вторая — бархатистую поверхность с серебристым свечением. В линейке Краски Бриз есть направление «Ткани и шёлк» — фактуры, имитирующие тканое полотно.</p>
      <p>Самый точный способ выбрать — приехать в шоурум в Москве (Artplay) или Кирове и посмотреть выкрасы при разном освещении. Позвоните нам, и мы подберём систему, рассчитаем материалы и при необходимости порекомендуем мастеров.</p>
      <div class="detail-actions"><a class="button button--accent pressable" href="/effekty/kraski-briz/#briz-tessuti">Краски Бриз: Ткани и шёлк</a><a class="button pressable" href="/materialy/cadoro-bianco/">Cadoro Bianco</a><a class="button pressable" href="/materialy/cadoro-velvet-argento/">Cadoro Velvet Argento</a></div>`
  },
  {
    file: 'statiya-dekorativnaya-shtukatura-svoimi-rukami.html', slug: 'dekorativnaya-shtukatura-svoimi-rukami', route: { name: 'article', param: 'dekorativnaya-shtukatura-svoimi-rukami' },
    title: 'Декоративная штукатурка своими руками: пошагово для начинающих | Стокдекор',
    h1: 'Декоративная штукатурка своими руками: пошаговый гид',
    image: diyImg, date: '2026-12-22',
    excerpt: 'Пошаговая инструкция для тех, кто хочет освоить декоративную штукатурку самостоятельно: подготовка стен, инструменты, техника нанесения и типичные ошибки.',
    body: `
      <p>Декоративную штукатурку можно нанести своими руками, если правильно подготовить стены и выбрать простую фактуру. Начинать лучше с небольших участков — например, стены в прихожей или акцентной зоны в гостиной. Ниже — понятный порядок действий и что понадобится.</p>
      <h2>Что понадобится</h2>
      <ul class="feature-list">
        <li>Грунт и материалы выбранной системы: база и декоративный финиш.</li>
        <li>Кельмы и шпатели разных размеров, валик или кисть для грунта, малярная лента и плёнка для защиты пола.</li>
        <li>Ведро для замеса, миксер и средства индивидуальной защиты.</li>
      </ul>
      <h2>Подготовка основания</h2>
      <p>Стена должна быть чистой, сухой и прочной. Трещины и перепады заделывают, старые осыпающиеся покрытия удаляют. Для рыхлых оснований используют укрепляющий грунт, для сильновпитывающих — грунт с подходящим расходом. Не забывайте выдерживать время сушки между слоями — это важно не меньше, чем сама техника.</p>
      <h2>Техника нанесения</h2>
      <div class="tech-map">
        <div class="tech-step"><span class="tech-step__num">01</span><div><strong>Базовый слой</strong><p>Базовый состав наносят валиком или кельмой равномерно, без пропусков, и дают высохнуть.</p></div></div>
        <div class="tech-step"><span class="tech-step__num">02</span><div><strong>Фактурный слой</strong><p>Массу наносят небольшими участками и формируют рисунок кельмой, шпателем или валиком. Не разводите один участок дольше 5–10 минут — иначе появятся стыки.</p></div></div>
        <div class="tech-step"><span class="tech-step__num">03</span><div><strong>Финиш и защита</strong><p>После полного высыхания поверхность при необходимости акцентируют лессировкой или покрывают защитным составом.</p></div></div>
      </div>
      <h2>Типичные ошибки новичков</h2>
      <ul class="feature-list">
        <li>Работа без грунта или по непросохшему основанию — покрытие может отслоиться.</li>
        <li>Попытка сделать сложную венецианскую фактуру с первого раза — лучше начать с простых текстур.</li>
        <li>Разные замесы на одном участке — цвет и фактура могут отличаться; замешивайте объём с запасом.</li>
        <li>Отсутствие защитного слоя — поверхность быстрее собирает загрязнения.</li>
      </ul>
      <h2>С чего начать в Стокдекоре</h2>
      <p>В каталоге представлены 26 эффектов San Marco с технологическими картами и 16 материалов, а Краски Бриз предлагают простые в работе системы: арт-бетон, винтаж, металлы и микроцемент. В шоуруме в Artplay можно взять образцы и потренироваться на выкрасе, а на практических мастер-классах (3–4 часа, 4 500 ₽) мы показываем технику нанесения и отвечаем на вопросы. Если сомневаетесь в своих силах, наши мастера выполнят работу под ключ.</p>
      <div class="detail-actions"><a class="button button--accent pressable" href="/effekty/">Все эффекты</a><a class="button pressable" href="/materialy/">Материалы</a><a class="button pressable" href="/showroom/">Шоурум и мастер-классы</a></div>`
  },
  {
    file: 'statiya-lak-i-vosk.html', slug: 'lak-i-vosk', route: { name: 'article', param: 'lak-i-vosk' },
    title: 'Лак и воск для декоративной штукатурки: зачем и как выбрать | Стокдекор',
    h1: 'Лак и воск для декоративной штукатурки',
    image: waxImg, date: '2026-12-22',
    excerpt: 'Зачем защищать декоративную штукатурку лаком или воском, чем отличаются матовые и глянцевые составы, как выбрать защиту для стен в разных помещениях.',
    body: `
      <p>Декоративная штукатурка — это не только фактура, но и поверхность, которая ежедневно контактирует с руками, мебелью, влагой и бытовой химией. Защитный слой — лак, воск или специальный финиш — продлевает срок службы покрытия и меняет его восприятие: делает цвет глубже, а фактуру — более выразительной или, наоборот, матовой.</p>
      <h2>Зачем нужна защита</h2>
      <ul class="feature-list">
        <li>Снижает истирание и риск появления пятен в местах частого контакта.</li>
        <li>Упрощает уход: большинство загрязнений удаляются мягкой влажной тряпкой.</li>
        <li>Позволяет регулировать блеск: от глубокого мата до лёгкого перламутрового сияния.</li>
      </ul>
      <h2>Воск или лак?</h2>
      <p><strong>Воск</strong> даёт мягкий бархатистый эффект, хорошо подходит для «тёплых» фактур и интерьеров, где важна тактильность. Он обычно требует периодического обновления в зонах активного контакта.</p>
      <p><strong>Лак</strong> образует более прочную плёнку, бывает матовым, полуматовым и глянцевым. Для прихожих, кухонь и общественных зон чаще выбирают износостойкие матовые составы; для декоративных акцентов — глянцевые или с эффектом мокрого камня.</p>
      <h2>Как выбрать</h2>
      <ol class="feature-list">
        <li>Учитывайте помещение: влажные зоны требуют влагостойкой системы, зоны с интенсивным движением — повышенной износостойкости.</li>
        <li>Сочетайте с фактурой: венецианскую штукатурку и марморино часто подчёркивают блеском, а фактурные и матовые покрытия — матовым финишем.</li>
        <li>Тестируйте на выкрасе: нанесите выбранный состав на небольшой образец и посмотрите при дневном и тёплом свете.</li>
      </ol>
      <h2>Уход</h2>
      <p>Не используйте абразивные губки и агрессивные растворители. Достаточно мягкой влажной уборки. Если защитный слой со временем потерял вид, его можно обновить локально или по всей площади — уточните совместимость составов у продавца.</p>
      <p>В Стокдекоре подберут защитный состав под выбранную систему San Marco или Краски Бриз и покажут образцы в шоуруме. Не уверены, что подойдёт именно вашему покрытию? Позвоните или приезжайте с фото — поможем.</p>
      <div class="detail-actions"><a class="button button--accent pressable" href="/materialy/">Материалы</a><a class="button pressable" href="/effekty/">Эффекты</a><a class="button pressable" href="/showroom/">Шоурум</a></div>`
  }
];

const articleCard = (a) => `<a class="card reveal pressable" href="/stati/${a.file.replace(/^statiya-/, '').replace(/\.html$/, '')}/">
  <div class="card__media"><img src="${imgAbs(a.image)}" alt="${escHtml(a.h1)}" loading="lazy" decoding="async"></div>
  <div class="card__body"><span class="card__kicker">Статья · Стокдекор</span><h3 class="card__title">${escHtml(a.h1)}</h3><p class="card__copy">${escHtml(a.excerpt)}</p><div class="card__foot"><span class="note">Читать статью</span><span class="card__arrow" aria-hidden="true">→</span></div></div>
</a>`;

pages.push({
  file: 'stati.html', route: { name: 'articles' }, hash: '', noCapture: true,
  content: `<section class="page-head"><div class="container">
    <nav class="breadcrumbs" aria-label="Навигация"><a href="/">Главная</a><span>/</span><span>Статьи</span></nav>
    <p class="eyebrow">Журнал Стокдекор</p>
    <h1 class="display">Статьи о декоративных покрытиях</h1>
    <p class="lead">Понятные гиды по фактурам, материалам и уходу: как выбрать декоративную штукатурку, чем отличаются эффекты, как подготовить стены и не ошибиться с исполнением. Пишем то, что спрашивают в шоуруме.</p>
  </div></section>
  <section class="section"><div class="container"><div class="grid-3 compact-card-grid">${articles.map(articleCard).join('')}</div>
    <div class="detail-actions"><a class="button button--accent pressable" href="/effekty/">Подобрать эффект</a><a class="button pressable" href="/showroom/">Приехать в шоурум</a><a class="button pressable" href="/ceny/">Цены</a></div>
  </div></section>`,
  title: 'Статьи о декоративных покрытиях и штукатурке | Стокдекор',
  description: 'Статьи Стокдекора о декоративных покрытиях: мокрый шёлк, декоративная штукатурка своими руками, лак и воск, подбор фактур, уход. Практические советы мастеров из Artplay.',
  image: tessutiImg, priority: '0.7', robots: 'index,follow',
  jsonLd: graph([
    breadcrumbs([{ name: 'Главная', url: `${BASE}/` }, { name: 'Статьи', url: `${BASE}/stati.html` }]),
    { '@type': 'CollectionPage', '@id': `${BASE}/stati.html#page`, url: `${BASE}/stati.html`, name: 'Статьи о декоративных покрытиях', inLanguage: 'ru-RU', mainEntity: itemList('Статьи Стокдекора', articles.map((a) => ({ name: a.h1, url: `${BASE}/${a.file}` }))) }
  ]),
  faq: [{ q: 'О чём статьи Стокдекора?', a: 'О декоративных покрытиях простыми словами: как выбрать фактуру и цвет, как наносят мокрый шёлк и другие эффекты, что нужно для самостоятельной работы, зачем защищать штукатурку лаком или воском.' }],
  related: [['/effekty/', 'Все эффекты'], ['/materialy/', 'Материалы'], ['/showroom/', 'Шоурум']]
});

for (const a of articles) {
  pages.push({
    file: a.file, route: a.route, hash: '', noCapture: true,
    content: `<section class="page-head"><div class="container">
      <nav class="breadcrumbs" aria-label="Навигация"><a href="/">Главная</a><span>/</span><a href="/stati/">Статьи</a><span>/</span><span>${escHtml(a.h1)}</span></nav>
      <p class="eyebrow">Статья · Стокдекор</p>
      <h1 class="display">${escHtml(a.h1)}</h1>
      <p class="lead">${escHtml(a.excerpt)}</p>
    </div></section>
    <section class="section"><div class="container article-content">${a.body}
      <div class="detail-actions"><a class="button button--accent pressable" href="/showroom/">Приехать в шоурум</a><a class="button pressable" href="/stati/">Все статьи</a></div>
    </div></section>`,
    title: a.title,
    description: a.excerpt,
    image: a.image, priority: '0.7', robots: 'index,follow',
    jsonLd: graph([
      breadcrumbs([{ name: 'Главная', url: `${BASE}/` }, { name: 'Статьи', url: `${BASE}/stati.html` }, { name: a.h1, url: `${BASE}/${a.file}` }]),
      { '@type': 'Article', '@id': `${BASE}/${a.file}#article`, headline: a.h1, description: a.excerpt, image: `${BASE}/${String(a.image).replace(/^\/+/, '')}`, datePublished: a.date, dateModified: a.date, inLanguage: 'ru-RU', author: { '@type': 'Organization', name: 'Стокдекор', url: `${BASE}/` }, publisher: { '@type': 'Organization', name: 'Стокдекор', url: `${BASE}/` }, mainEntityOfPage: `${BASE}/${a.file}` }
    ])
  });
}

for (const page of pages) {
  if (faqs[page.file]) page.faq = faqs[page.file];
  if (related[page.file]) page.related = related[page.file];
}

const template = cleanTemplate(rawTemplate);
const captureShell = template
  .replace(/<main id="app"[^>]*>[\s\S]*?<\/main>/i, '<main id="app" tabindex="-1"></main>')
  .replace(/<script src="\/?app\.js"><\/script>/, '<script>window.__FORCE_SPA__ = true;</script>\n  <script src="/app.js"></script>');
if (!captureShell.includes('window.__FORCE_SPA__')) throw new Error('Не удалось собрать _capture.html');

const mime = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8', '.svg': 'image/svg+xml', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
  '.png': 'image/png', '.webp': 'image/webp', '.avif': 'image/avif', '.woff2': 'font/woff2', '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8'
};
const server = http.createServer((req, res) => {
  try {
    const u = new URL(req.url, 'http://127.0.0.1');
    if (u.pathname === '/_capture.html') {
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' });
      res.end(captureShell);
      return;
    }
    let rel = decodeURIComponent(u.pathname);
    if (rel.endsWith('/')) rel += 'index.html';
    const file = path.resolve(siteDir, '.' + rel);
    if (!file.startsWith(path.resolve(siteDir)) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Not found');
      return;
    }
    res.writeHead(200, { 'Content-Type': mime[path.extname(file).toLowerCase()] || 'application/octet-stream', 'Cache-Control': 'no-store' });
    fs.createReadStream(file).pipe(res);
  } catch (err) {
    res.writeHead(500); res.end(String(err));
  }
});

function rewriteHashHrefs(html) {
  return html.replace(/href="#\/([^"]*)"/g, (full, rest) => {
    const clean = rest.replace(/&amp;/g, '&');
    const [pathPart, anchor = ''] = clean.split('#');
    const [rawPath, query = ''] = pathPart.split('?');
    const parts = rawPath.split('/').filter(Boolean);
    const name = parts[0] || 'home';
    const param = parts[1] ? decodeURIComponent(parts[1]) : '';
    const suffix = anchor ? `#${anchor}` : '';
    switch (name) {
      case 'home': return 'href="/"';
      case 'effects': case 'solutions': return 'href="/effekty.html"';
      case 'catalog': return 'href="/materialy.html"';
      case 'sanmarco': return 'href="/sanmarco.html"';
      case 'briz': return `href="/kraski-briz.html${suffix}"`;
      case 'showroom': return 'href="/showroom.html"';
      case 'product': {
        const p = products.find((x) => x.slug === param);
        return p ? `href="/${productFile(p)}"` : full;
      }
      case 'effect': case 'solution': {
        const e = effects.find((x) => x.id === param || x.number === param);
        return e ? `href="/${effectFile(e)}"` : full;
      }
      default: return full;
    }
  });
}

function makePage(page, content) {
  let html = template;
  const absUrl = `${BASE}/${page.file === 'index.html' ? '' : page.file}`;
  const img = abs(page.image);
  const clean = (re, value, label) => {
    if (!re.test(html)) throw new Error(`В шаблоне не найден тег: ${label}`);
    html = html.replace(re, () => value);
  };
  clean(/<title>[\s\S]*?<\/title>/i, `<title>${escHtml(page.title)}</title>`, 'title');
  clean(/<meta name="description" content="[^"]*">/i, `<meta name="description" content="${escAttr(page.description)}">`, 'description');
  clean(/<meta name="robots"[^>]*>/i, `<meta name="robots" content="${page.robots || 'index,follow'}" data-robots>`, 'robots');
  clean(/<link rel="canonical" href="[^"]*">/i, `<link rel="canonical" href="${absUrl}">`, 'canonical');
  clean(/<meta property="og:type" content="[^"]*">/i, '<meta property="og:type" content="website">', 'og:type');
  clean(/<meta property="og:title" content="[^"]*">/i, `<meta property="og:title" content="${escAttr(page.title)}">`, 'og:title');
  clean(/<meta property="og:description" content="[^"]*">/i, `<meta property="og:description" content="${escAttr(page.description)}">`, 'og:description');
  clean(/<meta property="og:url" content="[^"]*">/i, `<meta property="og:url" content="${absUrl}">`, 'og:url');
  clean(/<meta property="og:image" content="[^"]*">/i, `<meta property="og:image" content="${img}">`, 'og:image');
  clean(/<meta property="og:image:alt" content="[^"]*">/i, `<meta property="og:image:alt" content="${escAttr(page.title)}">`, 'og:image:alt');
  clean(/<meta name="twitter:title" content="[^"]*">/i, `<meta name="twitter:title" content="${escAttr(page.title)}">`, 'twitter:title');
  clean(/<meta name="twitter:description" content="[^"]*">/i, `<meta name="twitter:description" content="${escAttr(page.description)}">`, 'twitter:description');
  clean(/<meta name="twitter:image" content="[^"]*">/i, `<meta name="twitter:image" content="${img}">`, 'twitter:image');
  let jsonLd = page.jsonLd;
  if (page.faq) {
    const faqNode = faqPageNode(page.faq);
    jsonLd = jsonLd && jsonLd['@graph']
      ? { ...jsonLd, '@graph': [...jsonLd['@graph'], faqNode] }
      : { '@context': 'https://schema.org', '@graph': [jsonLd, faqNode] };
  }
  const ld = JSON.stringify(jsonLd, null, 2).replace(/</g, '\\u003c');
  clean(/<script type="application\/ld\+json">[\s\S]*?<\/script>/i, `<script type="application/ld+json">\n${ld}\n  </script>`, 'json-ld');
  const relatedHtml = page.related
    ? `<div class="related-links"><p class="related-links__title">Полезные разделы</p><nav class="related-links__grid" aria-label="Полезные разделы">${page.related.map(([url, label]) => `<a class="related-card pressable" href="${url}"><span class="related-card__title">${escHtml(label)}</span><span class="related-card__hint">${escHtml(relatedHint(url))}</span></a>`).join('')}</nav></div>`
    : '';
  let extras = '';
  if (page.faq) {
    extras += `<section class="section section--tight"><div class="container"><p class="eyebrow">Вопросы и ответы</p><h2 class="h2">Частые вопросы</h2><div class="faq-list">${page.faq.map((x) => `<details class="faq-item"><summary>${escHtml(x.q)}</summary><p>${escHtml(x.a)}</p></details>`).join('')}</div>${relatedHtml}</div></section>`;
  } else if (relatedHtml) {
    extras += `<section class="section section--tight"><div class="container">${relatedHtml}</div></section>`;
  }
  const safeContent = rewriteHashHrefs(content + extras);
  html = html.replace(/<main id="app"[^>]*>[\s\S]*?<\/main>/i, () => `<main id="app" tabindex="-1">${safeContent}</main>`);
  const routeScript = `<script>window.__PAGE_ROUTE__ = ${JSON.stringify(page.route)};</script>`;
  html = html.replace(/<script src="\/?app\.js"><\/script>/, () => `${routeScript}\n  <script src="/app.js"></script>`);
  if (page.file === '404.html') html = html.replace('<meta charset="utf-8">', '<meta charset="utf-8">\n  <base href="/">');
  return html;
}

async function dump(hash) {
  const url = `http://127.0.0.1:${port}/_capture.html${hash}`;
  const { stdout: out } = await execFileAsync(chrome, [
    '--headless', '--disable-gpu', '--no-sandbox', '--hide-scrollbars', '--disable-dev-shm-usage',
    '--window-size=1280,900', '--virtual-time-budget=3000', '--dump-dom', url
  ], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024, timeout: 90000, windowsHide: true });
  const match = out.match(/<main id="app"[^>]*>([\s\S]*?)<\/main>/i);
  if (!match) throw new Error(`Не удалось извлечь #app для ${hash || '(home)'}`);
  const content = match[1];
  if (!content.trim()) throw new Error(`Пустой #app для ${hash || '(home)'}`);
  return content;
}

let port = 0;
try {
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  port = server.address().port;

  const generated = [];
  for (const page of pages) {
    const content = page.noCapture ? page.content : await dump(page.hash);
    if (!page.noCapture && page.file === 'effekty.html' && !content.includes(effects[effects.length - 1].title) && content.includes('data-effect-grid')) {
      console.warn('Внимание: на странице эффектов может быть неполный список');
    }
    let html = makePage(page, content);
    if (/href="#\//.test(html)) throw new Error(`Остались hash-ссылки в ${page.file}`);
    fs.writeFileSync(path.join(siteDir, page.file), html, 'utf8');
    generated.push(page.file);
    console.log(`✓ ${page.file} (${html.length} байт)`);
  }

  const lastmod = new Date().toISOString().slice(0, 10);
  const sitemapPages = pages.filter((p) => !p.noSitemap);
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapPages.map((p) => {
    const loc = `${BASE}/${p.file === 'index.html' ? '' : p.file}`;
    return `  <url>\n    <loc>${loc.replace(/&/g, '&amp;')}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <priority>${p.priority}</priority>\n  </url>`;
  }).join('\n')}\n</urlset>\n`;
  fs.writeFileSync(path.join(siteDir, 'sitemap.xml'), sitemap, 'utf8');
  console.log(`✓ sitemap.xml (${sitemapPages.length} URL)`);
  const llms = `# Стокдекор — декоративные покрытия San Marco и Краски Бриз

> Стокдекор — шоурум и мастерская декоративных покрытий в Москве (Центр дизайна Artplay, ул. Нижняя Сыромятническая, 10, стр. 9, помещение 321) и Кирове (ул. Ленина, 190). San Marco (Италия): 26 эффектов, 16 материалов, выкрасы Cadoro, Cadoro Velvet и Marco Polo Luxury. Краски Бриз (Россия): 9 направлений, включая арт-бетон, ржавчину и окислы, металлы, ткани и шёлк, камень и мрамор, замшу, микробетон и микроцемент.

## Ключевые страницы
- Главная: https://stockdecor.ru/ — декоративные покрытия San Marco и Краски Бриз, Москва и Киров
- Эффекты (26): https://stockdecor.ru/effekty.html
- Венецианская штукатурка: https://stockdecor.ru/venetsianskaya-shtukatura.html
- Материалы (16): https://stockdecor.ru/materialy.html
- San Marco: https://stockdecor.ru/sanmarco.html
- Краски Бриз: https://stockdecor.ru/kraski-briz.html
- Микроцемент: https://stockdecor.ru/mikrotsement.html
- Цены: https://stockdecor.ru/ceny.html
- Шоурум: https://stockdecor.ru/showroom.html
- Шоурум в Москве (Artplay): https://stockdecor.ru/showroom-moskva.html
- Шоурум в Кирове: https://stockdecor.ru/showroom-kirov.html

## Контакты
- Москва, Artplay: +7 495 109-29-77, +7 925 289-55-83; пн–сб 10:00–18:00
- Киров, ул. Ленина, 190: +7 953 130-77-74, +7 912 826-88-21; пн–пт 10:00–17:00
- Карта сайта: https://stockdecor.ru/sitemap.xml
`;
  fs.writeFileSync(path.join(siteDir, 'llms.txt'), llms, 'utf8');
  console.log('✓ llms.txt');
  console.log(`Готово: ${generated.length} HTML-файлов, ${sitemapPages.length} страниц в sitemap + 404.`);
} finally {
  server.close();
}
