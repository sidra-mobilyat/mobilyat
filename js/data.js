/* SIDRA MOBILYAT — data.js
   ئێک جهـ بۆ هەمی ڕێکخستن و ناڤەرۆکان / ONE place for settings, categories, projects and helpers.
   Classic script (no ES modules) so the site also runs from file://. */
(function () {
  'use strict';

  // 1) SETTINGS — replace the placeholders with the real details
  const CONFIG = {
    siteName: 'SIDRA MOBILYAT',
    siteNameKu: 'سیدرا مۆبیلیات',
    slogan: 'جوانی د هویرکاتیان دایە',

    // WhatsApp number: digits only, with country code (no "+" or spaces), e.g. '9647501234567'.
    whatsappNumber: '9647504176849',

    // Shown in the footer and contact page.
    phoneDisplay: '+964 750 417 6849',

    // Full profile URLs (empty = the buttons open the platform home page).
    instagramUrl: 'https://www.instagram.com/mobilyat_sidra1',
    tiktokUrl: 'https://www.tiktok.com/@selim.zaxo04',

    address: 'ناونیشانێ جهێ کاری — ل ڤێرە دانی',
    year: new Date().getFullYear()
  };

  // 2) IMAGES — every image is resolved through imgUrl(key). Files live in assets/images/<key>.webp
  //    (p01-1.webp, about-1.webp…). To use an external image, add its full URL to IMAGE_URLS.
  const IMAGE_BASE = 'assets/images/';
  const IMAGE_EXT = '.webp';
  const IMAGE_URLS = {};
  const imgUrl = (key) => IMAGE_URLS[key] || IMAGE_BASE + key + IMAGE_EXT;

  // 3) CATEGORIES — used by the gallery filter and the contact form
  const CATEGORIES = [
    { slug: 'tv-wall',         name: 'دیوارێ TV' },
    { slug: 'kitchen-modern',  name: 'مەتبەخا مۆدێرن' },
    { slug: 'wardrobe',        name: 'جلكدان و جلوبەرگ' },
    { slug: 'bedroom',         name: 'ژوورا نڤستنێ' },
    { slug: 'kitchen-classic', name: 'مەتبەخا کلاسیک' },
    { slug: 'dressing-table',  name: 'مێزا ئاوێنە و میکیاج' },
    { slug: 'kids-room',       name: 'ژوورا زارۆکان' }
  ];

  // 4) PROJECTS — up to 3 images each: <id>-1 (main), <id>-2, <id>-3. Replace samples with real work.
  const P = (id, cat, title, desc, count) => ({
    id, cat, title, desc,
    images: Array.from({ length: count || 3 }, (_, i) => imgUrl(id + '-' + (i + 1)))
  });

  const PROJECTS = [
    // ── دیوارێ TV ──
    P('p01', 'tv-wall', 'دیوارێ TV یێ کرێم ب ڕووناهی',       'ڕەفا درێژ، پەنێلێن ڕووناهیدار و جهێ TV ب شێوازەکێ ڕێکوپێک.', 2),
    P('p02', 'tv-wall', 'دیوارێ TV ب مەرمەر و دارین',        'پشتا مەرمەری دگەل پەنێلێن دارینێن تاری و ڕەفەکا هەلاویستی.', 2),
    P('p03', 'tv-wall', 'دیوارێ TV یێ سپی ب هێلێن ڕەش',      'هێلێن ستوونی و ڕەفەکا هەلاویستی ب دیزاینەکا ساکار و پاقژ.', 2),
    P('p04', 'tv-wall', 'کۆنسۆل و دیوارێ جوانکاریێ',         'ڕەفا هەلاویستی، ئاوێنە و پەنێلێن دارین بۆ هۆل و دەرگەهێ ناڤخۆیی.', 3),
    // ── جلكدان ──
    P('p05', 'wardrobe', 'جلكدانێ دەرگەهێن شووشە',           'چوارچێوەیێ ڕەش، شووشەیا تاری و ڕووناهیا ناڤخۆیی.', 3),
    P('p06', 'wardrobe', 'جلكدانێ سپی یێ کلاسیک',            'دەرگەهێن پەنێلدار و دەستگرێن ڕەش ب ڕەنگەکێ سپی.', 2),
    P('p07', 'wardrobe', 'جلكدانێ دوو ڕەنگی',                'دەرگەهێن کرێم دگەل شووشەیا ڕەش و دەستگرێن جوان.', 2),
    P('p08', 'wardrobe', 'جلكدان ب ڕووناهیا LED',            'جلكدانێ گۆشەیی و ڕووناهیا ڤەشارتی دگەل ئاوێنە.', 3),
    // ── مێزا ئاوێنە ──
    P('p09', 'dressing-table', 'مێزا ئاوێنەیا خڕ',           'ئاوێنەیا خڕ ب ڕووناهی دگەل ڕەفەکا هەلاویستی یان مێزەکا ساکار.', 2),
    P('p10', 'dressing-table', 'مێزا میکیاج دگەل ڕەفا',      'مێزا میکیاج، ئاوێنە، دەرزی و ڕەفا ڤەکری ب ئێک دیزاین.', 3),
    P('p11', 'dressing-table', 'مێزا ئاوێنەیا کلاسیک',       'ئاوێنەیا ب چوارچێوەیێن جوانکاریێ و مێزەکا گونجای.', 2),
    // ── مەتبەخا مۆدێرن ──
    P('p12', 'kitchen-modern', 'مەتبەخا مۆدێرن ب ڕەنگێن تاری', 'ڕەنگێن ڕەش و گرەی، ڕەفێن ڤەکری و جهێ ڕوینشتنا خێزانێ.', 3),
    P('p13', 'kitchen-modern', 'مەتبەخا سپی و دارین',          'کابینەتێن سپی دگەل بەشێن دارین و ڕووناهیا ڤەشارتی.', 3),
    P('p14', 'kitchen-modern', 'مەتبەخا L ب ڕووناهیا ڤەشارتی', 'کابینەتێن هەلاویستی و ڕووناهیا بن کابینەتێ د هەمی گۆشەکاندا.', 3),
    P('p15', 'kitchen-modern', 'مەتبەخا دارین و بەردی',        'ڕوویێ دارین دگەل کابینەتێن ڕەنگێن سروشتی.', 3),
    // ── مەتبەخا کلاسیک ──
    P('p16', 'kitchen-classic', 'مەتبەخا کلاسیک ب ئایلاند',   'کابینەتێن سپی یێن پەنێلدار، ئایلاند و هویرکاتیێن دەستکاری.', 2),
    P('p17', 'kitchen-classic', 'مەتبەخا کلاسیک یا سپی',      'دەرگەهێن پەنێلدار و دەستگرێن ڕەنگێ زێڕین.', 2),
    P('p18', 'kitchen-classic', 'کابینەتێن کلاسیک ب شووشە',   'ڕەفێن بەرز، دەرگەهێن شووشەیی و دیزاینا کلاسیک.', 2),
    // ── ژوورا نڤستنێ ──
    P('p19', 'bedroom', 'تەختێ مەزن ب سەرتەختا بەرز',         'سەرتەختێ نەرم، کۆمەدی و جهێ ڕێکوپێک بۆ نڤستنێ.', 3),
    P('p20', 'bedroom', 'ژوورا نڤستنێ یا مۆدێرن',             'تەخت، کۆمەدی و جلكدان ب ئێک ڕەنگ و ئێک دیزاین.', 3),
    P('p21', 'bedroom', 'تەختێن ب ستایلا کلاسیک',             'تەخت و سەرتەختێن دیزاینکری ب ڕەنگ و ماددێن جودا.', 3),
    // ── ژوورا زارۆکان ──
    P('p22', 'kids-room', 'تەختێن دووانە بۆ زارۆکان',         'دوو تەختێن تاک ب سەرتەختێن ستوونی و کۆمەدی.', 3),
    P('p23', 'kids-room', 'تەختێن تاک و جهێ هەلگرتنێ',        'تەختێن تاک ب سەرتەختێن نەرم و دەرزی بۆ هەلگرتنا جلوبەرگان.', 3),
    P('p24', 'kids-room', 'تەختا دوو قاتی',                   'تەختا دوو قاتی یا دارین بۆ سەرفکرنا جهی د ژوورا زارۆکان دا.', 1),
    P('p25', 'kids-room', 'تەختێن زارۆکان یێن دارین و کلاسیک', 'تەختێن تاک ب سەرتەختێن جوان و ڕەنگێن گەرم.', 2)
  ];

  // Projects shown on the home page (ids).
  const FEATURED_IDS = ['p01', 'p12', 'p02', 'p07', 'p04|about-1', 'p20'];  // 'id|imageKey' = use that image for the card

  // 5) HELPERS (shared by main.js and gallery.js)
  const categoryBySlug = (slug) => CATEGORIES.find((c) => c.slug === slug);
  const projectById = (id) => PROJECTS.find((p) => p.id === id);

  // 12 -> "١٢"
  const toKu = (n) => String(n).replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[d]);

  // Normalise Arabic/Kurdish letter variants so search is forgiving.
  const normalize = (s) =>
    String(s || '')
      .toLowerCase()
      .replace(/[ً-ٰٟ‌‍]/g, '')
      .replace(/[يىێ]/g, 'ی')
      .replace(/ك/g, 'ک')
      .replace(/[هة]/g, 'ە')
      .replace(/ۆ/g, 'و')
      .replace(/ڕ/g, 'ر')
      .replace(/ڵ/g, 'ل')
      .replace(/\s+/g, ' ')
      .trim();

  // Opens WhatsApp with a prefilled message. If no number is configured yet,
  // wa.me/?text= lets the visitor choose a contact instead of a broken link.
  const waLink = (text) => {
    const num = String(CONFIG.whatsappNumber || '').replace(/\D/g, '');
    const base = num.length >= 8 ? 'https://wa.me/' + num : 'https://wa.me/';
    return base + '?text=' + encodeURIComponent(text || 'سلاڤ، حەز دکەم پتر زانیاریان بزانم.');
  };

  const socialLink = (name) => ({
    instagram: CONFIG.instagramUrl || 'https://www.instagram.com/',
    tiktok: CONFIG.tiktokUrl || 'https://www.tiktok.com/'
  }[name] || '#');

  // Escape text before putting it into innerHTML
  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  window.SIDRA = {
    CONFIG, CATEGORIES, PROJECTS, FEATURED_IDS,
    imgUrl, categoryBySlug, projectById, toKu, normalize, waLink, socialLink, esc
  };
})();
