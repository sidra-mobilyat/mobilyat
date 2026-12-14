/* SIDRA MOBILYAT — main.js
   Shared by every page: icons, header/footer, navigation, scroll reveal,
   home-page sections rendered from data.js, WhatsApp links, contact form. */
(function () {
  'use strict';

  const S = window.SIDRA;
  const { CONFIG, esc } = S;
  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------------------------------------------------------- Icons */
  // Stroke style comes from the .icon CSS class; .icon--solid icons are filled.
  const ICONS = {
    arrow: '<path d="M20 12H5M11 6l-6 6 6 6"/>',
    up: '<path d="M12 19V5M6 11l6-6 6 6"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>',
    zoom: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',
    phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
    pin: '<path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
    wa: '<path d="M20.52 3.48A11.86 11.86 0 0 0 12.04 0C5.5 0 .2 5.3.2 11.84c0 2.09.55 4.13 1.59 5.93L0 24l6.4-1.68a11.8 11.8 0 0 0 5.64 1.44h.01c6.54 0 11.84-5.3 11.84-11.84 0-3.16-1.23-6.13-3.37-8.44zM12.05 21.8h-.01a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.8 1 1.01-3.7-.24-.38a9.9 9.9 0 0 1-1.52-5.28c0-5.46 4.45-9.9 9.92-9.9 2.64 0 5.13 1.03 7 2.9a9.84 9.84 0 0 1 2.9 7c0 5.47-4.45 9.9-9.86 9.9zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.14-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.06 2.88 1.21 3.08.15.2 2.09 3.19 5.06 4.47.71.3 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35z"/>',
    ig: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" stroke="none"/>',
    tiktok: '<path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.75a4.85 4.85 0 0 1-1.01-.06z"/>'
  };
  const ICON_CLASS = { arrow: ' icon--arrow', wa: ' icon--solid', tiktok: ' icon--solid' };
  const icon = (name) =>
    `<svg class="icon${ICON_CLASS[name] || ''}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name]}</svg>`;
  S.icon = icon;

  /* ------------------------------------------------- Image fallbacks (wood grain) */
  function markBroken(img) {
    img.classList.add('is-broken');
    const holder = img.closest('.media');
    if (holder) holder.classList.add('is-fallback');
  }
  document.addEventListener('error', (e) => { if (e.target.tagName === 'IMG') markBroken(e.target); }, true);
  S.checkBroken = (root) =>
    $$('img', root).forEach((img) => { if (img.getAttribute('src') && img.complete && !img.naturalWidth) markBroken(img); });

  /* ------------------------------------------------ Shared header and footer */
  const CONTACT = 'پەیوەندیێ ب مە بکە';
  // [page key, href, nav label, optional footer label]
  const NAV = [
    ['home', 'index.html', 'سەرەکی'],
    ['designs', 'designs.html', 'دیزاین', 'هەمی دیزاین']
  ];

  const logo = (label) => `
    <a class="logo" href="index.html" aria-label="${label}">
      <img class="logo__mark" src="assets/logo/s-logo-160.png" alt="${CONFIG.siteName}" width="48" height="48">
      <span class="logo__text"><span class="logo__latin">${CONFIG.siteName}</span><span class="logo__ku">${CONFIG.siteNameKu}</span></span>
    </a>`;

  const headerHtml = () => `
    <header class="site-header">
      <div class="container site-header__inner">
        ${logo(CONFIG.siteName + ' — سەرەکی')}
        <nav class="nav" id="primaryNav" aria-label="مینیوا سەرەکی">
          <ul class="nav__list">
            ${NAV.map(([key, href, label]) => `<li><a class="nav__link" data-nav="${key}" href="${href}">${label}</a></li>`).join('')}
            <li class="nav__cta-mobile"><a class="btn btn--gold btn--block" data-nav="contact" href="contact.html">${CONTACT}</a></li>
          </ul>
        </nav>
        <div class="site-header__actions">
          <a class="btn btn--gold header-cta" data-nav="contact" href="contact.html">${CONTACT}</a>
          <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="primaryNav" aria-label="ڤەکرنا مینیوێ">
            <span class="nav-toggle__bars" aria-hidden="true"><span></span><span></span><span></span></span>
          </button>
        </div>
      </div>
    </header>`;

  const footerHtml = () => {
    const li = (html) => `<li>${html}</li>`;
    const quick = NAV.concat([['contact', 'contact.html', CONTACT]])
      .map(([, href, label, footLabel]) => li(`<a href="${href}">${footLabel || label}</a>`)).join('');
    const social = [['wa', 'واتسئاپ', 'data-wa'], ['ig', 'ئینستاگرام', 'data-social="instagram"'], ['tiktok', 'تیکتۆک', 'data-social="tiktok"']];
    const contact = [
      ['phone', '<span class="footer__phone" dir="ltr" data-phone></span>'],
      ['wa', '<a data-wa>واتسئاپ</a>'],
      ['ig', '<a data-social="instagram">ئینستاگرام</a>'],
      ['tiktok', '<a data-social="tiktok">تیکتۆک</a>'],
      ['pin', '<span data-address></span>']
    ];
    return `
    <footer class="site-footer">
      <div class="container">
        <div class="footer__grid">
          <div class="footer__brand">
            ${logo(CONFIG.siteName)}
            <p>براندەکێ دیزاین و دارتاشیێ یە بۆ مۆبیلیا و دیکۆرا ناڤخۆیی، کو ب هویربینی و داهێنان دیزاینەکا تایبەت بۆ خانوویێ تە چێدکەت.</p>
            <p class="footer__slogan">${CONFIG.slogan}</p>
            <div class="social">${social.map(([i, label, attr]) => `<a ${attr} aria-label="${label}">${icon(i)}</a>`).join('')}</div>
          </div>
          <nav aria-label="لینکێن بلەز"><h2 class="footer__title">لینک</h2><ul class="footer__links">${quick}</ul></nav>
          <div><h2 class="footer__title">پەیوەندی</h2>
            <ul class="footer__contact">${contact.map(([i, html]) => li(icon(i) + html)).join('')}</ul></div>
        </div>
        <div class="footer__bottom">
          <span>© ${S.toKu(CONFIG.year)} ${CONFIG.siteNameKu}. هەمی ماف پاراستینە.</span>
          <span class="footer__designed">Designed &amp; Developed by <a href="https://janan.dev" target="_blank" rel="noopener noreferrer" class="footer__janan-link">Janan</a></span>
        </div>
      </div>
    </footer>
    <button class="to-top" type="button" aria-label="زڤرین بۆ سەری">${icon('up')}</button>
    <a class="wa-float" data-wa aria-label="پەیوەندی ب واتسئاپی">${icon('wa')}<span>واتسئاپ</span></a>`;
  };

  function mountChrome() {
    const main = $('main');
    main.insertAdjacentHTML('beforebegin', headerHtml());
    main.insertAdjacentHTML('afterend', footerHtml());
    $$('[data-icon]').forEach((el) => { el.outerHTML = icon(el.dataset.icon); });
  }

  /* ----------------------------------------------- Home page: featured projects */
  function renderFeatured(host) {
    host.innerHTML = S.FEATURED_IDS.map((entry, i) => {
      const [id, imgKey] = String(entry).split('|');
      const p = S.projectById(id);
      if (!p) return '';
      const cat = S.categoryBySlug(p.cat);
      return `
      <article class="feat feat--${i + 1} reveal" style="--d:${(i % 2) * 90}ms">
        <a class="feat__link" href="designs.html#project=${p.id}" aria-label="${esc(p.title)} — دیتنا هویرکاتیان">
          <span class="feat__media media">
            <img src="${esc(imgKey ? S.imgUrl(imgKey) : p.images[0])}" alt="وێنەی پڕۆژەیێ ${esc(p.title)}" loading="lazy" decoding="async">
          </span>
          <span class="feat__caption">
            <span class="feat__cat">${esc(cat ? cat.name : '')}</span>
            <h3 class="feat__title">${esc(p.title)}</h3>
            <p class="feat__desc">${esc(p.desc)}</p>
            <span class="feat__more">دیتنا هویرکاتیان ${icon('arrow')}</span>
          </span>
        </a>
      </article>`;
    }).join('');
  }

  /* ------------------------------------------- Header: scroll state, menu, active link */
  function initHeader() {
    const header = $('.site-header');
    const toggle = $('.nav-toggle');
    const toTop = $('.to-top');

    let ticking = false;
    const update = () => {
      header.classList.toggle('is-scrolled', scrollY > 40);
      toTop.classList.toggle('is-visible', scrollY > 700);
      ticking = false;
    };
    addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    update();

    const setMenu = (open) => {
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'گرتنا مینیوێ' : 'ڤەکرنا مینیوێ');
      header.classList.toggle('is-menu-open', open);
      document.body.classList.toggle('is-locked', open);
    };
    const isOpen = () => toggle.getAttribute('aria-expanded') === 'true';
    toggle.addEventListener('click', () => setMenu(!isOpen()));
    $('#primaryNav').addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && isOpen()) { setMenu(false); toggle.focus(); } });
    matchMedia('(min-width: 1024px)').addEventListener('change', (e) => { if (e.matches) setMenu(false); });
    toTop.addEventListener('click', () => scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }));

    // Active link
    $$(`[data-nav="${document.body.dataset.page}"]`, header).forEach((a) => a.setAttribute('aria-current', 'page'));
  }

  /* ------------------------------------------------- Smooth in-page scrolling */
  function initSmoothScroll() {
    document.addEventListener('click', (e) => {
      const a = e.target.closest('a[href*="#"]');
      if (!a || a.target === '_blank') return;
      const url = new URL(a.href, location.href);
      if (url.pathname !== location.pathname || !url.hash || url.hash.startsWith('#project=')) return;
      const target = document.getElementById(decodeURIComponent(url.hash.slice(1)));
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
      history.replaceState(null, '', url.hash);
    });
  }

  /* ----------------------------------------------------------- Scroll reveal */
  function initReveal() {
    const items = $$('.reveal');
    if (reduceMotion || !('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    const io = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add('is-visible'); io.unobserve(en.target); }
    }), { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    items.forEach((el) => io.observe(el));
  }

  /* --------------------------------------------- WhatsApp, social and contact info */
  function initLinks() {
    const external = (a, href) => { a.href = href; a.target = '_blank'; a.rel = 'noopener noreferrer'; };
    $$('[data-wa]').forEach((a) => external(a, S.waLink(a.dataset.waText)));
    $$('[data-social]').forEach((a) => external(a, S.socialLink(a.dataset.social)));
    $$('[data-phone]').forEach((el) => { el.textContent = CONFIG.phoneDisplay; });
    $$('[data-address]').forEach((el) => { el.textContent = CONFIG.address; });
    $$('[data-img]').forEach((img) => { img.src = S.imgUrl(img.dataset.img); });
  }

  /* -------------------------------- Contact form: validate, then open WhatsApp */
  function initContactForm() {
    const form = $('#contactForm');
    if (!form) return;

    // Fill the category list
    const select = $('#fCategory', form);
    select.insertAdjacentHTML('beforeend', S.CATEGORIES.map((c) => `<option value="${esc(c.name)}">${esc(c.name)}</option>`).join(''));
    const wanted = S.categoryBySlug(new URLSearchParams(location.search).get('cat'));
    if (wanted) select.value = wanted.name;

    const latinDigits = (s) => s.replace(/[٠-٩۰-۹]/g, (d) => d.charCodeAt(0) & 15);
    const rules = {
      fName: (v) => (v.trim().length >= 2 ? '' : 'هیڤیدارم ناڤێ خۆ بنڤیسی.'),
      fPhone: (v) => (/^\d{7,15}$/.test(latinDigits(v).replace(/[\s\-()+]/g, '')) ? '' : 'هیڤیدارم ژمارەکا تەلەفۆنێ یا دروست بنڤیسی.'),
      fMessage: (v) => (v.trim().length >= 5 ? '' : 'هیڤیدارم پەیاما خۆ بنڤیسی.')
    };
    const inputs = Object.keys(rules).map((id) => $('#' + id, form));

    const validate = (input) => {
      const msg = rules[input.id](input.value);
      const field = input.closest('.field');
      field.classList.toggle('has-error', Boolean(msg));
      input.setAttribute('aria-invalid', String(Boolean(msg)));
      $('.field__error', field).textContent = msg;
      return !msg;
    };
    inputs.forEach((input) => {
      input.addEventListener('blur', () => validate(input));
      input.addEventListener('input', () => { if (input.closest('.has-error')) validate(input); });
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const status = $('#formStatus');
      const bad = inputs.filter((input) => !validate(input))[0];
      if (bad) {
        bad.focus();
        status.textContent = 'هیڤیدارم خانەیێن پێتڤی تژی بکەی.';
        return;
      }
      const [name, phone, , message] = [$('#fName'), $('#fPhone'), select, $('#fMessage')].map((el) => el.value.trim());
      const lines = [
        'سلاڤ، ناڤێ من ' + name + 'ە.',
        'ژمارا تەلەفۆنا من: ' + phone,
        select.value && 'پشکا دیزاینێ: ' + select.value,
        'پەیام: ' + message
      ].filter(Boolean);
      window.open(S.waLink(lines.join('\n')), '_blank', 'noopener');
      status.textContent = 'واتسئاپ هاتە ڤەکرن. پەیام یا ئامادەیە، بتنێ دوگما ڕێکرنێ د واتسئاپی دا بگرە.';
    });
  }

  /* -------------------------------------------------------------------- Boot */
  function boot() {
    mountChrome();
    const featured = $('[data-render="featured"]');
    if (featured) renderFeatured(featured);

    initLinks();
    initHeader();
    initSmoothScroll();
    initContactForm();
    initReveal();
    S.checkBroken(document);
    addEventListener('load', () => S.checkBroken(document));
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
