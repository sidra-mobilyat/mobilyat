/* ==========================================================================
   SIDRA MOBILYAT — data.js
   ئێک جهـ بۆ هەمی ڕێکخستن و ناڤەرۆکان.
   ONE place for all settings, categories, projects and image URLs.
   Loaded as a classic script (no ES modules) so the site runs from file://.
   ========================================================================== */
(function () {
  'use strict';

  /* ---------------------------------------------------------------------
     1) SETTINGS — replace the placeholders with the real details
     --------------------------------------------------------------------- */
  const CONFIG = {
    siteName: 'SIDRA MOBILYAT',
    siteNameKu: 'سیدرا مۆبیلیات',
    slogan: 'جوانی د هویرکاتیان دایە',

    // WhatsApp number: digits only, with country code, no "+" or spaces.
    // Example (Iraq/Kurdistan): '9647501234567'. Leave '' until you have the real number.
    whatsappNumber: '9647504176849',

    // Shown to visitors in the footer / contact page. Replace with the real number.
    phoneDisplay: '+964 750 417 6849',

    // Full profile URLs. While empty, the buttons open the platform home page.
    instagramUrl: 'https://www.instagram.com/mobilyat_sidra1',
    tiktokUrl: 'https://www.tiktok.com/@selim.zaxo04',

    address: 'زاخو صناعە جدید',
    year: new Date().getFullYear()
  };

  /* ---------------------------------------------------------------------
     2) IMAGES — every image on the site is resolved through imgUrl().
     Option A: drop files into assets/images/ using the key as the file name
               (e.g. assets/images/hero.jpg, assets/images/p01-1.jpg).
     Option B: put a full URL for any key in IMAGE_URLS below.
     If an image fails to load, the page shows a wood-grain placeholder.
     --------------------------------------------------------------------- */
  const IMAGE_BASE = 'assets/images/';
  const IMAGE_EXT = '.jpg';
  const IMAGE_URLS = {
    // ── Hero ──────────────────────────────────────────────────────────────
    'hero': 'https://images.pexels.com/photos/1080721/pexels-photo-1080721.jpeg?auto=compress&cs=tinysrgb&w=1600',

    // ── Category thumbnails ───────────────────────────────────────────────
    'cat-kitchen-modern':     'https://images.pexels.com/photos/2062426/pexels-photo-2062426.jpeg?auto=compress&cs=tinysrgb&w=900',
    'cat-kitchen-classic':    'https://images.pexels.com/photos/3214064/pexels-photo-3214064.jpeg?auto=compress&cs=tinysrgb&w=900',
    'cat-bedroom':            'https://images.pexels.com/photos/1743229/pexels-photo-1743229.jpeg?auto=compress&cs=tinysrgb&w=900',
    'cat-kids-room':          'https://images.pexels.com/photos/1148955/pexels-photo-1148955.jpeg?auto=compress&cs=tinysrgb&w=900',
    'cat-living-room':        'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=900',
    'cat-tv-wall':            'https://images.pexels.com/photos/1428348/pexels-photo-1428348.jpeg?auto=compress&cs=tinysrgb&w=900',
    'cat-wardrobe':           'https://images.pexels.com/photos/6782369/pexels-photo-6782369.jpeg?auto=compress&cs=tinysrgb&w=900',
    'cat-wood-door':          'https://images.pexels.com/photos/280232/pexels-photo-280232.jpeg?auto=compress&cs=tinysrgb&w=900',
    'cat-dining-room':        'https://images.pexels.com/photos/1395967/pexels-photo-1395967.jpeg?auto=compress&cs=tinysrgb&w=900',
    'cat-bathroom-vanity':    'https://images.pexels.com/photos/1457847/pexels-photo-1457847.jpeg?auto=compress&cs=tinysrgb&w=900',
    'cat-office-furniture':   'https://images.pexels.com/photos/667838/pexels-photo-667838.jpeg?auto=compress&cs=tinysrgb&w=900',
    'cat-wall-design':        'https://images.pexels.com/photos/2635038/pexels-photo-2635038.jpeg?auto=compress&cs=tinysrgb&w=900',
    'cat-wood-panels':        'https://images.pexels.com/photos/129494/pexels-photo-129494.jpeg?auto=compress&cs=tinysrgb&w=900',
    'cat-decorative-ceiling': 'https://images.pexels.com/photos/2724749/pexels-photo-2724749.jpeg?auto=compress&cs=tinysrgb&w=900',
    'cat-wood-stairs':        'https://images.pexels.com/photos/462358/pexels-photo-462358.jpeg?auto=compress&cs=tinysrgb&w=900',
    'cat-reception':          'https://images.pexels.com/photos/260689/pexels-photo-260689.jpeg?auto=compress&cs=tinysrgb&w=900',
    'cat-work-desk':          'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=900',
    'cat-dining-table':       'https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg?auto=compress&cs=tinysrgb&w=900',
    'cat-bookcase':           'https://images.pexels.com/photos/159711/books-bookstore-book-reading-159711.jpeg?auto=compress&cs=tinysrgb&w=900',
    'cat-custom-design':      'https://images.pexels.com/photos/271816/pexels-photo-271816.jpeg?auto=compress&cs=tinysrgb&w=900',

    // ── Project images ────────────────────────────────────────────────────
    // p01 — Modern kitchen (warm wood)
    'p01-1': 'https://images.pexels.com/photos/2062426/pexels-photo-2062426.jpeg?auto=compress&cs=tinysrgb&w=1200',
    'p01-2': 'https://images.pexels.com/photos/1080721/pexels-photo-1080721.jpeg?auto=compress&cs=tinysrgb&w=1200',
    'p01-3': 'https://images.pexels.com/photos/2089698/pexels-photo-2089698.jpeg?auto=compress&cs=tinysrgb&w=1200',

    // p02 — Kitchen island
    'p02-1': 'https://images.pexels.com/photos/3935350/pexels-photo-3935350.jpeg?auto=compress&cs=tinysrgb&w=1200',
    'p02-2': 'https://images.pexels.com/photos/2724748/pexels-photo-2724748.jpeg?auto=compress&cs=tinysrgb&w=1200',
    'p02-3': 'https://images.pexels.com/photos/2089686/pexels-photo-2089686.jpeg?auto=compress&cs=tinysrgb&w=1200',

    // p03 — Classic wood kitchen
    'p03-1': 'https://images.pexels.com/photos/3214064/pexels-photo-3214064.jpeg?auto=compress&cs=tinysrgb&w=1200',
    'p03-2': 'https://images.pexels.com/photos/1599791/pexels-photo-1599791.jpeg?auto=compress&cs=tinysrgb&w=1200',
    'p03-3': 'https://images.pexels.com/photos/2251247/pexels-photo-2251247.jpeg?auto=compress&cs=tinysrgb&w=1200',

    // p04 — Walnut bedroom
    'p04-1': 'https://images.pexels.com/photos/1743229/pexels-photo-1743229.jpeg?auto=compress&cs=tinysrgb&w=1200',
    'p04-2': 'https://images.pexels.com/photos/271618/pexels-photo-271618.jpeg?auto=compress&cs=tinysrgb&w=1200',
    'p04-3': 'https://images.pexels.com/photos/1648768/pexels-photo-1648768.jpeg?auto=compress&cs=tinysrgb&w=1200',

    // p05 — Quiet bedroom
    'p05-1': 'https://images.pexels.com/photos/2029731/pexels-photo-2029731.jpeg?auto=compress&cs=tinysrgb&w=1200',
    'p05-2': 'https://images.pexels.com/photos/262048/pexels-photo-262048.jpeg?auto=compress&cs=tinysrgb&w=1200',
    'p05-3': 'https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&cs=tinysrgb&w=1200',

    // p06 — Kids room
    'p06-1': 'https://images.pexels.com/photos/1148955/pexels-photo-1148955.jpeg?auto=compress&cs=tinysrgb&w=1200',
    'p06-2': 'https://images.pexels.com/photos/2062431/pexels-photo-2062431.jpeg?auto=compress&cs=tinysrgb&w=1200',
    'p06-3': 'https://images.pexels.com/photos/1246960/pexels-photo-1246960.jpeg?auto=compress&cs=tinysrgb&w=1200',

    // p07 — Warm living room
    'p07-1': 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=1200',
    'p07-2': 'https://images.pexels.com/photos/2029667/pexels-photo-2029667.jpeg?auto=compress&cs=tinysrgb&w=1200',
    'p07-3': 'https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&cs=tinysrgb&w=1200',

    // p08 — TV wall with wood panels
    'p08-1': 'https://images.pexels.com/photos/1428348/pexels-photo-1428348.jpeg?auto=compress&cs=tinysrgb&w=1200',
    'p08-2': 'https://images.pexels.com/photos/2079249/pexels-photo-2079249.jpeg?auto=compress&cs=tinysrgb&w=1200',
    'p08-3': 'https://images.pexels.com/photos/2082087/pexels-photo-2082087.jpeg?auto=compress&cs=tinysrgb&w=1200',

    // p09 — Modern TV wall
    'p09-1': 'https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&w=1200',
    'p09-2': 'https://images.pexels.com/photos/2635038/pexels-photo-2635038.jpeg?auto=compress&cs=tinysrgb&w=1200',
    'p09-3': 'https://images.pexels.com/photos/2227819/pexels-photo-2227819.jpeg?auto=compress&cs=tinysrgb&w=1200',

    // p10 — Full-wall wardrobe
    'p10-1': 'https://images.pexels.com/photos/6782369/pexels-photo-6782369.jpeg?auto=compress&cs=tinysrgb&w=1200',
    'p10-2': 'https://images.pexels.com/photos/6782556/pexels-photo-6782556.jpeg?auto=compress&cs=tinysrgb&w=1200',
    'p10-3': 'https://images.pexels.com/photos/6782558/pexels-photo-6782558.jpeg?auto=compress&cs=tinysrgb&w=1200',

    // p11 — Interior wood door
    'p11-1': 'https://images.pexels.com/photos/280232/pexels-photo-280232.jpeg?auto=compress&cs=tinysrgb&w=1200',
    'p11-2': 'https://images.pexels.com/photos/276724/pexels-photo-276724.jpeg?auto=compress&cs=tinysrgb&w=1200',
    'p11-3': 'https://images.pexels.com/photos/462421/pexels-photo-462421.jpeg?auto=compress&cs=tinysrgb&w=1200',

    // p12 — Family dining room
    'p12-1': 'https://images.pexels.com/photos/1395967/pexels-photo-1395967.jpeg?auto=compress&cs=tinysrgb&w=1200',
    'p12-2': 'https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg?auto=compress&cs=tinysrgb&w=1200',
    'p12-3': 'https://images.pexels.com/photos/2062431/pexels-photo-2062431.jpeg?auto=compress&cs=tinysrgb&w=1200',

    // p13 — Modern bathroom vanity
    'p13-1': 'https://images.pexels.com/photos/1457847/pexels-photo-1457847.jpeg?auto=compress&cs=tinysrgb&w=1200',
    'p13-2': 'https://images.pexels.com/photos/2251659/pexels-photo-2251659.jpeg?auto=compress&cs=tinysrgb&w=1200',
    'p13-3': 'https://images.pexels.com/photos/1910472/pexels-photo-1910472.jpeg?auto=compress&cs=tinysrgb&w=1200',

    // p14 — Private office
    'p14-1': 'https://images.pexels.com/photos/667838/pexels-photo-667838.jpeg?auto=compress&cs=tinysrgb&w=1200',
    'p14-2': 'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=1200',
    'p14-3': 'https://images.pexels.com/photos/1181396/pexels-photo-1181396.jpeg?auto=compress&cs=tinysrgb&w=1200',

    // p15 — Decorative wood wall
    'p15-1': 'https://images.pexels.com/photos/2635038/pexels-photo-2635038.jpeg?auto=compress&cs=tinysrgb&w=1200',
    'p15-2': 'https://images.pexels.com/photos/129494/pexels-photo-129494.jpeg?auto=compress&cs=tinysrgb&w=1200',
    'p15-3': 'https://images.pexels.com/photos/2724749/pexels-photo-2724749.jpeg?auto=compress&cs=tinysrgb&w=1200',

    // p16 — Vertical wood panels
    'p16-1': 'https://images.pexels.com/photos/129494/pexels-photo-129494.jpeg?auto=compress&cs=tinysrgb&w=1200',
    'p16-2': 'https://images.pexels.com/photos/2635038/pexels-photo-2635038.jpeg?auto=compress&cs=tinysrgb&w=1200',
    'p16-3': 'https://images.pexels.com/photos/1571468/pexels-photo-1571468.jpeg?auto=compress&cs=tinysrgb&w=1200',

    // p17 — Decorative ceiling
    'p17-1': 'https://images.pexels.com/photos/2724749/pexels-photo-2724749.jpeg?auto=compress&cs=tinysrgb&w=1200',
    'p17-2': 'https://images.pexels.com/photos/2251247/pexels-photo-2251247.jpeg?auto=compress&cs=tinysrgb&w=1200',
    'p17-3': 'https://images.pexels.com/photos/271816/pexels-photo-271816.jpeg?auto=compress&cs=tinysrgb&w=1200',

    // p18 — Wood stairs
    'p18-1': 'https://images.pexels.com/photos/462358/pexels-photo-462358.jpeg?auto=compress&cs=tinysrgb&w=1200',
    'p18-2': 'https://images.pexels.com/photos/1115804/pexels-photo-1115804.jpeg?auto=compress&cs=tinysrgb&w=1200',
    'p18-3': 'https://images.pexels.com/photos/2227819/pexels-photo-2227819.jpeg?auto=compress&cs=tinysrgb&w=1200',

    // p19 — Reception area
    'p19-1': 'https://images.pexels.com/photos/260689/pexels-photo-260689.jpeg?auto=compress&cs=tinysrgb&w=1200',
    'p19-2': 'https://images.pexels.com/photos/1571453/pexels-photo-1571453.jpeg?auto=compress&cs=tinysrgb&w=1200',
    'p19-3': 'https://images.pexels.com/photos/2029667/pexels-photo-2029667.jpeg?auto=compress&cs=tinysrgb&w=1200',

    // p20 — Work desk
    'p20-1': 'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=1200',
    'p20-2': 'https://images.pexels.com/photos/667838/pexels-photo-667838.jpeg?auto=compress&cs=tinysrgb&w=1200',
    'p20-3': 'https://images.pexels.com/photos/1181395/pexels-photo-1181395.jpeg?auto=compress&cs=tinysrgb&w=1200',

    // p21 — Wood dining table
    'p21-1': 'https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg?auto=compress&cs=tinysrgb&w=1200',
    'p21-2': 'https://images.pexels.com/photos/1395967/pexels-photo-1395967.jpeg?auto=compress&cs=tinysrgb&w=1200',
    'p21-3': 'https://images.pexels.com/photos/2290753/pexels-photo-2290753.jpeg?auto=compress&cs=tinysrgb&w=1200',

    // p22 — Wall bookcase
    'p22-1': 'https://images.pexels.com/photos/159711/books-bookstore-book-reading-159711.jpeg?auto=compress&cs=tinysrgb&w=1200',
    'p22-2': 'https://images.pexels.com/photos/1370296/pexels-photo-1370296.jpeg?auto=compress&cs=tinysrgb&w=1200',
    'p22-3': 'https://images.pexels.com/photos/2254065/pexels-photo-2254065.jpeg?auto=compress&cs=tinysrgb&w=1200',

    // p23 — Custom design
    'p23-1': 'https://images.pexels.com/photos/271816/pexels-photo-271816.jpeg?auto=compress&cs=tinysrgb&w=1200',
    'p23-2': 'https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&w=1200',
    'p23-3': 'https://images.pexels.com/photos/2082087/pexels-photo-2082087.jpeg?auto=compress&cs=tinysrgb&w=1200',

    // p24 — White & wood kitchen
    'p24-1': 'https://images.pexels.com/photos/2089698/pexels-photo-2089698.jpeg?auto=compress&cs=tinysrgb&w=1200',
    'p24-2': 'https://images.pexels.com/photos/2062426/pexels-photo-2062426.jpeg?auto=compress&cs=tinysrgb&w=1200',
    'p24-3': 'https://images.pexels.com/photos/3935350/pexels-photo-3935350.jpeg?auto=compress&cs=tinysrgb&w=1200',

    // p25 — Bed & headboard
    'p25-1': 'https://images.pexels.com/photos/2029731/pexels-photo-2029731.jpeg?auto=compress&cs=tinysrgb&w=1200',
    'p25-2': 'https://images.pexels.com/photos/1743229/pexels-photo-1743229.jpeg?auto=compress&cs=tinysrgb&w=1200',
    'p25-3': 'https://images.pexels.com/photos/271618/pexels-photo-271618.jpeg?auto=compress&cs=tinysrgb&w=1200',

    // p26 — Living room shelving & coffee table
    'p26-1': 'https://images.pexels.com/photos/2029667/pexels-photo-2029667.jpeg?auto=compress&cs=tinysrgb&w=1200',
    'p26-2': 'https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&cs=tinysrgb&w=1200',
    'p26-3': 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=1200',

    // p27 — Sliding wardrobe
    'p27-1': 'https://images.pexels.com/photos/6782558/pexels-photo-6782558.jpeg?auto=compress&cs=tinysrgb&w=1200',
    'p27-2': 'https://images.pexels.com/photos/6782369/pexels-photo-6782369.jpeg?auto=compress&cs=tinysrgb&w=1200',
    'p27-3': 'https://images.pexels.com/photos/6782556/pexels-photo-6782556.jpeg?auto=compress&cs=tinysrgb&w=1200',

    // p28 — Exterior wood door
    'p28-1': 'https://images.pexels.com/photos/462421/pexels-photo-462421.jpeg?auto=compress&cs=tinysrgb&w=1200',
    'p28-2': 'https://images.pexels.com/photos/280232/pexels-photo-280232.jpeg?auto=compress&cs=tinysrgb&w=1200',
    'p28-3': 'https://images.pexels.com/photos/276724/pexels-photo-276724.jpeg?auto=compress&cs=tinysrgb&w=1200',

    // p29 — Classic TV wall
    'p29-1': 'https://images.pexels.com/photos/2082087/pexels-photo-2082087.jpeg?auto=compress&cs=tinysrgb&w=1200',
    'p29-2': 'https://images.pexels.com/photos/1428348/pexels-photo-1428348.jpeg?auto=compress&cs=tinysrgb&w=1200',
    'p29-3': 'https://images.pexels.com/photos/2079249/pexels-photo-2079249.jpeg?auto=compress&cs=tinysrgb&w=1200',

    // p30 — Dining room buffet
    'p30-1': 'https://images.pexels.com/photos/2290753/pexels-photo-2290753.jpeg?auto=compress&cs=tinysrgb&w=1200',
    'p30-2': 'https://images.pexels.com/photos/1395967/pexels-photo-1395967.jpeg?auto=compress&cs=tinysrgb&w=1200',
    'p30-3': 'https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg?auto=compress&cs=tinysrgb&w=1200',
  };
  const imgUrl = (key) => IMAGE_URLS[key] || IMAGE_BASE + key + IMAGE_EXT;

  /* ---------------------------------------------------------------------
     3) CATEGORIES (20) — image key is "cat-<slug>"
     --------------------------------------------------------------------- */
  const CATEGORIES = [
    { slug: 'kitchen-modern',    name: 'مەتبەخا مۆدێرن',       desc: 'هێلێن ساکار، کابینەتێن ڕێکخراو و بکارئینانەکا ب ساناهی.' },
    { slug: 'kitchen-classic',   name: 'مەتبەخا کلاسیک',       desc: 'هویرکاتیێن دارین و ڕەسەنایەتی بۆ مەتبەخەکا گەرم.' },
    { slug: 'bedroom',           name: 'ژوورا نڤستنێ',         desc: 'ژوورەکا تەنا ب تەخت، جلكدان و هویرکاتیێن دارین یێن جوان.' },
    { slug: 'kids-room',         name: 'ژوورا زارۆکان',        desc: 'دیزاینەکا ڕێکخراو بۆ نڤستنێ، یاریێ و خاندنێ.' },
    { slug: 'living-room',       name: 'هۆلا ڕوینشتنێ',        desc: 'ڕوینشتن، ڕەفە و خەملاندنەک بۆ دەمەکێ خۆش.' },
    { slug: 'tv-wall',           name: 'دیوارێ TV',            desc: 'دیوارێ تەلەفزیۆنێ ب ڕەفە، ڤەشارتنا کەیبلا و ڕووناهیەکا نەرم.' },
    { slug: 'wardrobe',          name: 'جلكدان و جلوبەرگ',     desc: 'جهەکێ ڕێکخراو بۆ جلوبەرگان، ب دیزاینەکێ ل گەل ژوورا تە بگونجیت.' },
    { slug: 'wood-door',         name: 'دەرگەهێ دارین',        desc: 'دەرگەهەکێ جوان ب دیزاین و ڕەنگێ هەلبژارتی یێ تە.' },
    { slug: 'dining-room',       name: 'ژوورا نانخواردنێ',     desc: 'مێز، کورسی و بوفێ بۆ دەمێ نانخواردنێ یێ خێزانێ.' },
    { slug: 'bathroom-vanity',   name: 'کۆمەدیێ حەمامێ',       desc: 'کابینەتا حەمامێ ب دیزاینەکا ڕێکخراو و ڕوویەکێ پاقژ.' },
    { slug: 'office-furniture',  name: 'مۆبیلیا ئۆفیسێ',       desc: 'مێز، ڕەفە و کورسی بۆ ژوورەکا کارێ ڕێکوپێک.' },
    { slug: 'wall-design',       name: 'دیزاینا دیوارێ',       desc: 'ڕووپۆشێ دیوارێ ب دارین، دا ژوورا تە ناسناما خۆ هەبیت.' },
    { slug: 'wood-panels',       name: 'پەنێلێ دارین',         desc: 'پەنێلێ دارین بۆ دیوارێ، ب هێل و ڕوویێن جودا.' },
    { slug: 'decorative-ceiling',name: 'سەقفا دیکۆراتیڤ',      desc: 'سەقفەکا خەملاندی ب دارین و ڕووناهیەکا ڤەشارتی.' },
    { slug: 'wood-stairs',       name: 'پەیەیا دارین',         desc: 'پەیە ب دارەکێ گەرم و هویرکاتیەکا هویر.' },
    { slug: 'reception',         name: 'مۆبیلیا پێشوازیێ',     desc: 'جهێ پێشوازیێ ب ڕوویەکێ جوان بۆ مێهڤانێن تە.' },
    { slug: 'work-desk',         name: 'مێزا کاری',            desc: 'مێزا کاری ب قەبارە و شێوەیێ گونجای بۆ کارێ ڕۆژانە.' },
    { slug: 'dining-table',      name: 'مێزا خواردنێ',         desc: 'مێزا خواردنێ ب دارەکێ جوان بۆ کۆمبوونا خێزانێ.' },
    { slug: 'bookcase',          name: 'کتێبخانەیا دارین',      desc: 'ڕەفا کتێبان ب دیزاینەکا ڕێکخراو و ڕوویەکێ گەرم.' },
    { slug: 'custom-design',     name: 'دیزاینا تایبەت',        desc: 'هەر هزرەکا تە هەبیت، ب پیڤانا خانوویێ تە چێدکەین.' }
  ].map((c) => Object.assign(c, { image: imgUrl('cat-' + c.slug) }));

  /* ---------------------------------------------------------------------
     4) PROJECTS — sample entries. Each one has up to 3 images:
        <id>-1 (main), <id>-2, <id>-3.
        Replace titles/descriptions/photos with real project work.
     --------------------------------------------------------------------- */
  const P = (id, cat, title, desc, count) => ({
    id, cat, title, desc,
    images: Array.from({ length: count || 3 }, (_, i) => imgUrl(id + '-' + (i + 1)))
  });

  const PROJECTS = [
    P('p01', 'kitchen-modern',    'مەتبەخا دارەکێ گەرم و مۆدێرن', 'کابینەتا بێ دەستگرە دگەل سەرمێزەکێ سادە و ڕووناهیا بن کابینەتێ.'),
    P('p02', 'kitchen-modern',    'ئایلاندا ناڤ مەتبەخێ',          'ئایلاندەکا ناڤەندی بۆ چێکرنا خوارنێ و ڕوینشتنەکا بلەز.'),
    P('p03', 'kitchen-classic',   'مەتبەخا کلاسیک یا دارین',      'دەرگەهێن پەنێلدار و هویرکاتیێن دەستکاری ب ڕەنگەکێ گەرم.'),
    P('p04', 'bedroom',           'ژوورا نڤستنێ یا والنات',       'تەختێ دارین دگەل کۆمەدی و جلكدانێ هەڤڕەنگ.'),
    P('p05', 'bedroom',           'ژوورا نڤستنێ یا تەنا',         'هێلێن نەرم و ڕەنگێن سروشتی بۆ ئارامیەکا پتر.'),
    P('p06', 'kids-room',         'ژوورا زارۆکان یا ڕێکوپێک',     'جهێ نڤستنێ، جهێ خاندنێ و ڕەفا یاریێ د ئێک ژوور دا.'),
    P('p07', 'living-room',       'هۆلا ڕوینشتنێ یا گەرم',         'ڕوینشتن، ڕەفە و مێزا ناڤەراست ب ئێک دیزاین.'),
    P('p08', 'tv-wall',           'دیوارێ TV ب پەنێلێ دارین',     'ڕەفە و ڤەشارتنا کەیبلا دگەل ڕووناهیەکا نەرم.'),
    P('p09', 'tv-wall',           'دیوارێ TV یێ مۆدێرن',          'تێکەڵەیەک ژ ڕوویێ مات و دارەکێ سروشتی.'),
    P('p10', 'wardrobe',          'جلكدانێ دیوارێ تەمام',         'ب پشکا ڕێکخراو یا ڕەفان و جهێ هەلاویستنێ.'),
    P('p11', 'wood-door',         'دەرگەهێ دارین یێ ژووران',     'دەرگەهێ ناڤخۆیی ب ڕوویەکێ گەرم و هویرکاتیێن ساکار.'),
    P('p12', 'dining-room',       'ژوورا نانخواردنێ یا خێزانی',    'مێز، کورسی و بوفێ ب ئێک ڕەنگ و ئێک هێل.'),
    P('p13', 'bathroom-vanity',   'کۆمەدیێ حەمامێ یێ مۆدێرن',     'کابینەتا هەلاویستی دگەل نەینۆکێ و ڕووناهیێ.'),
    P('p14', 'office-furniture',  'ئۆفیسا تایبەت',                 'مێز، ڕەفە و کورسی بۆ ژوورەکا کارێ ڕێکوپێک.'),
    P('p15', 'wall-design',       'دیوارێ دارین یێ جوانکاریێ',    'ڕووپۆشێ دیوارێ ب هێلێن ستوونی و ڕووناهیا ڤەشارتی.'),
    P('p16', 'wood-panels',       'پەنێلێ دارین یێ هێلدار',        'پەنێلێ ستوونی بۆ دیوارێ هۆلێ یان ژوورا نڤستنێ.'),
    P('p17', 'decorative-ceiling','سەقفا دیکۆراتیڤ یا دارین',     'سەقفەک ب هێلێن دارین و ڕووناهیا ڤەشارتی.'),
    P('p18', 'wood-stairs',       'پەیەیا دارین یا هەڵکشای',       'پەیە و پەرژین ب هویرکاتیەکا نەرم.'),
    P('p19', 'reception',         'جهێ پێشوازیێ',                 'مێزا پێشوازیێ و جهێ ڕوینشتنا مێهڤانان ب ڕوویەکێ جوان.'),
    P('p20', 'work-desk',         'مێزا کاری یا دارین',           'مێزەکا بەرفرەهـ بۆ کارکرنا ڕۆژانە.'),
    P('p21', 'dining-table',      'مێزا خواردنێ یا دارین',         'مێزەکا مەزن بۆ کۆمبوونا خێزانێ.'),
    P('p22', 'bookcase',          'کتێبخانەیا دارین یا دیوارێ',   'ڕەفە بۆ کتێبان و خەملاندنێ د ئێک دەم دا.'),
    P('p23', 'custom-design',     'دیزاینا تایبەت ب پیڤانا تە',   'ژ هزرا تە دەستپێدکەین و ب پیڤانا جهێ تە چێدکەین.'),
    P('p24', 'kitchen-modern',    'مەتبەخا سپی و دارین',          'ڕوویێ سپی دگەل هویرکاتیێن دارەکێ گەرم.'),
    P('p25', 'bedroom',           'تەخت و سەرتەختێ دارین',        'سەرتەختەکێ مەزن ب ڕوویێ دارین و ڕووناهیا لاینی.'),
    P('p26', 'living-room',       'ڕەفا هۆلێ و مێزا نیڤەک',       'ڕەفەکا ڤەکری بۆ خەملاندنێ و جهێ پێتڤیێن ڕۆژانە.'),
    P('p27', 'wardrobe',          'جلكدانێ دەرگەهـ خلۆر',         'دەرگەهێ خلۆر بۆ وان ژوورێن جهێ وان کێم.'),
    P('p28', 'wood-door',         'دەرگەهێ دەرڤە یێ دارین',       'دەرگەهەکێ بهێز و جوان بۆ دەرگەهێ سەرەکی یێ خانووی.'),
    P('p29', 'tv-wall',           'دیوارێ TV یێ کلاسیک',          'چوارچێوە و ڕەفا دارین ب ستایلا کلاسیک.'),
    P('p30', 'dining-room',       'بوفێیا ژوورا نانخواردنێ',      'بوفێەک بۆ ڕێکخستنا قاپ و پێتڤیێن خوارنێ.')
  ];

  // Projects shown on the home page (ids).
  const FEATURED_IDS = ['p01', 'p04', 'p08', 'p10', 'p18', 'p21'];

  /* ---------------------------------------------------------------------
     5) HELPERS (shared by main.js and gallery.js)
     --------------------------------------------------------------------- */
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

  const socialLink = (name) => {
    const map = {
      instagram: CONFIG.instagramUrl || 'https://www.instagram.com/',
      tiktok: CONFIG.tiktokUrl || 'https://www.tiktok.com/'
    };
    return map[name] || '#';
  };

  window.SIDRA = {
    CONFIG, CATEGORIES, PROJECTS, FEATURED_IDS,
    imgUrl, categoryBySlug, projectById, toKu, normalize, waLink, socialLink
  };
})();