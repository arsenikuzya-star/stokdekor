/* =========================================================
   Стокдекор — новая_light-галерея
   ========================================================= */

(() => {
  const app = document.getElementById('app');
  const header = document.querySelector('[data-header]');
  const menuPanel = document.querySelector('[data-menu-panel]');
  const menuScrim = document.querySelector('[data-menu-scrim]');
  const menuToggle = document.querySelector('.menu-toggle');
  const sheet = document.querySelector('[data-quick-sheet]');
  const sheetScrim = document.querySelector('[data-sheet-scrim]');
  const sheetBody = document.querySelector('[data-sheet-body]');
  const sheetClose = document.querySelector('[data-sheet-close]');

  const rub = (v) => new Intl.NumberFormat('ru-RU').format(Number(v) || 0) + ' ₽';
  const plural = (n, one, few, many) => {
    const mod10 = n % 10, mod100 = n % 100;
    if (mod10 === 1 && mod100 !== 11) return one;
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few;
    return many;
  };
  const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const cut = (s, n = 150) => s.length > n ? s.slice(0, n).trimEnd() + '…' : s;
  const tidy = (s) => String(s || '')
    .replace(/водой на (\d+\s*[-–]\s*\d+)\s*%\s*водой/gi, 'водой на $1%')
    .replace(/\s+/g, ' ')
    .trim();
  const productImage = (p) => `assets/products/${p.slug}.webp`;
  const assetUrl = (u) => {
    const s = String(u || '');
    return /^(?:[a-z]+:)?\/\//i.test(s) || s.startsWith('data:') || s.startsWith('/') ? s : '/' + s;
  };

  const PAGE_URLS = {
    home: '/',
    effects: '/effekty/',
    catalog: '/materialy/',
    sanmarco: '/effekty/san-marco/',
    briz: '/effekty/kraski-briz/',
    showroom: '/showroom/',
    articles: '/stati/'
  };
  const effectUrl = (id) => `${PAGE_URLS.effects}${encodeURIComponent(String(id))}/`;
  const productUrl = (slug) => `${PAGE_URLS.catalog}${encodeURIComponent(String(slug))}/`;

  /* Адаптивные изображения: AVIF + WebP из images.js */
  const variantMeta = (src) => (typeof imageVariants !== 'undefined' && imageVariants[src]) || null;
  const variantSrc = (src, w, ext, origW) => (ext === 'webp' && w === origW ? src : src.replace(/\.webp$/i, `-${w}.${ext}`));
  const srcSetFor = (src, ext) => {
    const meta = variantMeta(src);
    if (!meta) return '';
    return meta.widths.map((w) => `${assetUrl(variantSrc(src, w, ext, meta.w))} ${w}w`).join(', ');
  };
  const SIZES = {
    detail: '(max-width: 1050px) 92vw, 560px',
    brizDetail: '(max-width: 900px) 92vw, 520px',
    thumb: '74px',
    card3: '(max-width: 680px) 46vw, (max-width: 1050px) 31vw, 400px',
    card4: '(max-width: 1050px) 46vw, 300px',
    collection: '(max-width: 760px) 62vw, (max-width: 1050px) 36vw, 30vw',
    brizTeaser: '(max-width: 760px) 46vw, 400px',
    brizCover: '(max-width: 560px) 45vw, 112px',
    sheet: '(max-width: 760px) 92vw, 640px',
    swatch: '(max-width: 760px) 92vw, 420px',
    swatchThumb: '64px'
  };
  function responsiveImg(src, alt, { sizes = '100vw', loading = 'lazy', decoding = 'async', fetchpriority = '', className = '' } = {}) {
    const meta = variantMeta(src);
    const attrs = [
      `alt="${esc(alt)}"`,
      `decoding="${decoding}"`,
      loading ? `loading="${loading}"` : '',
      fetchpriority ? `fetchpriority="${fetchpriority}"` : '',
      className ? `class="${className}"` : '',
      'draggable="false"'
    ].filter(Boolean).join(' ');
    if (!meta) return `<img src="${esc(assetUrl(src))}" ${attrs}>`;
    return `<picture><source type="image/avif" srcset="${srcSetFor(src, 'avif')}" sizes="${sizes}"><img src="${esc(assetUrl(src))}" srcset="${srcSetFor(src, 'webp')}" sizes="${sizes}" ${attrs}></picture>`;
  }
  function setResponsiveSrc(img, src) {
    if (!img) return;
    const meta = variantMeta(src);
    const pic = img.closest('picture');
    const source = pic ? pic.querySelector('source') : null;
    if (meta) {
      if (source) {
        source.srcset = srcSetFor(src, 'avif');
        if (img.sizes) source.sizes = img.sizes;
      }
      img.srcset = srcSetFor(src, 'webp');
      img.src = assetUrl(src);
    } else {
      if (source) source.remove();
      img.removeAttribute('srcset');
      img.src = assetUrl(src);
    }
  }
  const backdropUrl = (src) => {
    const meta = variantMeta(src);
    if (!meta) return `url("${assetUrl(src)}")`;
    const avail = meta.widths.filter((w) => w <= 640);
    const w = avail.length ? avail[avail.length - 1] : meta.widths[0];
    return `url("${assetUrl(variantSrc(src, w, 'webp', meta.w))}")`;
  };

  const branches = [
    {
      id: 'moscow',
      city: 'Москва',
      tagline: 'Мастерская — образцы, колеровка, склад',
      address: 'Москва, ул. Нижняя Сыромятническая, 10, стр. 9',
      addressExtra: 'Центр дизайна Artplay, помещение 321',
      hours: 'Пн–сб, 10:00–18:00',
      phones: ['+7 495 109-29-77', '+7 925 289-55-83'],
      mapLink: 'https://yandex.ru/maps/org/stokdekor/123768342778/',
      mapEmbed: 'https://yandex.ru/map-widget/v1/?ll=37.668277%2C55.752903&z=17&pt=37.668277%2C55.752903',
      mapOpen: 'https://yandex.ru/maps/org/stokdekor/123768342778/',
      mapTitle: 'Стокдекор на карте — Москва, Artplay, помещение 321',
      features: [
        'Выкрасы и образцы поверхностей — можно посмотреть и потрогать',
        'Сделаем выкрас при вас — по выбранной фактуре и цвету',
        'Подбор покрытия и цвета, колеровка на месте',
        'Собственная мастерская и склад — материалы можно забрать сразу'
      ]
    },
    {
      id: 'kirov',
      city: 'Киров',
      address: 'Киров, ул. Ленина, 190',
      addressExtra: '',
      hours: 'Пн–пт, 10:00–17:00',
      phones: ['+7 953 130-77-74', '+7 912 826-88-21'],
      mapLink: 'https://yandex.ru/maps/?text=Киров%2C%20улица%20Ленина%2C%20190&z=17',
      mapEmbed: 'https://yandex.ru/map-widget/v1/?ll=49.685656%2C58.571720&z=17&pt=49.685656%2C58.571720',
      mapOpen: 'https://yandex.ru/maps/?text=Киров%2C%20улица%20Ленина%2C%20190&z=17',
      mapTitle: 'Стокдекор на карте — Киров, ул. Ленина, 190',
      features: [
        'Сделаем выкрас при вас — поможем выбрать фактуру и оттенок',
        'Консультация и расчёт материалов на объект',
        'Образцы San Marco и Краски Бриз в шоуруме',
        'Покупка материалов и самовывоз, помощь с доставкой на объект'
      ]
    }
  ];
  const telHref = (phone) => `tel:${String(phone).replace(/[^\d+]/g, '')}`;
  const callButton = (label = 'Позвонить', extra = 'button--accent') =>
    `<button class="button pressable ${extra}" type="button" data-call>${label}</button>`;

  const galleryHTML = (images, alt, { eager = false, sizes = SIZES.detail } = {}) => {
    const pics = (images || []).filter(Boolean);
    if (!pics.length) return `<div class="detail-visual detail-visual--empty" role="img" aria-label="${esc(alt)}: фото готовится"></div>`;
    if (pics.length === 1) {
      return `<div class="detail-visual">${responsiveImg(pics[0], alt, { sizes, loading: eager ? 'eager' : 'lazy', fetchpriority: eager ? 'high' : '' })}</div>`;
    }
    return `
      <div class="gallery" data-gallery tabindex="0" role="group" aria-roledescription="галерея" aria-label="${esc(alt)}: ${pics.length} фото">
        <div class="gallery__viewport" data-gallery-viewport>
          <div class="gallery__track" data-gallery-track>
            ${pics.map((src, i) => `<figure class="gallery__slide" aria-hidden="${i === 0 ? 'false' : 'true'}">${responsiveImg(src, `${alt} — фото ${i + 1}`, { sizes, loading: eager && i === 0 ? 'eager' : 'lazy', fetchpriority: eager && i === 0 ? 'high' : '' })}</figure>`).join('')}
          </div>
          <button class="gallery__arrow gallery__arrow--prev pressable" type="button" data-gallery-prev aria-label="Предыдущее фото">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>
          </button>
          <button class="gallery__arrow gallery__arrow--next pressable" type="button" data-gallery-next aria-label="Следующее фото">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>
          </button>
          <span class="gallery__count" data-gallery-count aria-live="polite">1 / ${pics.length}</span>
        </div>
        <div class="gallery__thumbs" data-gallery-thumbs>
          ${pics.map((src, i) => `<button class="gallery__thumb pressable${i === 0 ? ' is-active' : ''}" type="button" data-goto="${i}" aria-label="Фото ${i + 1}" aria-current="${i === 0 ? 'true' : 'false'}">${responsiveImg(src, `${alt} — фото ${i + 1}`, { sizes: SIZES.thumb })}</button>`).join('')}
        </div>
      </div>`;
  };

  const getSwatchSets = (keys) => (keys || []).map((key) => {
    const set = (typeof swatchSets !== 'undefined' ? swatchSets[key] : null);
    return set && set.items && set.items.length ? { key, ...set } : null;
  }).filter(Boolean);

  const swatchViewerHTML = (keys, label = 'Выкрасы') => {
    const sets = getSwatchSets(keys);
    if (!sets.length) return '';
    const first = sets[0];
    const item = first.items[0];
    return `
      <div class="swatch-box reveal" data-swatch-viewer data-sets="${sets.map((s) => esc(s.key)).join(',')}">
        <div class="swatch-box__head">
          <p class="eyebrow">Выкрасы · ${esc(label)}</p>
          <span class="swatch-box__count" data-swatch-count aria-live="polite">1 / ${first.items.length}</span>
        </div>
        ${sets.length > 1 ? `<div class="swatch-tabs" role="tablist" aria-label="Материалы">${sets.map((s, i) => `<button class="swatch-tab pressable${i === 0 ? ' is-active' : ''}" type="button" role="tab" aria-selected="${i === 0 ? 'true' : 'false'}" data-swatch-set="${i}">${esc(s.title || s.key)}</button>`).join('')}</div>` : ''}
        <div class="swatch-box__stage">
          <div class="swatch-box__preview" data-swatch-preview tabindex="0" role="group" aria-label="Выкрасы: ${first.items.length} ${plural(first.items.length, 'вариант', 'варианта', 'вариантов')}. Листайте стрелками или свайпом">
            ${responsiveImg(item.src, `${first.title || label} — ${item.label || item.code}`, { sizes: SIZES.swatch, loading: 'eager' }).replace('<img ', '<img data-swatch-img ')}
            <span class="swatch-box__label" data-swatch-label aria-live="polite">${esc(item.label || item.code)}</span>
          </div>
          <button class="gallery__arrow gallery__arrow--prev pressable" type="button" data-swatch-prev aria-label="Предыдущий выкрас">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>
          </button>
          <button class="gallery__arrow gallery__arrow--next pressable" type="button" data-swatch-next aria-label="Следующий выкрас">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>
          </button>
        </div>
        <div class="swatch-box__thumbs" data-swatch-thumbs>
          ${first.items.map((it, i) => `<button class="swatch-thumb pressable${i === 0 ? ' is-active' : ''}" type="button" data-swatch-index="${i}" aria-label="${esc(it.label || it.code)}" aria-current="${i === 0 ? 'true' : 'false'}">${responsiveImg(it.src, it.label || it.code, { sizes: SIZES.swatchThumb })}</button>`).join('')}
        </div>
        <p class="swatch-box__hint">Кликните по выкрасу или листайте стрелками</p>
      </div>`;
  };

  const categories = ['all', ...new Set(products.map((p) => p.category))];
  const families = ['all', ...new Set(effects.map((e) => e.family))];
  const productBySlug = (slug) => products.find((p) => p.slug === slug);
  const effectById = (id) => effects.find((e) => e.id === id || e.number === id);

  let revealObserver = null;
  let menuDrag = null;
  let sheetDrag = null;
  let lastFocused = null;
  let effectLimit = 18;
  let galleryCleanups = [];

  function runGalleryCleanups() {
    galleryCleanups.forEach((fn) => { try { fn(); } catch (_) {} });
    galleryCleanups = [];
  }

  const button = (label, href, extra = '') => `<a class="button pressable ${extra}" href="${href}">${label}</a>`;

  const sectionHead = (index, eyebrow, title, lead, link) => `
    <div class="section-head reveal">
      <div class="section-head__text">
        <p class="eyebrow"><span class="index">${index}</span> &nbsp; ${esc(eyebrow)}</p>
        <h2 class="h2">${esc(title)}</h2>
        <p class="lead">${esc(lead)}</p>
      </div>
      ${link || ''}
    </div>`;

  const productCard = (p, level = 3, compact = false) => `
    <a class="card product-card reveal pressable" href="${productUrl(p.slug)}">
      <div class="card__media">${responsiveImg(productImage(p), p.name, { sizes: SIZES.card4 })}</div>
      <div class="card__body">
        <span class="card__kicker">${esc(p.category)} · San Marco</span>
        <h${level} class="card__title">${esc(p.name)}</h${level}>
        ${compact ? '' : `<p class="card__copy">${esc(cut(p.description, 130))}</p>
        <div class="feature-tags">${p.features.slice(0, 3).map((f) => `<span>${esc(cut(f, 34))}</span>`).join('')}</div>`}
        <div class="card__foot">
          <span class="price">от ${rub(p.priceFrom)}</span>
          <span class="card__arrow" aria-hidden="true">→</span>
        </div>
      </div>
    </a>`;

  const effectCard = (e, level = 3, eager = false, compact = false) => `
    <a class="card reveal" href="${effectUrl(e.id)}">
      <div class="card__media">${responsiveImg(e.mainLocal, e.title, { sizes: SIZES.card3, loading: eager ? 'eager' : 'lazy', fetchpriority: eager ? 'high' : '' })}</div>
      <div class="card__body">
        <span class="card__kicker">№${esc(e.number)} · ${esc(e.family)}</span>
        <h${level} class="card__title">${esc(e.title)}</h${level}>
        ${compact ? '' : `<p class="card__copy">${esc(cut(e.intro, 110))}</p>`}
        <div class="card__foot">
          <span class="note">${e.steps.length} ${plural(e.steps.length, 'этап', 'этапа', 'этапов')} · ${e.tools.length} ${plural(e.tools.length, 'инструмент', 'инструмента', 'инструментов')}</span>
          <span class="card__arrow" aria-hidden="true">→</span>
        </div>
      </div>
    </a>`;

  const branchSummary = (b) => `
    <div class="branch-summary">
      <p class="eyebrow">${b.city}</p>
      <p class="branch-summary__address">${esc(b.address)}</p>
      ${b.addressExtra ? `<p class="note">${esc(b.addressExtra)}</p>` : ''}
      <p class="branch-summary__hours">${esc(b.hours)}</p>
      <div class="branch-summary__phones">${b.phones.map((phone) => `<a class="pressable" href="${telHref(phone)}">${phone}</a>`).join('')}</div>
    </div>`;

  const showroomPanel = () => `
    <div class="showroom-panel reveal">
      <div>
        <p class="eyebrow">Шоурум · два филиала</p>
        <h2 class="h2">Приезжайте, потрогайте фактуры</h2>
        <p class="showroom-address">Мы работаем в двух филиалах — в Москве и Кирове.</p>
        <ul class="info-list">
          <li>Выкрасы и образцы поверхностей — можно посмотреть и потрогать</li>
          <li>Сделаем выкрас при вас — по выбранной фактуре и цвету</li>
          <li>Подбор покрытия и цвета, колеровка на месте</li>
          <li>Покупка материалов и самовывоз, помощь с доставкой на объект</li>
        </ul>
        <div class="showroom-actions">
          ${callButton('Позвонить', 'button--accent')}
          ${button('Адреса и карты', PAGE_URLS.showroom)}
        </div>
      </div>
      <div class="home-branches">${branches.map(branchSummary).join('')}</div>
    </div>`;

  /* ---------------- Страницы ---------------- */

  function home() {
    const collectionIds = [
      'sm-379-379-stucco-veneziano',
      'sm-304-304-marmorino-classico-t505---marmorino-classico-t505-90---velature-baza',
      'sm-299-299-marmo-antico-119y---velature-a641-50',
      'sm-301-dekorativniy-effekt-301-intonachino-minerale-t511-velature-a642-70',
      'sm-302-302-rilievo---cadoro-0617',
      'sm-298-298-marcopolo-luxury-oro-zecchino--concret-art-c124---s120',
      'sm-293-293-marmo-antico---cadoro-velvet-baza',
      'sm-231-dekorativniy-effekt-231-forma-0260-stucco-veneziano-v159',
      'sm-277-277-forma---cadoro-c003'
    ];
    const collection = collectionIds.map(effectById).filter(Boolean);
    const hero = collection[0] || effects[0];
    const picks = effects.slice(1, 7);
    const works = [effects[8], effects[9], effects[10]].filter(Boolean);
    const brizTotal = briz.groups.filter((g) => g.priceFrom != null).reduce((sum, g) => sum + (Number(g.variants) || 0), 0);

    return `
      <section class="container hero hero--collection" data-hero>
        <div class="hero__copy">
          <p class="eyebrow">Стокдекор · Москва, Artplay</p>
          <h1 class="display">Декоративные<br>покрытия</h1>
          <p class="lead">San Marco и Краски Бриз в Москве: подберём фактуру и цвет под ваш интерьер, покажем выкрасы в Artplay и рассчитаем систему материалов.</p>
          <div class="hero__actions">
            ${button('Подобрать покрытие', PAGE_URLS.effects, 'button--accent')}
            ${button('Приехать за образцами', PAGE_URLS.showroom)}
          </div>
          <div class="hero__meta">
            <span>Образцы можно потрогать и забрать с собой</span>
            <span>Колеровка, расчёт и нанесение в Москве</span>
            <span>Своими мастерами · по технологической карте</span>
          </div>
          <div class="hero__proof"><span class="hero__proof-dot"></span><span>Живая коллекция фактур</span><span class="hero__proof-line"></span><span>Artplay, Москва</span></div>
        </div>
        <div class="hero__stage collection-stage" data-collection>
          <div class="collection-backdrop collection-backdrop--a" data-collection-backdrop-a aria-hidden="true"></div>
          <div class="collection-backdrop collection-backdrop--b" data-collection-backdrop-b aria-hidden="true"></div>
          <div class="collection-stage__topline">
            <span class="collection-stage__label"><i aria-hidden="true"></i>Коллекция покрытий</span>
            <span class="collection-stage__note">Свет меняет поверхность</span>
          </div>
          <div class="collection-viewport" data-collection-viewport tabindex="0" role="group" aria-roledescription="коллекция" aria-label="Коллекция фактур. Проведите вверх или вниз или используйте стрелки">
            <div class="collection-track" data-collection-track>
              ${collection.map((e, i) => `<a class="collection-card ${i === 0 ? 'is-active' : ''}" data-collection-card data-index="${i}" data-effect-id="${esc(e.id)}" data-texture="${esc(e.mainLocal)}" data-interior="${esc(e.interiorLocal?.[0] || e.mainLocal)}" href="${effectUrl(e.id)}" aria-label="Открыть ${esc(e.title)}">
                ${responsiveImg(e.mainLocal, '', { sizes: SIZES.collection, loading: i < 3 ? 'eager' : 'lazy', fetchpriority: i < 3 ? 'high' : '' })}
                <span class="collection-card__shade"></span><span class="collection-card__label">${esc(e.title)}</span>
              </a>`).join('')}
            </div>
          </div>
          <div class="collection-caption" aria-live="polite">
            <div class="collection-caption__text">
              <span class="collection-caption__kicker" data-collection-family>${esc(hero.family)}</span>
              <strong data-collection-title>${esc(hero.title)}</strong>
            </div>
            <div class="collection-caption__side">
              <span class="collection-caption__count" aria-hidden="true"><span data-collection-index>01</span><i>/</i><span>${String(collection.length).padStart(2, '0')}</span></span>
              <span class="collection-caption__hint">Проведите или используйте стрелки</span>
            </div>
          </div>
          <div class="collection-rail" data-collection-rail aria-hidden="true">
            ${collection.map((e, i) => `<span class="${i === 0 ? 'is-active' : ''}" data-collection-tick></span>`).join('')}
          </div>
          <div class="collection-controls" role="group" aria-label="Управление коллекцией">
            <div class="collection-modes" role="group" aria-label="Режим просмотра" data-mode="texture">
              <span class="collection-modes__thumb" aria-hidden="true"></span>
              <button type="button" class="collection-mode is-active pressable" data-collection-mode="texture" aria-pressed="true">Фактура</button>
              <button type="button" class="collection-mode pressable" data-collection-mode="interior" aria-pressed="false">В интерьере</button>
            </div>
            <div class="collection-arrows">
              <button type="button" class="collection-control pressable" data-collection-prev aria-label="Предыдущая фактура"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6"/></svg></button>
              <button type="button" class="collection-control pressable" data-collection-next aria-label="Следующая фактура"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14M6 13l6 6 6-6"/></svg></button>
            </div>
          </div>
        </div>
      </section>

      <section class="section" id="effects">
        <div class="container">
          ${sectionHead('01', 'Эффекты', 'Фактуры, которые работают на интерьер', 'Каждая карточка — готовая система: материалы, инструменты и последовательность нанесения.',
            `<a class="text-link pressable" href="${PAGE_URLS.effects}">Все эффекты <span aria-hidden="true">→</span></a>`)}
          ${works.length ? `<div class="grid-3 compact-card-grid">${works.map((e, i) => effectCard(e, 3, i === 0, true)).join('')}</div>` : ''}
        </div>
      </section>

      <section class="section briz-teaser">
        <div class="container">
          ${sectionHead('02', 'Краски Бриз', 'Второй бренд — российские системы', `Бетон, ржавчина и патина, металлы, ткани, камень и замша: ${brizTotal} ${plural(brizTotal, 'вариант', 'варианта', 'вариантов')} с ценами за м². Плюс покрытия на мебель — по согласованию. Показываем образцы и считаем материал.`,
            `<a class="text-link pressable" href="${PAGE_URLS.briz}">Краски Бриз <span aria-hidden="true">→</span></a>`)}
          <div class="briz-teaser__grid">
            ${['art-beton', 'corrosione', 'metalli'].map((slug) => {
              const g = briz.groups.find((x) => x.slug === slug);
              return `<a class="briz-teaser__card pressable" href="${PAGE_URLS.briz}#briz-${slug}">
                ${responsiveImg(g.gallery[0], g.title, { sizes: SIZES.brizTeaser })}
                <span class="briz-teaser__body"><strong>${esc(g.title)}</strong><span>от ${rub(g.priceFrom)} / м² · ${g.variants} ${plural(g.variants, 'вариант', 'варианта', 'вариантов')}</span></span>
              </a>`;
            }).join('')}
          </div>
        </div>
      </section>

      <section class="section section--tight">
        <div class="container">
          ${sectionHead('03', 'Материалы', 'Товары в шоуруме', 'Краски, грунты, декоративные штукатурки и защитные составы — можно посмотреть, потрогать и заколеровать на месте.',
            `<a class="text-link pressable" href="${PAGE_URLS.catalog}">Весь каталог <span aria-hidden="true">→</span></a>`)}
          <div class="grid-4 compact-card-grid">${products.slice(0, 4).map((p) => productCard(p, 3, true)).join('')}</div>
        </div>
      </section>

      <section class="section section--tight">
        <div class="container">
          ${sectionHead('04', 'Подборка', 'Начать с этих эффектов', 'Шесть направлений с разной фактурой и характером поверхности.',
            `<a class="text-link pressable" href="${PAGE_URLS.effects}">Смотреть каталог <span aria-hidden="true">→</span></a>`)}
          <div class="grid-3 compact-card-grid">${picks.map((e) => effectCard(e, 3, false, true)).join('')}</div>
        </div>
      </section>

      <section class="section section--tight"><div class="container">${showroomPanel()}</div></section>`;
  }

  function catalog() {
    return `
      <section class="page-head"><div class="container">
        <p class="eyebrow">Каталог · ${products.length} ${plural(products.length, 'позиция', 'позиции', 'позиций')}</p>
        <h1 class="display">Материалы</h1>
        <p class="lead">Товары, которые можно купить в шоуруме. Цены и фасовки из приложенного каталога — уточняйте при звонке.</p>
      </div></section>
      <section class="container grid-section">
        <div class="toolbar">
          <label class="search"><input type="search" data-product-search placeholder="Найти по названию или эффекту" aria-label="Поиск по материалам"></label>
          <div class="chips" data-product-filters>${categories.map((c) => `<button class="chip pressable ${c === 'all' ? 'is-active' : ''}" type="button" data-category="${esc(c)}">${c === 'all' ? 'Все' : esc(c)}</button>`).join('')}</div>
          <span class="result-count" data-product-count></span>
        </div>
        <div class="grid-4 compact-card-grid" data-product-grid></div>
      </section>`;
  }

  function effectsPage(initialSearch = '') {
    return `
      <section class="page-head"><div class="container">
        <nav class="breadcrumbs" aria-label="Навигация"><a href="/">Главная</a><span>/</span><span>Эффекты</span></nav>
        <p class="eyebrow">Каталог · ${effects.length} эффектов San Marco · ${briz.groups.length} направлений Краски Бриз</p>
        <h1 class="display">Эффекты декоративных покрытий</h1>
        <p class="lead">Два бренда в одном разделе: итальянские фактуры San Marco и российские системы Краски Бриз. Выберите бренд, чтобы подобрать покрытие, посмотреть технологическую карту и материалы.</p>
        <div class="brand-tabs" role="tablist" aria-label="Бренды">
          <button class="brand-tab pressable is-active" type="button" role="tab" id="brand-tab-sanmarco" aria-controls="brand-panel-sanmarco" aria-selected="true" data-brand-tab="sanmarco">San Marco <span>${effects.length} эффектов</span></button>
          <button class="brand-tab pressable" type="button" role="tab" id="brand-tab-briz" aria-controls="brand-panel-briz" aria-selected="false" data-brand-tab="briz">Краски Бриз <span>${briz.groups.length} направлений</span></button>
        </div>
      </div></section>
      <section class="container grid-section" id="brand-panel-sanmarco" role="tabpanel" aria-labelledby="brand-tab-sanmarco" data-brand-panel="sanmarco">
        <div class="toolbar">
          <label class="search"><input type="search" data-effect-search value="${esc(initialSearch)}" placeholder="Найти по названию или эффекту" aria-label="Поиск по эффектам"></label>
          <div class="chips" data-effect-filters>${families.map((f) => `<button class="chip pressable ${f === 'all' ? 'is-active' : ''}" type="button" data-family="${esc(f)}">${f === 'all' ? 'Все' : esc(f)}</button>`).join('')}</div>
          <span class="result-count" data-effect-count></span>
        </div>
        <div class="grid-3 compact-card-grid" data-effect-grid></div>
        <div class="toolbar" data-effect-more-wrap hidden><button class="button pressable" type="button" data-effect-more>Показать ещё</button></div>
        <div class="detail-actions"><a class="button pressable" href="${PAGE_URLS.sanmarco}">San Marco: материалы и выкрасы</a><a class="button pressable" href="${PAGE_URLS.catalog}">Все материалы</a></div>
      </section>
      <section class="container grid-section" id="brand-panel-briz" role="tabpanel" aria-labelledby="brand-tab-briz" data-brand-panel="briz" hidden>
        <div class="brand-panel__head">
          <div><p class="eyebrow">Краски Бриз · Россия</p><h2 class="h2">Фактуры Краски Бриз</h2><p class="lead">Бетон, ржавчина, металлы, шёлк, камень, замша, микробетон и мебель — 9 направлений с ценами и образцами в шоуруме.</p></div>
          <a class="button pressable" href="${PAGE_URLS.briz}">Вся линейка и цены</a>
        </div>
        <div class="grid-3 compact-card-grid briz-effects-grid">
          ${briz.groups.map((g) => `
            <a class="card reveal pressable" href="${PAGE_URLS.briz}#briz-${esc(g.slug)}">
              <div class="card__media">${responsiveImg(g.gallery[0], g.title, { sizes: SIZES.card3 })}</div>
              <div class="card__body">
                <span class="card__kicker">Краски Бриз · ${esc(g.surfaces)}</span>
                <h3 class="card__title">${esc(g.title)}</h3>
                <p class="card__copy">${esc(cut(g.description, 110))}</p>
                <div class="card__foot"><span class="price">${esc(brizPriceLabel(g))}</span><span class="card__arrow" aria-hidden="true">→</span></div>
              </div>
            </a>`).join('')}
        </div>
        <div class="detail-actions"><a class="button pressable" href="${PAGE_URLS.briz}">Подробнее о Краски Бриз</a><a class="button pressable" href="/effekty/kraski-briz/mikrotsement/">Микроцемент</a></div>
      </section>`;
  }

  function productDetail(slug) {
    const p = productBySlug(slug);
    if (!p) return notFound();
    return `
      <section class="detail-head"><div class="container">
        <nav class="breadcrumbs" aria-label="Навигация"><a href="/">Главная</a><span>/</span><a href="${PAGE_URLS.catalog}">Материалы</a><span>/</span><span>${esc(p.name)}</span></nav>
      </div></section>
      <section class="container detail-layout">
        <div class="reveal detail-media">
          ${galleryHTML(p.gallery, p.name, { eager: true })}
          ${swatchViewerHTML(p.swatches, p.name)}
        </div>
        <div class="reveal">
          <p class="detail-kicker">${esc(p.category)} · San Marco</p>
          <h1 class="detail-title">${esc(p.name)}</h1>
          <p class="detail-copy">${esc(p.description)}</p>
          <div class="price-block"><strong>от ${rub(p.priceFrom)}</strong><span class="note">цена уточняется при заказе</span></div>
          <table class="price-table"><tbody>${p.prices.map((x) => `<tr><td>${esc(x.pack)}</td><td>${rub(x.price)}</td></tr>`).join('')}</tbody></table>
          <ul class="feature-list">${p.features.map((f) => `<li>${esc(f)}</li>`).join('')}</ul>
          <ul class="spec-list">
            <li><span>Расход</span><span>${esc(p.consumption || 'уточняется')}</span></li>
            <li><span>Категория</span><span>${esc(p.category)}</span></li>
            <li><span>Фасовка</span><span>${p.packaging ? p.packaging.join(', ') : p.prices.map((x) => x.pack).join(', ')}</span></li>
          </ul>
          ${p.sanmarco ? `
            ${p.sanmarco.description ? `<p class="detail-copy sanmarco-desc">${esc(p.sanmarco.description)}</p>` : ''}
            ${p.sanmarco.specs && p.sanmarco.specs.length ? `<div class="product-block"><p class="eyebrow">Характеристики San Marco</p><ul class="spec-list">${p.sanmarco.specs.map((s) => `<li><span>${esc(s.label)}</span><span>${esc(s.value)}</span></li>`).join('')}</ul></div>` : ''}
            ${p.sanmarco.tools && p.sanmarco.tools.length ? `<div class="product-block"><p class="eyebrow">Инструменты</p><div class="tools-row">${p.sanmarco.tools.map((t) => `<span>${esc(t)}</span>`).join('')}</div></div>` : ''}
            ${p.sanmarco.steps && p.sanmarco.steps.length ? `<div class="tech-map"><p class="eyebrow">Как наносить</p>${p.sanmarco.steps.map((s, i) => `<div class="tech-step"><span class="tech-step__num">${String(i + 1).padStart(2, '0')}</span><div><strong>${esc(s.title || '')}</strong><p>${esc(tidy(s.text || ''))}</p></div></div>`).join('')}</div>` : ''}
            ${p.sanmarco.docs && p.sanmarco.docs.length ? `<div class="product-block docs-list"><p class="eyebrow">Документация</p>${p.sanmarco.docs.map((d) => `<a class="material-link pressable" href="${esc(d.url)}" target="_blank" rel="noopener noreferrer">${esc(d.title)}</a>`).join('')}</div>` : ''}
          ` : ''}
          <div class="detail-actions">${callButton('Позвонить', 'button--accent')}${button('Приехать в шоурум', PAGE_URLS.showroom)}</div>
          <p class="disclaimer">Цены, фасовки и характеристики перенесены из каталога Стокдекора и каталога San Marco. Актуальные цены и наличие уточняйте в шоуруме или по телефону +7 495 109-29-77.</p>
        </div>
      </section>`;
  }

  function effectDetail(id) {
    const e = effectById(id);
    if (!e) return notFound();
    const related = effects.filter((x) => x.family === e.family && x.id !== e.id).slice(0, 3);

    return `
      <section class="detail-head"><div class="container">
        <nav class="breadcrumbs" aria-label="Навигация"><a href="/">Главная</a><span>/</span><a href="${PAGE_URLS.effects}">Эффекты</a><span>/</span><span>${esc(e.title)}</span></nav>
      </div></section>
      <section class="container detail-layout">
        <div class="reveal detail-media">
          ${galleryHTML(e.gallery, e.title, { eager: true })}
          ${swatchViewerHTML(e.swatches, e.title)}
        </div>
        <div class="reveal">
          <p class="detail-kicker">№${esc(e.number)} · ${esc(e.family)}</p>
          <h1 class="detail-title">${esc(e.title)}</h1>
          <p class="lead">${esc(e.intro)}</p>
          ${e.specs && (e.specs.base || e.specs.layers || e.specs.finish) ? `<ul class="spec-list">
            ${e.specs.base ? `<li><span>Основание</span><span>${esc(e.specs.base)}</span></li>` : ''}
            ${e.specs.layers ? `<li><span>Слои</span><span>${esc(e.specs.layers)}</span></li>` : ''}
            ${e.specs.finish ? `<li><span>Финиш</span><span>${esc(e.specs.finish)}</span></li>` : ''}
          </ul>` : ''}
          <div class="tools-row">${e.tools.map((t) => `<span>${esc(t)}</span>`).join('')}</div>
          <div class="detail-actions">${callButton('Позвонить', 'button--accent')}${button('Приехать в шоурум', PAGE_URLS.showroom)}</div>

          <div class="tech-map">
            <p class="eyebrow">Технологическая карта</p>
            ${e.steps.map((s, i) => `
              <div class="tech-step">
                <span class="tech-step__num">${String(i + 1).padStart(2, '0')}</span>
                <div>
                  <p>${esc(tidy(s.text))}</p>
                  ${s.materialSlug
                    ? `<a class="material-link pressable" href="${productUrl(s.materialSlug)}">${esc(s.materialName || 'Материал')}</a>`
                    : s.materialName ? `<span class="material-plain">${esc(s.materialName)} · уточните в шоуруме</span>` : ''}
                </div>
              </div>`).join('')}
          </div>
          <p class="disclaimer">Описание и техкарта адаптированы для Стокдекора на основе открытого каталога San Marco. Наличие материалов и точные расходы уточняйте в шоуруме.</p>
        </div>
      </section>
      ${related.length ? `<section class="section section--tight"><div class="container">
        ${sectionHead('', 'Похожие', 'Другие эффекты этой группы', 'Тот же характер поверхности — другие решения.', '')}
         <div class="grid-3 compact-card-grid">${related.map((r) => effectCard(r, 3, false, true)).join('')}</div>
      </div></section>` : ''}`;
  }

  const brizPriceLabel = (g) => g.priceLabel || (g.priceFrom === g.priceTo
    ? `${rub(g.priceFrom)}${g.unit === 'м²' ? ' / м²' : ''}`
    : `от ${rub(g.priceFrom)}${g.unit === 'м²' ? ' / м²' : ''}`);
  const brizCountLabel = (g) => g.variantsLabel || `${g.variants} ${plural(g.variants, 'вариант', 'варианта', 'вариантов')}`;
  const brizPriceNote = (g) => (g.priceFrom != null && g.priceTo > g.priceFrom)
    ? `до ${rub(g.priceTo)} / м² в зависимости от варианта`
    : esc(g.priceNote || 'материал, от грунта до защиты');

  function brizPage() {
    const groups = briz.groups;
    return `
      <section class="page-head"><div class="container">
        <nav class="breadcrumbs" aria-label="Навигация"><a href="/">Главная</a><span>/</span><a href="${PAGE_URLS.effects}">Эффекты</a><span>/</span><span>Краски Бриз</span></nav>
        <nav class="brand-switch" aria-label="Бренды"><a href="${PAGE_URLS.effects}">Все эффекты</a><a class="is-active" href="${PAGE_URLS.briz}">Краски Бриз</a><a href="${PAGE_URLS.sanmarco}">San Marco</a></nav>
        <p class="eyebrow">Краски Бриз · с ${briz.brand.since} года · ${esc(briz.brand.city)}</p>
        <h1 class="display">Краски Бриз</h1>
        <p class="lead">${esc(briz.brand.motto)} Российские декоративные системы: бетон, ржавчина, металлы, ткани, камень, замша и мебель. В Стокдекоре — образцы, колеровка и мастера.</p>
        <div class="brand-facts">${briz.brand.facts.map((f) => `<span>${esc(f)}</span>`).join('')}</div>
      </div></section>

      <section class="container briz-intro reveal">
        <div>
          <p class="eyebrow">Как читать цены</p>
          <p class="lead">${esc(briz.brand.priceNote)}</p>
        </div>
        <div class="briz-extra">
          ${briz.brand.extra.map((x) => `<div><strong>${esc(x.title)}</strong><span>${esc(x.text)}</span></div>`).join('')}
        </div>
      </section>

      <div class="container briz-groups">
        ${groups.map((g, gi) => `
          <details class="briz-group reveal" id="briz-${esc(g.slug)}"${gi === 0 ? ' open' : ''}>
            <summary class="briz-group__summary">
              <div class="briz-group__cover">${responsiveImg(g.gallery[0], g.title, { sizes: SIZES.brizCover })}</div>
              <div class="briz-group__summary-copy">
                <p class="eyebrow"><span class="index">${String(gi + 1).padStart(2, '0')}</span> &nbsp; ${esc(g.surfaces)}</p>
                <h2 class="h2">${esc(g.title)}</h2>
                <div class="briz-group__meta"><strong>${brizPriceLabel(g)}</strong><span>${brizCountLabel(g)}</span></div>
              </div>
              <span class="briz-group__open" aria-hidden="true">+</span>
            </summary>
            <div class="briz-group__content">
              <header class="briz-group__head">
                <p class="lead">${esc(g.description)}</p>
              </header>
              <div class="briz-group__body">
              <div class="briz-group__gallery">${galleryHTML(g.gallery, g.title, { sizes: SIZES.brizDetail })}</div>
              <div class="briz-group__info">
                <div class="price-block">
                  <strong>${brizPriceLabel(g)}</strong>
                  <span class="note">${brizPriceNote(g)}</span>
                </div>
                <ul class="spec-list">
                  <li><span>${g.variantsLabel ? 'Заказ' : 'Вариантов'}</span><span>${g.variantsLabel || g.variants}</span></li>
                  <li><span>Поверхности</span><span>${esc(g.surfaces)}</span></li>
                  <li><span>Цвет</span><span>${esc(g.palette)}</span></li>
                </ul>
                <div class="feature-tags">${g.effects.map((x) => `<span>${esc(x)}</span>`).join('')}</div>
                <ul class="feature-list">${g.bullets.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
                <div class="briz-steps">
                  ${g.steps.map((s, i) => `<div class="tech-step"><span class="tech-step__num">${String(i + 1).padStart(2, '0')}</span><div><strong>${esc(s.title)}</strong><p>${esc(s.text)}</p></div></div>`).join('')}
                </div>
                <div class="detail-actions">
                  ${callButton('Записаться на мастер-класс', 'button--accent')}
                  ${button('Смотреть эффекты San Marco', PAGE_URLS.effects)}
                </div>
              </div>
            </div>
            </div>
          </details>`).join('')}
      </div>

      <section class="section section--tight"><div class="container">
        <p class="disclaimer">Цены и варианты приведены по открытому каталогу представительства Краски Бриз в Москве на декабрь 2026 года. Стоимость зависит от фасовки и выбранного эффекта, оттиски и трафареты в цену не входят — финальный расчёт делаем после выбора образца.</p>
      </div></section>`;
  }

  function sanMarcoPage() {
    const fams = [...new Set(effects.map((e) => e.family))];
    const swatchTotal = Object.values(swatchSets).reduce((n, s) => n + s.items.length, 0);
    const facts = [
      'Итальянский производитель декоративных покрытий, с 1962 года',
      `${effects.length} эффектов: венецианские, камень и минералы, фактура и шёлк, бархат и замша, авторские`,
      `${products.length} материалов и ${swatchTotal} выкрасов в шоуруме Artplay`,
      'Технологические карты, паспорта безопасности и колеровка по NCS'
    ];
    return `
      <section class="page-head"><div class="container">
        <nav class="breadcrumbs" aria-label="Навигация"><a href="/">Главная</a><span>/</span><a href="${PAGE_URLS.effects}">Эффекты</a><span>/</span><span>San Marco</span></nav>
        <nav class="brand-switch" aria-label="Бренды"><a href="${PAGE_URLS.effects}">Все эффекты</a><a href="${PAGE_URLS.briz}">Краски Бриз</a><a class="is-active" href="${PAGE_URLS.sanmarco}">San Marco</a></nav>
        <p class="eyebrow">San Marco · Италия · с 1962 года</p>
        <h1 class="display">San Marco</h1>
        <p class="lead">Итальянские декоративные покрытия для стен и интерьеров: венецианские штукатурки, минеральные фактуры, металлы и перламутр. В Стокдекоре — образцы, выкрасы, колеровка и нанесение.</p>
        <div class="brand-facts">${facts.map((f) => `<span>${esc(f)}</span>`).join('')}</div>
      </div></section>

      <section class="container briz-intro reveal">
        <div>
          <p class="eyebrow">Как устроен каталог</p>
          <p class="lead">Каждый эффект — это система: материалы, инструменты и последовательность нанесения. В карточке материала — фасовки, цены, характеристики и документы San Marco. В шоуруме покажем выкрасы и сделаем образец при вас.</p>
        </div>
        <div class="briz-extra">
          <div><strong>Эффекты</strong><span>${effects.length} ${plural(effects.length, 'готовый рецепт', 'готовых рецепта', 'готовых рецептов')} поверхности в ${fams.length} ${plural(fams.length, 'направлении', 'направлениях', 'направлениях')} — с технологической картой и списком материалов.</span></div>
          <div><strong>Материалы</strong><span>${products.length} позиций: декоративные штукатурки, краски, грунты и финишные составы. Цены и фасовки — в карточках товаров.</span></div>
          <div><strong>Выкрасы</strong><span>${swatchTotal} выкрасов Cadoro, Cadoro Velvet и Marco Polo Luxury — можно посмотреть и сравнить вживую в Artplay.</span></div>
        </div>
      </section>

      <section class="section section--tight"><div class="container">
        ${sectionHead('01', 'Эффекты San Marco', 'Фактуры по направлениям', 'Откройте направление, чтобы посмотреть готовые эффекты с технологическими картами.',
          `<a class="text-link pressable" href="${PAGE_URLS.effects}">Все эффекты <span aria-hidden="true">→</span></a>`)}
        <div class="briz-groups briz-groups--sanmarco">
          ${fams.map((family, fi) => {
            const list = effects.filter((e) => e.family === family);
            return `<details class="briz-group sanmarco-family reveal" id="sanmarco-family-${fi + 1}"${fi === 0 ? ' open' : ''}>
              <summary class="briz-group__summary">
                <div class="briz-group__cover">${responsiveImg(list[0].mainLocal, family, { sizes: SIZES.brizCover })}</div>
                <div class="briz-group__summary-copy">
                  <p class="eyebrow"><span class="index">${String(fi + 1).padStart(2, '0')}</span> &nbsp; Направление</p>
                  <h2 class="h2">${esc(family)}</h2>
                  <div class="briz-group__meta"><strong>${list.length} ${plural(list.length, 'эффект', 'эффекта', 'эффектов')}</strong><span>с технологической картой</span></div>
                </div>
                <span class="briz-group__open" aria-hidden="true">+</span>
              </summary>
              <div class="briz-group__content sanmarco-family__content">
                <div class="grid-3 compact-card-grid">${list.map((e) => effectCard(e, 3, false, true)).join('')}</div>
              </div>
            </details>`;
          }).join('')}
        </div>
      </div></section>

      <section class="section section--tight"><div class="container">
        ${sectionHead('02', 'Материалы San Marco', 'Товары в каталоге', 'Нажмите на карточку, чтобы открыть описание, фасовки, характеристики и документы.',
          `<a class="text-link pressable" href="${PAGE_URLS.catalog}">Весь каталог <span aria-hidden="true">→</span></a>`)}
        <div class="grid-4 compact-card-grid">${products.map((p) => productCard(p, 3, true)).join('')}</div>
      </div></section>

      <section class="section section--tight"><div class="container">
        ${sectionHead('03', 'Выкрасы San Marco', `${swatchTotal} ${plural(swatchTotal, 'оттенок', 'оттенка', 'оттенков')} в шоуруме`, 'Cadoro, Cadoro Velvet и Marco Polo Luxury — посмотрите выкрасы и подберите оттенок под интерьер.', '')}
        <div class="sanmarco-swatches">${swatchViewerHTML(['cadoro', 'cadoro-velvet', 'marcopolo-luxury'], 'San Marco')}</div>
      </div></section>

      <section class="section section--tight"><div class="container">
        <p class="disclaimer">Цены, фасовки и характеристики перенесены из каталога Стокдекора и открытого каталога San Marco. Актуальные цены и наличие уточняйте в шоуруме или по телефону +7 495 109-29-77.</p>
      </div></section>`;
  }

  function showroom() {
    return `
      <section class="page-head"><div class="container">
        <p class="eyebrow">Контакты · Москва и Киров</p>
        <h1 class="display">Шоурум декоративных покрытий</h1>
        <p class="lead">Приезжайте без записи: посмотрите образцы, выберите цвет, закажите колеровку и обсудите ремонт с нашими мастерами. Мы работаем в двух филиалах — в Москве и Кирове.</p>
      </div></section>
      <section class="section section--tight"><div class="container branches-grid">
        ${branches.map((b, bi) => `
          <article class="showroom-panel branch-panel branch-card reveal" id="branch-${b.id}">
            <div class="branch-card__top">
              <p class="eyebrow"><span class="branch-card__num">${String(bi + 1).padStart(2, '0')}</span>Филиал · ${b.city}</p>
              <h2 class="h2">${b.city}</h2>
              ${b.tagline ? `<p class="branch-card__tagline">${esc(b.tagline)}</p>` : ''}
              <div class="branch-card__details">
                <p class="showroom-address">${esc(b.address)}</p>
                ${b.addressExtra ? `<p class="branch-note">${esc(b.addressExtra)}</p>` : ''}
                <p class="branch-hours">${esc(b.hours)}</p>
                <div class="branch-phones">${b.phones.map((phone, i) => `<a class="pressable${i === 0 ? ' is-primary' : ''}" href="${telHref(phone)}">${phone}</a>`).join('')}</div>
              </div>
            </div>
            <div class="branch-card__service">
              <p class="branch-card__service-title">Что можно сделать</p>
              <ul class="branch-features">
                ${b.features.map((f, i) => `<li><span class="branch-features__num" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span><span>${esc(f)}</span></li>`).join('')}
              </ul>
            </div>
            <div class="showroom-actions">
              ${callButton('Позвонить', 'button--accent')}
              <a class="button pressable" href="${b.mapLink}" target="_blank" rel="noopener noreferrer">Построить маршрут</a>
            </div>
          </article>`).join('')}
      </div></section>
      <section class="section section--tight"><div class="container">
        ${sectionHead('', 'На карте', 'Два филиала — Москва и Киров', 'Откройте карту, чтобы построить маршрут до ближайшего шоурума.', '')}
        <div class="branch-maps">
          ${branches.map((b) => `
            <div class="branch-map reveal">
              <div class="branch-map__head">
                <h3 class="h3">${b.city}</h3>
                <a class="text-link pressable" href="${b.mapOpen}" target="_blank" rel="noopener noreferrer">Открыть в Яндекс.Картах <span aria-hidden="true">→</span></a>
              </div>
              <div class="branch-map__frame">
                <iframe src="${b.mapEmbed}" title="${esc(b.mapTitle)}" loading="lazy" allowfullscreen></iframe>
              </div>
            </div>`).join('')}
        </div>
      </div></section>`;
  }

  function notFound() {
    return `<section class="page-head"><div class="container">
      <p class="eyebrow">404</p><h1 class="display">Страница не найдена</h1>
      <p class="lead">Возможно, ссылка устарела. Вернитесь на главную или откройте каталог.</p>
      <div class="detail-actions">${button('На главную', PAGE_URLS.home)}${button('Каталог', PAGE_URLS.catalog)}</div>
    </div></section>`;
  }

  /* ---------------- Роутинг ---------------- */

  function parseRoute() {
    const raw = location.hash.replace(/^#/, '');
    const [pathAndQuery, anchor] = raw.split('#');
    const [pathPart, queryString = ''] = pathAndQuery.split('?');
    const parts = pathPart.split('/').filter(Boolean);
    const query = new URLSearchParams(queryString);
    return { name: parts[0] || 'home', param: parts[1] || '', anchor: anchor || '', search: query.get('search') || '' };
  }

  const decodeParam = (v) => { try { return decodeURIComponent(v); } catch (_) { return v; } };
  const HOME_TITLE = 'Стокдекор — декоративные покрытия San Marco и Краски Бриз в Москве';
  const NOT_FOUND_TITLE = 'Страница не найдена — Стокдекор';
  let anchorToken = 0;

  function render() {
    const { name, param, anchor, search } = parseRoute();
    let html, title = HOME_TITLE, missing = false;
    switch (name) {
      case 'home': html = home(); break;
      case 'catalog': html = catalog(); title = 'Материалы — Стокдекор'; break;
      case 'product': {
        const slug = decodeParam(param);
        const p = productBySlug(slug);
        if (p) { html = productDetail(slug); title = `${p.name} — Стокдекор`; }
        else { html = notFound(); title = NOT_FOUND_TITLE; missing = true; }
        break;
      }
      case 'effects': case 'solutions': html = effectsPage(search); title = 'Эффекты — Стокдекор'; break;
      case 'effect': case 'solution': {
        const id = decodeParam(param);
        const e = effectById(id);
        if (e) { html = effectDetail(id); title = `${e.title} — Стокдекор`; }
        else { html = notFound(); title = NOT_FOUND_TITLE; missing = true; }
        break;
      }
      case 'sanmarco': html = sanMarcoPage(); title = 'San Marco — Стокдекор'; break;
      case 'briz': html = brizPage(); title = 'Краски Бриз — Стокдекор'; break;
      case 'showroom': html = showroom(); title = 'Шоурум — Стокдекор'; break;
      default: html = notFound(); title = NOT_FOUND_TITLE; missing = true;
    }
    runGalleryCleanups();
    app.innerHTML = html;
    document.title = title;
    const robots = document.querySelector('[data-robots]');
    if (robots) robots.setAttribute('content', missing ? 'noindex,follow' : 'index,follow');
    closeMenu(true);
    closeSheet(true);
    window.scrollTo({ top: 0, behavior: 'instant' });
    bindPage(name);
    updateNav(name);
    if (anchor) scrollToAnchor(anchor);
    else anchorToken += 1;
  }

  async function scrollToAnchor(id) {
    const token = ++anchorToken;
    const target = document.getElementById(id);
    if (!target) return;
    const details = target.tagName === 'DETAILS' ? target : target.closest('details');
    if (details) details.open = true;
    try { await document.fonts.ready; } catch (_) {}
    await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    if (token !== anchorToken || !document.contains(target)) return;
    target.scrollIntoView({ behavior: Motion.prefersReduced() ? 'auto' : 'smooth', block: 'start' });
  }

  function updateNav(name) {
    const map = { effect: 'effects', solution: 'effects', sanmarco: 'effects', briz: 'effects', microcement: 'effects', venetian: 'effects', product: 'catalog', article: 'articles', 'showroom-moskva': 'showroom', 'showroom-kirov': 'showroom' };
    const key = map[name] || name;
    document.querySelectorAll('[data-nav]').forEach((link) => link.classList.toggle('is-active', link.dataset.nav === key));
  }

  /* ---------------- Привязки ---------------- */

  function bindPage(name) {
    bindReveal();
    if (name === 'home' || name === 'showroom') {
      const hero = app.querySelector('[data-hero]');
      if (hero) { bindHero(hero); bindCollection(hero); }
    }
    if (name === 'catalog') bindCatalog();
    if (name === 'effects' || name === 'solutions') bindEffects();
    app.querySelectorAll('[data-gallery]').forEach(bindGallery);
    app.querySelectorAll('[data-swatch-viewer]').forEach(bindSwatches);
    app.querySelectorAll('[data-quick]').forEach((b) => b.addEventListener('click', () => openSheet(b.dataset.quick, b)));
  }

  function bindSwatches(root) {
    const keys = (root.dataset.sets || '').split(',').filter(Boolean);
    const sets = keys.map((key) => swatchSets[key]).filter((s) => s && s.items && s.items.length);
    if (!sets.length) return;
    const preview = root.querySelector('[data-swatch-preview]');
    const img = root.querySelector('[data-swatch-img]');
    const label = root.querySelector('[data-swatch-label]');
    const count = root.querySelector('[data-swatch-count]');
    const thumbs = root.querySelector('[data-swatch-thumbs]');
    const prev = root.querySelector('[data-swatch-prev]');
    const next = root.querySelector('[data-swatch-next]');
    const tabs = [...root.querySelectorAll('[data-swatch-set]')];
    let si = 0, index = 0;
    const items = () => sets[si].items;
    function update(animate = true) {
      const arr = items();
      const it = arr[index];
      if (!it) return;
      setResponsiveSrc(img, it.src);
      img.alt = `${sets[si].title || label.textContent} — ${it.label || it.code}`;
      if (animate && !Motion.prefersReduced()) {
        img.classList.remove('swatch-in');
        void img.offsetWidth;
        img.classList.add('swatch-in');
      }
      label.textContent = it.label || it.code;
      count.textContent = `${index + 1} / ${arr.length}`;
      prev.disabled = index === 0;
      next.disabled = index === arr.length - 1;
      thumbs.querySelectorAll('.swatch-thumb').forEach((b, i) => {
        const active = i === index;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-current', active ? 'true' : 'false');
      });
      const active = thumbs.querySelector('.swatch-thumb.is-active');
      if (active) {
        const left = active.offsetLeft - thumbs.clientWidth / 2 + active.clientWidth / 2;
        thumbs.scrollTo({ left: Math.max(0, left), behavior: Motion.prefersReduced() ? 'auto' : 'smooth' });
      }
    }
    function renderThumbs() {
      thumbs.innerHTML = items().map((it, i) => `<button class="swatch-thumb pressable${i === index ? ' is-active' : ''}" type="button" data-swatch-index="${i}" aria-label="${esc(it.label || it.code)}" aria-current="${i === index ? 'true' : 'false'}">${responsiveImg(it.src, it.label || it.code, { sizes: SIZES.swatchThumb })}</button>`).join('');
      thumbs.querySelectorAll('[data-swatch-index]').forEach((b) => b.addEventListener('click', () => {
        index = Number(b.dataset.swatchIndex);
        update();
      }));
    }
    const go = (i) => {
      const arr = items();
      index = Math.max(0, Math.min(arr.length - 1, i));
      update();
    };
    tabs.forEach((tab) => tab.addEventListener('click', () => {
      si = Number(tab.dataset.swatchSet);
      index = 0;
      tabs.forEach((t, k) => {
        t.classList.toggle('is-active', k === si);
        t.setAttribute('aria-selected', k === si ? 'true' : 'false');
      });
      renderThumbs();
      update(false);
    }));
    prev?.addEventListener('click', () => go(index - 1));
    next?.addEventListener('click', () => go(index + 1));
    preview?.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(index - 1); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); go(index + 1); }
      else if (e.key === 'Home') { e.preventDefault(); go(0); }
      else if (e.key === 'End') { e.preventDefault(); go(items().length - 1); }
    });
    let dragX = null;
    preview?.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      dragX = e.clientX;
      preview.classList.add('is-dragging');
      try { preview.setPointerCapture(e.pointerId); } catch (_) {}
    });
    preview?.addEventListener('pointermove', (e) => {
      if (dragX === null) return;
      const dx = e.clientX - dragX;
      img.style.transform = `translateX(${dx * 0.12}px) scale(1.01)`;
    });
    const endDrag = (e) => {
      if (dragX === null) return;
      const dx = e.clientX - dragX;
      dragX = null;
      preview.classList.remove('is-dragging');
      img.style.transform = '';
      if (Math.abs(dx) > 45) go(index + (dx < 0 ? 1 : -1));
    };
    preview?.addEventListener('pointerup', endDrag);
    preview?.addEventListener('pointercancel', endDrag);
    renderThumbs();
    update(false);
  }

  function bindGallery(root) {
    const viewport = root.querySelector('[data-gallery-viewport]');
    const track = root.querySelector('[data-gallery-track]');
    const slides = [...root.querySelectorAll('.gallery__slide')];
    const thumbs = [...root.querySelectorAll('[data-gallery-thumb], [data-goto]')];
    const count = root.querySelector('[data-gallery-count]');
    const prev = root.querySelector('[data-gallery-prev]');
    const next = root.querySelector('[data-gallery-next]');
    if (!viewport || !track || slides.length < 2) return;
    let index = 0;
    let width = viewport.clientWidth || 1;
    let drag = null;
    let syncing = false;

    const render = () => {
      const strip = root.querySelector('[data-gallery-thumbs]');
      thumbs.forEach((t, i) => {
        const active = i === index;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-current', active ? 'true' : 'false');
        if (active && strip) {
          const left = t.offsetLeft - strip.clientWidth / 2 + t.clientWidth / 2;
          strip.scrollTo({ left, behavior: Motion.prefersReduced() ? 'auto' : 'smooth' });
        }
      });
      if (count) count.textContent = `${index + 1} / ${slides.length}`;
      if (prev) prev.disabled = index === 0;
      if (next) next.disabled = index === slides.length - 1;
      slides.forEach((s, i) => {
        s.setAttribute('aria-hidden', i === index ? 'false' : 'true');
        const img = s.querySelector('img');
        if (img && Math.abs(i - index) <= 1) img.loading = 'eager';
      });
    };

    const syncBounds = () => {
      width = viewport.clientWidth || 1;
      const snaps = slides.map((_, i) => -i * width);
      if (drag) drag.setBounds({ min: -(slides.length - 1) * width, max: 0, snaps });
    };

    const goTo = (i, immediate = false) => {
      syncBounds();
      index = Math.max(0, Math.min(slides.length - 1, i));
      const target = -index * width;
      if (!drag || immediate) { if (drag) drag.setValue(target); else track.style.transform = `translate3d(${target}px,0,0)`; }
      else drag.animateTo(target, 0);
      render();
    };

    const measure = () => {
      width = viewport.clientWidth || 1;
      const snaps = slides.map((_, i) => -i * width);
      if (!drag) {
        drag = Motion.createDrag(viewport, {
          axis: 'x',
          threshold: 6,
          dimension: width,
          value: 0,
          min: -(slides.length - 1) * width,
          max: 0,
          snaps,
          momentumDamping: 0.9,
          response: 0.34,
          onChange: (v) => { track.style.transform = `translate3d(${v}px,0,0)`; },
          onDragStart: () => root.classList.add('is-dragging'),
          onDragEnd: () => root.classList.remove('is-dragging'),
          onEnd: (v) => {
            const i = Math.round(-v / width);
            if (i !== index) { index = Math.max(0, Math.min(slides.length - 1, i)); render(); }
          }
        });
      } else {
        drag.setBounds({ min: -(slides.length - 1) * width, max: 0, snaps });
      }
      drag.setValue(-index * width);
    };

    thumbs.forEach((t, i) => t.addEventListener('click', () => goTo(Number(t.dataset.goto ?? i))));
    if (prev) prev.addEventListener('click', () => goTo(index - 1));
    if (next) next.addEventListener('click', () => goTo(index + 1));
    root.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(index - 1); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); goTo(index + 1); }
      else if (e.key === 'Home') { e.preventDefault(); goTo(0); }
      else if (e.key === 'End') { e.preventDefault(); goTo(slides.length - 1); }
    });

    const host = root.closest('details');
    if (host) host.addEventListener('toggle', () => {
      if (!host.open) return;
      syncBounds();
      if (drag) drag.setValue(-index * width);
    });

    measure();
    goTo(0, true);
    render();
    const onResize = () => measure();
    window.addEventListener('resize', onResize);
    galleryCleanups.push(() => {
      window.removeEventListener('resize', onResize);
      drag.stop();
    });
  }

  function bindReveal() {
    if (revealObserver) revealObserver.disconnect();
    const nodes = [...app.querySelectorAll('.reveal')];
    if (!('IntersectionObserver' in window) || Motion.prefersReduced()) { nodes.forEach((n) => n.classList.add('is-inview')); return; }
    revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.classList.add('is-inview'); revealObserver.unobserve(entry.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
    nodes.forEach((n) => revealObserver.observe(n));
  }

  function bindHero(hero) {
    const media = hero.querySelector('[data-hero-media]');
    const lens = hero.querySelector('[data-lens]');
    const hint = hero.querySelector('[data-hero-hint]');
    const img = media?.querySelector('img');
    if (!media || !lens || Motion.prefersReduced() || window.matchMedia('(hover: none)').matches) { if (hint) hint.textContent = ''; return; }
    const zoom = 1.85;
    let frame = 0, last = null;

    function update() {
      frame = 0;
      if (!last) return;
      const e = last;
      const r = media.getBoundingClientRect();
      const x = e.clientX - r.left, y = e.clientY - r.top;
      if (x < 0 || y < 0 || x > r.width || y > r.height) { lens.classList.remove('is-visible'); return; }
      const size = lens.offsetWidth || 210;
      const iw = img?.naturalWidth || 1000, ih = img?.naturalHeight || 700;
      const scale = Math.max(r.width / iw, r.height / ih);
      const rw = iw * scale, rh = ih * scale;
      const ox = (r.width - rw) / 2, oy = (r.height - rh) / 2;
      lens.style.backgroundImage = `url("${img.src}")`;
      lens.style.backgroundSize = `${rw * zoom}px ${rh * zoom}px`;
      lens.style.backgroundPosition = `${size / 2 - (x - ox) * zoom}px ${size / 2 - (y - oy) * zoom}px`;
      lens.style.transform = `translate3d(${x - size / 2}px, ${y - size / 2}px, 0)`;
      lens.classList.add('is-visible');
    }

    media.addEventListener('pointermove', (e) => { last = e; if (!frame) frame = requestAnimationFrame(update); });
    media.addEventListener('pointerleave', () => { lens.classList.remove('is-visible'); last = null; });
  }

  function bindCollection(hero) {
    const root = hero.querySelector('[data-collection]');
    const viewport = root?.querySelector('[data-collection-viewport]');
    const track = root?.querySelector('[data-collection-track]');
    const cards = [...(root?.querySelectorAll('[data-collection-card]') || [])];
    const title = root?.querySelector('[data-collection-title]');
    const family = root?.querySelector('[data-collection-family]');
    const indexEl = root?.querySelector('[data-collection-index]');
    const caption = root?.querySelector('.collection-caption');
    const ticks = [...(root?.querySelectorAll('[data-collection-tick]') || [])];
    const backdropA = root?.querySelector('[data-collection-backdrop-a]');
    const backdropB = root?.querySelector('[data-collection-backdrop-b]');
    const modesGroup = root?.querySelector('.collection-modes');
    const modeButtons = [...(root?.querySelectorAll('[data-collection-mode]') || [])];
    if (!root || !viewport || !track || cards.length < 2) return;
    const count = cards.length;
    const reduced = Motion.prefersReduced();
    let orbitPosition = 0;
    let activeIndex = -1;
    let mode = 'texture';
    let backdropFront = true;
    let stepSize = 1;
    let captionTimer = 0;

    const buildSnaps = () => {
      stepSize = Math.max(1, viewport.clientHeight * 0.34);
      const snaps = [];
      for (let i = -80; i <= 80; i++) snaps.push(i * stepSize);
      return snaps;
    };

    const updateBackdrop = (card) => {
      const src = mode === 'interior' ? card.dataset.interior : card.dataset.texture;
      if (!src || !backdropA || !backdropB) return;
      const front = backdropFront ? backdropA : backdropB;
      const back = backdropFront ? backdropB : backdropA;
      back.style.backgroundImage = backdropUrl(src);
      back.classList.add('is-visible');
      front.classList.remove('is-visible');
      backdropFront = !backdropFront;
    };

    const updateCaption = (index) => {
      const target = cards[index];
      const effect = target ? effectById(target.dataset.effectId) : null;
      if (caption && !reduced) {
        caption.classList.add('is-swapping');
        clearTimeout(captionTimer);
        captionTimer = setTimeout(() => caption.classList.remove('is-swapping'), 170);
      }
      if (title) title.textContent = effect?.title || '';
      if (family) family.textContent = effect?.family || '';
      if (indexEl) indexEl.textContent = String(index + 1).padStart(2, '0');
      ticks.forEach((tick, i) => tick.classList.toggle('is-active', i === index));
      updateBackdrop(target);
    };

    const update = (value) => {
      orbitPosition = -value / stepSize;
      const radiusX = Math.min(viewport.clientWidth * 0.2, 130);
      const radiusY = viewport.clientHeight * (viewport.clientWidth < 520 ? 0.33 : 0.4);
      const radiusZ = Math.min(viewport.clientWidth * 0.26, 170);
      let nearest = 0;
      let nearestDistance = Infinity;
      for (let i = 0; i < count; i++) {
        const angle = ((i - orbitPosition) / count) * Math.PI * 2;
        const distance = Math.abs(Math.atan2(Math.sin(angle), Math.cos(angle)));
        if (distance < nearestDistance) { nearestDistance = distance; nearest = i; }
      }
      cards.forEach((card, i) => {
        const angle = ((i - orbitPosition) / count) * Math.PI * 2;
        const front = Math.cos(angle);
        const x = Math.sin(angle) * radiusX;
        const y = Math.sin(angle) * radiusY;
        const z = front * radiusZ;
        const depth = (front + 1) / 2;
        const scale = 0.55 + Math.pow(depth, 2.2) * 0.45;
        card.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, ${z.toFixed(2)}px) rotateZ(${(Math.sin(angle) * -1.2).toFixed(2)}deg) scale(${scale.toFixed(4)})`;
        card.style.opacity = String((0.08 + depth * 0.92).toFixed(3));
        card.style.zIndex = String(Math.round(100 + z));
        card.style.filter = `saturate(${(0.5 + depth * 0.5).toFixed(3)}) brightness(${(0.68 + depth * 0.32).toFixed(3)}) blur(${Math.max(0, (1 - depth) * 1.6).toFixed(2)}px)`;
        card.classList.toggle('is-active', i === nearest);
      });
      if (nearest !== activeIndex) {
        activeIndex = nearest;
        updateCaption(activeIndex);
      }
    };

    const snaps = buildSnaps();
    const drag = Motion.createDrag(viewport, {
      axis: 'y', dimension: viewport.clientHeight, value: 0, min: -Infinity, max: Infinity,
      snaps, onChange: update, momentumDamping: 0.86, response: 0.42
    });

    const go = (direction) => {
      const target = -(Math.round(orbitPosition) + direction) * stepSize;
      drag.animateTo(target, direction > 0 ? -280 : 280);
    };
    root.querySelector('[data-collection-prev]')?.addEventListener('click', () => go(-1));
    root.querySelector('[data-collection-next]')?.addEventListener('click', () => go(1));

    modeButtons.forEach((button) => button.addEventListener('click', () => {
      mode = button.dataset.collectionMode || 'texture';
      if (modesGroup) modesGroup.dataset.mode = mode;
      modeButtons.forEach((item) => {
        const active = item === button;
        item.classList.toggle('is-active', active);
        item.setAttribute('aria-pressed', String(active));
      });
      cards.forEach((card) => {
        const img = card.querySelector('img');
        if (!img) return;
        img.classList.add('is-changing');
        setResponsiveSrc(img, mode === 'interior' ? card.dataset.interior : card.dataset.texture);
        const clear = () => img.classList.remove('is-changing');
        img.addEventListener('load', clear, { once: true });
        setTimeout(clear, 700);
      });
      root.classList.add('is-mode-switching');
      requestAnimationFrame(() => requestAnimationFrame(() => root.classList.remove('is-mode-switching')));
      updateCaption(activeIndex);
    }));

    viewport.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowDown' || event.key === 'ArrowRight') { event.preventDefault(); go(1); }
      if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') { event.preventDefault(); go(-1); }
    });

    window.addEventListener('resize', () => {
      const snapped = Math.round(orbitPosition);
      const nextSnaps = buildSnaps();
      drag.setBounds({ min: -Infinity, max: Infinity, snaps: nextSnaps });
      drag.setValue(-snapped * stepSize);
    });

    viewport.addEventListener('pointermove', (event) => {
      if (event.pointerType === 'touch' || viewport.classList.contains('is-dragging')) return;
      const rect = viewport.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      track.style.setProperty('--orbit-tilt-x', `${(-y * 4).toFixed(2)}deg`);
      track.style.setProperty('--orbit-tilt-y', `${(x * 6).toFixed(2)}deg`);
      root.style.setProperty('--light-x', `${(50 + x * 26).toFixed(1)}%`);
      root.style.setProperty('--light-y', `${(32 + y * 18).toFixed(1)}%`);
    });
    viewport.addEventListener('pointerleave', () => {
      track.style.setProperty('--orbit-tilt-x', '0deg');
      track.style.setProperty('--orbit-tilt-y', '0deg');
      root.style.setProperty('--light-x', '50%');
      root.style.setProperty('--light-y', '32%');
    });

    update(0);
  }

  function bindCatalog() {
    const search = app.querySelector('[data-product-search]');
    const grid = app.querySelector('[data-product-grid]');
    const count = app.querySelector('[data-product-count]');
    if (!search || !grid) return;
    let category = 'all';
    function update() {
      const term = search.value.trim().toLowerCase();
      const shown = products.filter((p) => (category === 'all' || p.category === category) &&
        `${p.name} ${p.category} ${p.features.join(' ')} ${p.description}`.toLowerCase().includes(term));
      grid.innerHTML = shown.length ? shown.map((p) => productCard(p, 2, true)).join('') : '<p class="empty">Ничего не найдено.</p>';
      count.textContent = `${shown.length} ${plural(shown.length, 'позиция', 'позиции', 'позиций')}`;
      grid.querySelectorAll('[data-quick]').forEach((b) => b.addEventListener('click', () => openSheet(b.dataset.quick, b)));
      if (revealObserver) grid.querySelectorAll('.reveal').forEach((n) => revealObserver.observe(n));
    }
    search.addEventListener('input', update);
    app.querySelectorAll('[data-product-filters] .chip').forEach((chip) => chip.addEventListener('click', () => {
      category = chip.dataset.category;
      app.querySelectorAll('[data-product-filters] .chip').forEach((c) => c.classList.toggle('is-active', c === chip));
      update();
    }));
    update();
  }

  function bindEffects() {
    const tabs = [...app.querySelectorAll('[data-brand-tab]')];
    const panels = [...app.querySelectorAll('[data-brand-panel]')];
    const activateBrand = (key) => {
      tabs.forEach((tab) => {
        const active = tab.dataset.brandTab === key;
        tab.classList.toggle('is-active', active);
        tab.setAttribute('aria-selected', String(active));
      });
      panels.forEach((panel) => { panel.hidden = panel.dataset.brandPanel !== key; });
    };
    tabs.forEach((tab, i) => {
      tab.addEventListener('click', () => activateBrand(tab.dataset.brandTab));
      tab.addEventListener('keydown', (event) => {
        if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
        event.preventDefault();
        const next = tabs[(i + (event.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length];
        next.focus();
        activateBrand(next.dataset.brandTab);
      });
    });
    const search = app.querySelector('[data-effect-search]');
    const grid = app.querySelector('[data-effect-grid]');
    const count = app.querySelector('[data-effect-count]');
    const moreWrap = app.querySelector('[data-effect-more-wrap]');
    const more = app.querySelector('[data-effect-more]');
    if (!search || !grid) return;
    let family = 'all';
    effectLimit = effects.length;
    const filtered = () => {
      const term = search.value.trim().toLowerCase();
      return effects.filter((e) => (family === 'all' || e.family === family) && `${e.title} ${e.family} ${e.tools.join(' ')} ${e.tags.join(' ')}`.toLowerCase().includes(term));
    };
    function update() {
      const shown = filtered();
      grid.innerHTML = shown.slice(0, effectLimit).map((e) => effectCard(e, 2, false, true)).join('') || '<p class="empty">Ничего не найдено.</p>';
      count.textContent = `${shown.length} ${plural(shown.length, 'эффект', 'эффекта', 'эффектов')}`;
      const remaining = Math.max(0, shown.length - effectLimit);
      if (moreWrap) moreWrap.hidden = remaining === 0;
      if (more) more.textContent = `Показать ещё · осталось ${remaining}`;
      if (revealObserver) grid.querySelectorAll('.reveal').forEach((n) => revealObserver.observe(n));
    }
    search.addEventListener('input', () => { effectLimit = effects.length; update(); });
    app.querySelectorAll('[data-effect-filters] .chip').forEach((chip) => chip.addEventListener('click', () => {
      family = chip.dataset.family; effectLimit = effects.length;
      app.querySelectorAll('[data-effect-filters] .chip').forEach((c) => c.classList.toggle('is-active', c === chip));
      update();
    }));
    if (more) more.addEventListener('click', () => { effectLimit += 18; update(); });
    update();
  }

  /* ---------------- Chrome ---------------- */

  const pageRegions = [header, app, document.querySelector('.site-footer'), document.querySelector('.mobile-call'), document.querySelector('.skip-link')].filter(Boolean);
  const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
  let callBranch = 'moscow';

  function activeDialog() {
    if (sheet.classList.contains('is-open')) return sheet;
    if (menuPanel.classList.contains('is-open')) return menuPanel;
    return null;
  }
  function focusables(root) {
    return [...root.querySelectorAll(FOCUSABLE)].filter((el) => !el.hidden && !el.disabled && !el.closest('[inert], [hidden]') && el.getClientRects().length > 0);
  }
  function focusInto(dialog, preferred) {
    const tryFocus = () => {
      if (!dialog.classList.contains('is-open')) return;
      const target = preferred && dialog.contains(preferred) ? preferred : focusables(dialog)[0];
      if (target) target.focus({ preventScroll: true });
    };
    tryFocus();
    if (!dialog.contains(document.activeElement)) requestAnimationFrame(tryFocus);
  }
  let lockedGap = 0;
  function syncModalState() {
    const open = !!activeDialog();
    const wasOpen = document.documentElement.classList.contains('is-modal-open');
    if (open && !wasOpen) lockedGap = Math.max(0, window.innerWidth - document.documentElement.clientWidth);
    pageRegions.forEach((el) => { el.inert = open; });
    document.documentElement.classList.toggle('is-modal-open', open);
    document.body.classList.toggle('is-modal-open', open);
    document.body.style.paddingRight = open && lockedGap ? `${lockedGap}px` : '';
    if (!open) lockedGap = 0;
  }
  function setTrigger(el) {
    if (!el) return;
    if (el.closest && el.closest('[data-menu-panel]')) { lastFocused = menuToggle; return; }
    if (sheet.contains(el)) return;
    lastFocused = el;
  }
  function returnFocus() {
    if (lastFocused && document.contains(lastFocused) && !lastFocused.closest('[inert]')) lastFocused.focus({ preventScroll: true });
  }

  function initChrome() {
    Motion.initPressFeedback();
    if ('IntersectionObserver' in window && !Motion.prefersReduced()) document.documentElement.classList.add('js-motion');

    menuDrag = Motion.createDrag(menuPanel, {
      axis: 'y', min: -menuPanel.offsetHeight, max: 0, snaps: [-menuPanel.offsetHeight, 0], value: -menuPanel.offsetHeight, dimension: menuPanel.offsetHeight,
      onChange: (v) => { menuPanel.style.transform = `translate3d(0, ${v}px, 0)`; },
      onEnd: (v) => { if (v <= -menuPanel.offsetHeight + 4) closeMenu(true); }
    });
    menuPanel.style.transform = `translate3d(0, ${-menuPanel.offsetHeight}px, 0)`;
    menuToggle.addEventListener('click', () => menuPanel.classList.contains('is-open') ? closeMenu() : openMenu());
    menuScrim.addEventListener('click', closeMenu);
    menuPanel.querySelector('[data-menu-close]')?.addEventListener('click', () => closeMenu());
    menuPanel.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => closeMenu(true)));

    sheetDrag = Motion.createDrag(sheet, {
      axis: 'y', min: 0, max: sheet.offsetHeight, snaps: [0, sheet.offsetHeight], value: sheet.offsetHeight, dimension: sheet.offsetHeight,
      onChange: (v) => { sheet.style.transform = `translate3d(0, ${v}px, 0)`; },
      onEnd: (v) => { if (v >= sheet.offsetHeight - 4) closeSheet(true); }
    });
    sheet.style.transform = `translate3d(0, ${sheet.offsetHeight}px, 0)`;
    sheetClose.addEventListener('click', closeSheet);
    sheetScrim.addEventListener('click', closeSheet);
    document.addEventListener('click', (e) => {
      const trigger = e.target.closest('[data-call]');
      if (!trigger) return;
      e.preventDefault();
      setTrigger(trigger);
      if (menuPanel.classList.contains('is-open')) closeMenu(true);
      openCallSheet();
    });

    document.addEventListener('keydown', (e) => {
      const dialog = activeDialog();
      if (!dialog) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        if (dialog === sheet) closeSheet(); else closeMenu();
        return;
      }
      if (e.key !== 'Tab') return;
      const items = focusables(dialog);
      if (!items.length) { e.preventDefault(); return; }
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      if (!dialog.contains(active)) { e.preventDefault(); (e.shiftKey ? last : first).focus(); return; }
      if (e.shiftKey && active === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && active === last) { e.preventDefault(); first.focus(); }
    });
    document.addEventListener('focusin', (e) => {
      const dialog = activeDialog();
      if (dialog && !dialog.contains(e.target)) {
        const items = focusables(dialog);
        if (items.length) items[0].focus({ preventScroll: true });
      }
    });
    window.addEventListener('scroll', () => header.classList.toggle('is-scrolled', window.scrollY > 24), { passive: true });
    header.classList.toggle('is-scrolled', window.scrollY > 24);
  }

  function openMenu() {
    lastFocused = menuToggle;
    menuScrim.hidden = false;
    requestAnimationFrame(() => menuScrim.classList.add('is-visible'));
    menuPanel.inert = false;
    menuPanel.setAttribute('aria-hidden', 'false');
    menuPanel.classList.add('is-open');
    menuToggle.setAttribute('aria-expanded', 'true');
    menuToggle.setAttribute('aria-label', 'Закрыть меню');
    syncModalState();
    menuDrag.setBounds({ min: -menuPanel.offsetHeight, max: 0, snaps: [-menuPanel.offsetHeight, 0] });
    menuDrag.animateTo(0, 0);
    focusInto(menuPanel);
  }

  function closeMenu(immediate = false) {
    if (!menuPanel.classList.contains('is-open')) return;
    menuPanel.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Открыть меню');
    menuScrim.classList.remove('is-visible');
    syncModalState();
    const target = -menuPanel.offsetHeight;
    if (immediate || Motion.prefersReduced()) { menuDrag.setValue(target); finishMenuClose(); }
    else menuDrag.animateTo(target, 0, finishMenuClose);
    returnFocus();
  }
  function finishMenuClose() { menuPanel.inert = true; menuPanel.setAttribute('aria-hidden', 'true'); menuScrim.hidden = true; }

  function showSheet(label = 'Быстрый просмотр товара') {
    sheet.setAttribute('aria-label', label);
    sheetScrim.hidden = false;
    requestAnimationFrame(() => sheetScrim.classList.add('is-visible'));
    sheet.inert = false;
    sheet.setAttribute('aria-hidden', 'false');
    sheet.classList.add('is-open');
    syncModalState();
    sheetDrag.setBounds({ min: 0, max: sheet.offsetHeight, snaps: [0, sheet.offsetHeight] });
    sheetDrag.animateTo(0, 0);
    focusInto(sheet, sheetClose);
  }

  function renderCallSheet() {
    const b = branches.find((x) => x.id === callBranch) || branches[0];
    sheetBody.innerHTML = `
      <p class="eyebrow">Связь со Стокдекором</p>
      <h2 class="h3">Позвонить в шоурум</h2>
      <div class="branch-switch" role="group" aria-label="Выберите филиал">
        ${branches.map((x) => `<button class="branch-switch__btn pressable${x.id === b.id ? ' is-active' : ''}" type="button" data-call-branch="${x.id}" aria-pressed="${x.id === b.id ? 'true' : 'false'}">${x.city}${x.id === 'moscow' ? '<span class="branch-switch__hint">основной</span>' : ''}</button>`).join('')}
      </div>
      <section class="call-branch" aria-live="polite">
        <h3>${b.city}</h3>
        <p class="note">${esc(b.address)}${b.addressExtra ? `<br>${esc(b.addressExtra)}` : ''}<br>${esc(b.hours)}</p>
        <div class="call-branch__phones">
          ${b.phones.map((phone, i) => `<a class="call-phone pressable${i === 0 ? ' call-phone--primary' : ''}" href="${telHref(phone)}">${phone}</a>`).join('')}
        </div>
      </section>
      <p class="sheet-note">Выберите филиал и позвоните — подскажем по материалам, наличию, колеровке и записи в шоурум.</p>`;
    sheetBody.querySelectorAll('[data-call-branch]').forEach((btn) => btn.addEventListener('click', () => {
      callBranch = btn.dataset.callBranch;
      renderCallSheet();
      sheetBody.querySelector(`[data-call-branch="${callBranch}"]`)?.focus({ preventScroll: true });
    }));
  }

  function openCallSheet() {
    callBranch = 'moscow';
    renderCallSheet();
    showSheet('Выбор филиала для звонка');
  }

  function openSheet(slug, trigger) {
    const p = productBySlug(slug);
    if (!p) return;
    setTrigger(trigger || document.activeElement);
    sheetBody.innerHTML = `
      <p class="eyebrow">${esc(p.category)} · San Marco</p>
      <h2 class="h3">${esc(p.name)}</h2>
      <div class="card__media">${responsiveImg(productImage(p), p.name, { sizes: SIZES.sheet, loading: 'eager' })}</div>
      <p class="detail-copy">${esc(p.description)}</p>
      <div class="price-block"><strong>от ${rub(p.priceFrom)}</strong></div>
      <table class="price-table"><tbody>${p.prices.map((x) => `<tr><td>${esc(x.pack)}</td><td>${rub(x.price)}</td></tr>`).join('')}</tbody></table>
      <div class="detail-actions">${callButton('Позвонить', 'button--accent')}<a class="button pressable" href="${productUrl(p.slug)}">Открыть карточку</a></div>`;
    showSheet();
    sheet.querySelectorAll('a:not([data-call])').forEach((a) => a.addEventListener('click', () => closeSheet(true)));
  }

  function closeSheet(immediate = false) {
    if (!sheet.classList.contains('is-open')) return;
    sheet.classList.remove('is-open');
    sheetScrim.classList.remove('is-visible');
    syncModalState();
    const target = sheet.offsetHeight;
    if (immediate || Motion.prefersReduced()) { sheetDrag.setValue(target); finishSheetClose(); }
    else sheetDrag.animateTo(target, 0, finishSheetClose);
    returnFocus();
  }
  function finishSheetClose() { sheet.inert = true; sheet.setAttribute('aria-hidden', 'true'); sheetScrim.hidden = true; }

  function legacyHashTarget(hash = location.hash) {
    if (!hash || !hash.startsWith('#/')) return '';
    const raw = hash.replace(/^#/, '');
    const [pathAndQuery, anchor = ''] = raw.split('#');
    const [pathPart] = pathAndQuery.split('?');
    const parts = pathPart.split('/').filter(Boolean);
    const name = parts[0] || 'home';
    const param = parts[1] ? decodeParam(parts[1]) : '';
    const anchorSuffix = anchor ? `#${anchor}` : '';
    switch (name) {
      case 'home': return PAGE_URLS.home;
      case 'effects': case 'solutions': return PAGE_URLS.effects;
      case 'catalog': return PAGE_URLS.catalog;
      case 'sanmarco': return PAGE_URLS.sanmarco;
      case 'briz': return PAGE_URLS.briz + anchorSuffix;
      case 'showroom': return PAGE_URLS.showroom;
      case 'product': {
        const p = productBySlug(param);
        return p ? productUrl(p.slug) : '/404.html';
      }
      case 'effect': case 'solution': {
        const e = effectById(param);
        return e ? effectUrl(e.id) : '/404.html';
      }
      default: return '/404.html';
    }
  }

  function legacyPathTarget(pathname = location.pathname) {
    if (!/\.html$/i.test(pathname)) return '';
    const file = pathname.split('/').pop().toLowerCase();
    if (file === 'index.html' || file === '404.html') return '';
    if (file === 'effekty.html') return PAGE_URLS.effects;
    if (file === 'materialy.html') return PAGE_URLS.catalog;
    if (file === 'sanmarco.html') return PAGE_URLS.sanmarco;
    if (file === 'kraski-briz.html') return PAGE_URLS.briz;
    if (file === 'showroom.html') return PAGE_URLS.showroom;
    if (file === 'showroom-moskva.html') return '/showroom/moskva/';
    if (file === 'showroom-kirov.html') return '/showroom/kirov/';
    if (file === 'mikrotsement.html') return '/effekty/kraski-briz/mikrotsement/';
    if (file === 'venetsianskaya-shtukatura.html') return '/effekty/venetsianskaya-shtukatura/';
    if (file === 'ceny.html') return '/ceny/';
    const em = file.match(/^effekt-(.+)\.html$/);
    if (em) return effectById(em[1]) ? effectUrl(em[1]) : '/404.html';
    const pm = file.match(/^material-(.+)\.html$/);
    if (pm) return productBySlug(pm[1]) ? productUrl(pm[1]) : '/404.html';
    return '';
  }

  function bindStaticPage(route) {
    const name = route && route.name ? route.name : 'home';
    runGalleryCleanups();
    bindPage(name);
    updateNav(name);
    const hash = location.hash;
    if (hash && !hash.startsWith('#/')) {
      const anchor = decodeParam(hash.slice(1));
      if (anchor) scrollToAnchor(anchor);
    }
  }

  initChrome();
  if (window.__FORCE_SPA__) {
    window.addEventListener('hashchange', render);
    window.addEventListener('popstate', render);
    render();
  } else {
    const legacyTarget = legacyHashTarget() || legacyPathTarget();
    if (legacyTarget) {
      location.replace(legacyTarget);
    } else if (window.__PAGE_ROUTE__) {
      bindStaticPage(window.__PAGE_ROUTE__);
    } else if (app.children.length) {
      bindStaticPage({ name: document.body.dataset.page || 'home' });
    } else {
      window.addEventListener('hashchange', render);
      render();
    }
  }
})();
