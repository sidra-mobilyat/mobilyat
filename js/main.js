
/* ==========================================================================
   SIDRA MOBILYAT — main.js
   Shared behaviour for every page: navigation, reveal, rendering of home
   sections from data.js, WhatsApp links, contact form, image fallbacks.
   ========================================================================== */
(function () {
  'use strict';

  const S = window.SIDRA;
  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const ICON_ARROW =
    '<svg class="icon icon--arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12H5M11 6l-6 6 6 6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  /* ------------------------------------------------------------------ */
  /* Image fallbacks: a failed image is hidden, the wood-grain shows.    */
  /* ------------------------------------------------------------------ */
  function markBroken(img) {
    img.classList.add('is-broken');
    const holder = img.closest('.media');
    if (holder) holder.classList.add('is-fallback');
  }
  document.addEventListener('error', (e) => {
    if (e.target && e.target.tagName === 'IMG') markBroken(e.target);
  }, true);

  function checkBroken(root) {
    $$('img', root).forEach((img) => {
      if (img.getAttribute('src') && img.complete && img.naturalWidth === 0) markBroken(img);
    });
  }
  S.checkBroken = checkBroken;

  /* ------------------------------------------------------------------ */
  /* Small render helpers                                                */
  /* ------------------------------------------------------------------ */
  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function renderCategories(host) {
    host.innerHTML = S.CATEGORIES.map((c, i) => `
      <a class="cat-card media reveal" href="designs.html?cat=${c.slug}" style="--d:${(i % 4) * 70}ms">
        <img src="${esc(c.image)}" alt="وێنەی پشکا ${esc(c.name)}" loading="lazy" decoding="async">
        <span class="cat-card__shade" aria-hidden="true"></span>
        <span class="cat-card__body">
          <span class="cat-card__num" aria-hidden="true">${S.toKu(String(i + 1).padStart(2, '0'))}</span>
          <h3 class="cat-card__title">${esc(c.name)}</h3>
          <p class="cat-card__desc">${esc(c.desc)}</p>
          <span class="cat-card__cta">گەڕان ${ICON_ARROW}</span>
        </span>
      </a>`).join('');
  }

  function renderFeatured(host) {
    host.innerHTML = S.FEATURED_IDS.map((id, i) => {
      const p = S.projectById(id);
      if (!p) return '';
      const cat = S.categoryBySlug(p.cat);
      return `
      <article class="feat feat--${i + 1} reveal" style="--d:${(i % 2) * 90}ms">
        <a class="feat__link" href="designs.html#project=${p.id}" aria-label="${esc(p.title)} — دیتنا هویرکاتیان">
          <span class="feat__media media">
            <img src="${esc(p.images[0])}" alt="وێنەی پڕۆژەیێ ${esc(p.title)}" loading="lazy" decoding="async">
          </span>
          <span class="feat__caption">
            <span class="feat__cat">${esc(cat ? cat.name : '')}</span>
            <h3 class="feat__title">${esc(p.title)}</h3>
            <p class="feat__desc">${esc(p.desc)}</p>
            <span class="feat__more">دیتنا هویرکاتیان ${ICON_ARROW}</span>
          </span>
        </a>
      </article>`;
    }).join('');
  }

  function renderFooterCategories(host) {
    const list = S.CATEGORIES.slice(0, 8).map((c) =>
      `<li><a href="designs.html?cat=${c.slug}">${esc(c.name)}</a></li>`).join('');
    host.innerHTML = list + '<li><a href="designs.html" class="footer__all">هەمی پشک</a></li>';
  }

  function renderCategoryOptions(select) {
    select.insertAdjacentHTML('beforeend',
      S.CATEGORIES.map((c) => `<option value="${esc(c.name)}">${esc(c.name)}</option>`).join(''));
    const wanted = new URLSearchParams(location.search).get('cat');
    const match = wanted && S.categoryBySlug(wanted);
    if (match) select.value = match.name;
  }

  /* ------------------------------------------------------------------ */
  /* Header: transparent -> solid, mobile menu, active states             */
  /* ------------------------------------------------------------------ */
  function initHeader() {
    const header = $('.site-header');
    const toggle = $('.nav-toggle');
    const nav = $('#primaryNav');
    const toTop = $('.to-top');
    if (!header) return;

    let ticking = false;
    const update = () => {
      const y = window.scrollY;
      header.classList.toggle('is-scrolled', y > 40);
      if (toTop) toTop.classList.toggle('is-visible', y > 700);
      ticking = false;
    };
    window.addEventListener('scroll', () => {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    update();

    const setMenu = (open) => {
      if (!toggle || !nav) return;
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'گرتنا مینیوێ' : 'ڤەکرنا مینیوێ');
      header.classList.toggle('is-menu-open', open);
      document.body.classList.toggle('is-locked', open);
    };
    if (toggle && nav) {
      toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
      nav.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') { setMenu(false); toggle.focus(); }
      });
      window.matchMedia('(min-width: 1024px)').addEventListener('change', (e) => { if (e.matches) setMenu(false); });
    }

    if (toTop) {
      toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }));
    }

    // Active navigation state
    const page = document.body.dataset.page;
    const links = $$('[data-nav]', header);
    links.forEach((a) => {
      if (a.dataset.nav === page) a.setAttribute('aria-current', 'page');
    });

    // On the home page, "پشک" becomes active while the categories are on screen.
    const catSection = $('#categories');
    if (page === 'home' && catSection && 'IntersectionObserver' in window) {
      const home = links.filter((a) => a.dataset.nav === 'home');
      const cats = links.filter((a) => a.dataset.nav === 'categories');
      const io = new IntersectionObserver((entries) => {
        entries.forEach((en) => {
          const on = en.isIntersecting;
          cats.forEach((a) => (on ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
          home.forEach((a) => (on ? a.removeAttribute('aria-current') : a.setAttribute('aria-current', 'page')));
        });
      }, { rootMargin: '-40% 0px -45% 0px' });
      io.observe(catSection);
    }
  }

  /* ------------------------------------------------------------------ */
  /* Smooth in-page scrolling                                            */
  /* ------------------------------------------------------------------ */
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

  /* ------------------------------------------------------------------ */
  /* Scroll reveal                                                       */
  /* ------------------------------------------------------------------ */
  function initReveal() {
    const items = $$('.reveal');
    if (!items.length) return;
    if (reduceMotion || !('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    const io = new IntersectionObserver((entries, obs) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add('is-visible'); obs.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    items.forEach((el) => io.observe(el));
  }

  /* ------------------------------------------------------------------ */
  /* WhatsApp + social links                                             */
  /* ------------------------------------------------------------------ */
  function initLinks() {
    $$('[data-wa]').forEach((a) => {
      const text = a.dataset.waText || 'سلاڤ، حەز دکەم پتر زانیاریان بزانم.';
      a.href = S.waLink(text);
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
    });
    $$('[data-social]').forEach((a) => {
      a.href = S.socialLink(a.dataset.social);
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
    });
    $$('[data-phone]').forEach((el) => { el.textContent = S.CONFIG.phoneDisplay; });
    $$('[data-address]').forEach((el) => { el.textContent = S.CONFIG.address; });
    $$('[data-year]').forEach((el) => { el.textContent = S.toKu(S.CONFIG.year); });
    $$('[data-img]').forEach((img) => { img.src = S.imgUrl(img.dataset.img); });
  }

  /* ------------------------------------------------------------------ */
  /* Contact form (validates, then opens WhatsApp — no server involved)  */
  /* ------------------------------------------------------------------ */
  function initContactForm() {
    const form = $('#contactForm');
    if (!form) return;
    renderCategoryOptions($('#fCategory', form));

    const toLatinDigits = (s) =>
      s.replace(/[٠-٩]/g, (d) => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[۰-۹]/g, (d) => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d));

    const rules = {
      fName: (v) => (v.trim().length >= 2 ? '' : 'هیڤیدارم ناڤێ خۆ بنڤیسی.'),
      fPhone: (v) => {
        const digits = toLatinDigits(v).replace(/[\s\-()+]/g, '');
        return /^\d{7,15}$/.test(digits) ? '' : 'هیڤیدارم ژمارەکا تەلەفۆنێ یا دروست بنڤیسی.';
      },
      fMessage: (v) => (v.trim().length >= 5 ? '' : 'هیڤیدارم پەیاما خۆ بنڤیسی.')
    };

    const showError = (input, msg) => {
      const holder = input.closest('.field');
      const out = $('.field__error', holder);
      holder.classList.toggle('has-error', Boolean(msg));
      input.setAttribute('aria-invalid', msg ? 'true' : 'false');
      out.textContent = msg;
    };
    const validate = (input) => {
      const rule = rules[input.id];
      if (!rule) return true;
      const msg = rule(input.value);
      showError(input, msg);
      return !msg;
    };

    Object.keys(rules).forEach((id) => {
      const input = $('#' + id, form);
      input.addEventListener('blur', () => validate(input));
      input.addEventListener('input', () => { if (input.closest('.has-error')) validate(input); });
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const inputs = Object.keys(rules).map((id) => $('#' + id, form));
      const results = inputs.map(validate);
      const firstBad = inputs[results.indexOf(false)];
      const status = $('#formStatus');
      if (firstBad) {
        firstBad.focus();
        status.textContent = 'هیڤیدارم خانەیێن پێتڤی تژی بکەی.';
        return;
      }
      const name = $('#fName').value.trim();
      const phone = $('#fPhone').value.trim();
      const category = $('#fCategory').value;
      const message = $('#fMessage').value.trim();
      const lines = [
        'سلاڤ، ناڤێ من ' + name + 'ە.',
        'ژمارا تەلەفۆنا من: ' + phone,
        category ? 'پشکا دیزاینێ: ' + category : '',
        'پەیام: ' + message
      ].filter(Boolean);
      window.open(S.waLink(lines.join('\n')), '_blank', 'noopener');
      status.textContent = 'واتسئاپ هاتە ڤەکرن. پەیام یا ئامادەیە، بتنێ دوگما ڕێکرنێ د واتسئاپی دا بگرە.';
    });
  }

  /* ------------------------------------------------------------------ */
  /* Optional hero video: used only if the file exists and motion is OK  */
  /* ------------------------------------------------------------------ */
  function initHeroVideo() {
    const video = $('.hero__video');
    if (!video) return;
    const source = $('source', video);
    const drop = () => video.remove();
    if (reduceMotion || (navigator.connection && navigator.connection.saveData)) { drop(); return; }
    source.addEventListener('error', drop);
    video.addEventListener('error', drop);
    video.addEventListener('loadeddata', () => { video.hidden = false; video.play().catch(drop); });
    video.load();
  }

  /* ------------------------------------------------------------------ */
  /* Boot                                                                */
  /* ------------------------------------------------------------------ */
  function boot() {
    const cats = $('[data-render="categories"]');
    const featured = $('[data-render="featured"]');
    const footCats = $('[data-render="footer-categories"]');
    if (cats) renderCategories(cats);
    if (featured) renderFeatured(featured);
    if (footCats) renderFooterCategories(footCats);

    initLinks();
    initHeader();
    initSmoothScroll();
    initContactForm();
    initReveal();
    initHeroVideo();
    checkBroken(document);
    window.addEventListener('load', () => checkBroken(document));
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();