
/* ==========================================================================
   SIDRA MOBILYAT — gallery.js  (designs.html only)
   Category filter, search, masonry grid, project detail view, lightbox.
   ========================================================================== */
(function () {
  'use strict';

  const S = window.SIDRA;
  const grid = document.getElementById('galleryGrid');
  if (!S || !grid) return;

  const $ = (id) => document.getElementById(id);
  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const el = {
    chips: $('categoryChips'), search: $('gallerySearch'), count: $('galleryCount'),
    empty: $('galleryEmpty'), reset: $('galleryReset'),
    detail: $('detailDialog'), dBack: $('detailBack'), dClose: $('detailClose'),
    dMain: $('detailMain'), dImg: $('detailImg'), dThumbs: $('detailThumbs'),
    dCat: $('detailCat'), dTitle: $('detailTitle'), dDesc: $('detailDesc'), dWa: $('detailWa'),
    dPrev: $('detailPrev'), dNext: $('detailNext'),
    lb: $('lightbox'), lbImg: $('lbImg'), lbCap: $('lbCap'), lbCount: $('lbCount'),
    lbClose: $('lbClose'), lbPrev: $('lbPrev'), lbNext: $('lbNext'), lbMissing: $('lbMissing')
  };

  const RATIOS = ['4 / 5', '1 / 1', '4 / 3', '3 / 4', '5 / 4', '4 / 5'];
  const state = { cat: 'all', q: '', visible: [], current: null, imageIndex: 0, lbIndex: 0, lastFocus: null };

  const lockScroll = () =>
    document.body.classList.toggle('is-locked', el.detail.open || el.lb.open || document.querySelector('.site-header.is-menu-open') !== null);

  /* ------------------------------ Filtering ------------------------------ */
  function applyFilters() {
    const q = S.normalize(state.q);
    state.visible = S.PROJECTS.filter((p) => {
      const cat = S.categoryBySlug(p.cat);
      const inCat = state.cat === 'all' || p.cat === state.cat;
      const inSearch = !q || S.normalize(p.title).includes(q) || S.normalize(cat ? cat.name : '').includes(q);
      return inCat && inSearch;
    });
  }

  function renderChips() {
    const items = [{ slug: 'all', name: 'هەمی' }].concat(S.CATEGORIES);
    el.chips.innerHTML = items.map((c) => `
      <button type="button" class="chip" data-cat="${c.slug}" aria-pressed="${c.slug === state.cat}">${esc(c.name)}</button>`).join('');
  }

  function syncChips() {
    el.chips.querySelectorAll('.chip').forEach((b) => {
      const on = b.dataset.cat === state.cat;
      b.setAttribute('aria-pressed', String(on));
      if (on) {
        const box = el.chips;
        const target = b.offsetLeft + b.offsetWidth / 2 - box.clientWidth / 2;
        box.scrollTo({ left: target, behavior: 'smooth' });
      }
    });
  }

  function renderGrid() {
    applyFilters();
    el.count.textContent = S.toKu(state.visible.length) + ' دیزاین';
    el.empty.hidden = state.visible.length > 0;
    grid.hidden = state.visible.length === 0;

    grid.innerHTML = state.visible.map((p, i) => {
      const cat = S.categoryBySlug(p.cat);
      return `
      <article class="g-card" style="--i:${Math.min(i, 12)}">
        <button type="button" class="g-card__open media" data-id="${p.id}" style="aspect-ratio:${RATIOS[i % RATIOS.length]}"
                aria-label="${esc(p.title)} — دیتنا هویرکاتیان">
          <img src="${esc(p.images[0])}" alt="وێنەی پڕۆژەیێ ${esc(p.title)}" loading="lazy" decoding="async">
          <span class="g-card__caption">
            <span class="g-card__cat">${esc(cat ? cat.name : '')}</span>
            <span class="g-card__title">${esc(p.title)}</span>
          </span>
        </button>
        <button type="button" class="g-card__zoom" data-zoom="${p.id}" aria-label="دیتنا وێنەی ب شاشا تەمام: ${esc(p.title)}">
          <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </button>
      </article>`;
    }).join('');

    grid.classList.remove('is-entering');
    void grid.offsetWidth; // restart the entrance animation
    grid.classList.add('is-entering');
    S.checkBroken(grid);
  }

  function setCategory(slug, updateUrl) {
    state.cat = slug === 'all' || S.categoryBySlug(slug) ? slug : 'all';
    syncChips();
    renderGrid();
    if (updateUrl) {
      const url = new URL(location.href);
      if (state.cat === 'all') url.searchParams.delete('cat'); else url.searchParams.set('cat', state.cat);
      history.replaceState(history.state, '', url.pathname + url.search + url.hash);
    }
  }

  /* --------------------------- Project detail view --------------------------- */
  function projectHash(id) { return '#project=' + id; }
  function hashProjectId() {
    const m = location.hash.match(/^#project=([\w-]+)/);
    return m ? m[1] : null;
  }

  function showImage(index) {
    const p = state.current;
    if (!p) return;
    state.imageIndex = (index + p.images.length) % p.images.length;
    const holder = el.dMain;
    holder.classList.remove('is-fallback');
    el.dImg.classList.remove('is-broken');
    el.dImg.src = p.images[state.imageIndex];
    el.dImg.alt = 'وێنەی ' + (state.imageIndex + 1) + ' یێ پڕۆژەیێ ' + p.title;
    el.dThumbs.querySelectorAll('.thumb').forEach((t, i) => t.setAttribute('aria-current', String(i === state.imageIndex)));
  }

  function fillDetail(p) {
    const cat = S.categoryBySlug(p.cat);
    state.current = p;
    el.dCat.textContent = cat ? cat.name : '';
    el.dTitle.textContent = p.title;
    el.dDesc.textContent = p.desc;
    el.dWa.href = S.waLink('سلاڤ، حەز دکەم پتر زانیاریان ل سەر ڤێ دیزاینێ بزانم: ' + p.title + (cat ? ' (' + cat.name + ')' : '') + '.');
    el.dThumbs.innerHTML = p.images.map((src, i) => `
      <button type="button" class="thumb media" data-i="${i}" aria-label="وێنەیێ ${S.toKu(i + 1)}" aria-current="false">
        <img src="${esc(src)}" alt="" loading="lazy" decoding="async">
      </button>`).join('');
    el.dThumbs.hidden = p.images.length < 2;
    showImage(0);
    S.checkBroken(el.dThumbs);
    el.detail.scrollTop = 0;
  }

  function neighbour(step) {
    const list = state.visible.length ? state.visible : S.PROJECTS;
    const i = list.findIndex((p) => state.current && p.id === state.current.id);
    return list[(i + step + list.length) % list.length];
  }

  function openProject(id, fromHistory) {
    const p = S.projectById(id);
    if (!p) return;
    fillDetail(p);
    if (!el.detail.open) {
      state.lastFocus = document.activeElement;
      el.detail.showModal();
      lockScroll();
    }
    if (!fromHistory) history.pushState({ detail: true }, '', location.pathname + location.search + projectHash(id));
  }

  function closeDetail(fromHistory) {
    if (el.lb.open) el.lb.close();
    if (el.detail.open) el.detail.close();
    lockScroll();
    state.current = null;
    if (!fromHistory) {
      if (history.state && history.state.detail) history.back();
      else if (hashProjectId()) history.replaceState(null, '', location.pathname + location.search);
    }
    if (state.lastFocus && document.contains(state.lastFocus)) state.lastFocus.focus({ preventScroll: true });
  }

  function stepProject(step) {
    const next = neighbour(step);
    if (!next) return;
    fillDetail(next);
    history.replaceState({ detail: true }, '', location.pathname + location.search + projectHash(next.id));
  }

  /* -------------------------------- Lightbox -------------------------------- */
  function lbShow(index) {
    const p = state.current;
    if (!p) return;
    state.lbIndex = (index + p.images.length) % p.images.length;
    el.lbMissing.hidden = true;
    el.lbImg.hidden = false;
    el.lbImg.classList.remove('is-broken');
    el.lbImg.classList.remove('is-swapping');
    void el.lbImg.offsetWidth;
    el.lbImg.classList.add('is-swapping');
    el.lbImg.src = p.images[state.lbIndex];
    el.lbImg.alt = p.title;
    el.lbCap.textContent = p.title;
    el.lbCount.textContent = S.toKu(state.lbIndex + 1) + ' / ' + S.toKu(p.images.length);
    const multi = p.images.length > 1;
    el.lbPrev.hidden = el.lbNext.hidden = !multi;
  }

  function openLightbox(projectId, index) {
    const p = S.projectById(projectId);
    if (!p) return;
    if (!state.current || state.current.id !== p.id) state.current = p;
    state.lastFocus = state.lastFocus || document.activeElement;
    lbShow(index || 0);
    if (!el.lb.open) el.lb.showModal();
    lockScroll();
    el.lbClose.focus();
  }

  function closeLightbox() {
    if (el.lb.open) el.lb.close();
    lockScroll();
  }

  /* --------------------------------- Events --------------------------------- */
  el.chips.addEventListener('click', (e) => {
    const b = e.target.closest('.chip');
    if (b) setCategory(b.dataset.cat, true);
  });

  let timer;
  el.search.addEventListener('input', () => {
    clearTimeout(timer);
    timer = setTimeout(() => { state.q = el.search.value; renderGrid(); }, 160);
  });
  el.search.closest('form').addEventListener('submit', (e) => e.preventDefault());

  el.reset.addEventListener('click', () => {
    el.search.value = ''; state.q = '';
    setCategory('all', true);
    el.search.focus();
  });

  grid.addEventListener('click', (e) => {
    const zoom = e.target.closest('[data-zoom]');
    if (zoom) { state.lastFocus = zoom; state.current = S.projectById(zoom.dataset.zoom); openLightbox(zoom.dataset.zoom, 0); return; }
    const open = e.target.closest('[data-id]');
    if (open) openProject(open.dataset.id);
  });

  el.dBack.addEventListener('click', () => closeDetail());
  el.dClose.addEventListener('click', () => closeDetail());
  el.dPrev.addEventListener('click', () => stepProject(-1));
  el.dNext.addEventListener('click', () => stepProject(1));
  el.dMain.addEventListener('click', () => openLightbox(state.current.id, state.imageIndex));
  el.dThumbs.addEventListener('click', (e) => {
    const t = e.target.closest('.thumb');
    if (t) showImage(Number(t.dataset.i));
  });
  el.detail.addEventListener('cancel', (e) => { e.preventDefault(); closeDetail(); });
  el.detail.addEventListener('click', (e) => { if (e.target === el.detail) closeDetail(); });

  el.lbClose.addEventListener('click', closeLightbox);
  el.lbPrev.addEventListener('click', () => lbShow(state.lbIndex - 1));
  el.lbNext.addEventListener('click', () => lbShow(state.lbIndex + 1));
  el.lb.addEventListener('click', (e) => { if (e.target === el.lb) closeLightbox(); });
  el.lb.addEventListener('close', () => {
    // Keep the detail view's selected image in sync with the lightbox.
    if (el.detail.open && state.current) showImage(state.lbIndex);
    lockScroll();
    if (!el.detail.open && state.lastFocus && document.contains(state.lastFocus)) state.lastFocus.focus({ preventScroll: true });
  });
  el.lbImg.addEventListener('error', () => { el.lbImg.hidden = true; el.lbMissing.hidden = false; });

  // RTL: the "next" image sits on the left, so ArrowLeft = next, ArrowRight = previous.
  document.addEventListener('keydown', (e) => {
    if (el.lb.open) {
      if (e.key === 'ArrowLeft') lbShow(state.lbIndex + 1);
      else if (e.key === 'ArrowRight') lbShow(state.lbIndex - 1);
    } else if (el.detail.open) {
      if (e.key === 'ArrowLeft') showImage(state.imageIndex + 1);
      else if (e.key === 'ArrowRight') showImage(state.imageIndex - 1);
    }
  });

  // Swipe in the lightbox
  let startX = null;
  el.lb.addEventListener('pointerdown', (e) => { startX = e.clientX; });
  el.lb.addEventListener('pointerup', (e) => {
    if (startX === null) return;
    const dx = e.clientX - startX;
    startX = null;
    if (Math.abs(dx) < 60) return;
    lbShow(state.lbIndex + (dx > 0 ? 1 : -1)); // RTL: dragging right reveals the next image
  });

  // Browser back/forward button
  function syncFromLocation() {
    const id = hashProjectId();
    if (id && S.projectById(id)) openProject(id, true);
    else if (el.detail.open) closeDetail(true);
  }
  window.addEventListener('popstate', syncFromLocation);
  window.addEventListener('hashchange', syncFromLocation);

  /* ---------------------------------- Boot ---------------------------------- */
  const startCat = new URLSearchParams(location.search).get('cat') || 'all';
  state.cat = S.categoryBySlug(startCat) ? startCat : 'all';
  renderChips();
  syncChips();
  renderGrid();
  syncFromLocation();
})();
